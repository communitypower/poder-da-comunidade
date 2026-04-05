import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import {
  getEcosystemHistory,
  getLatestEcosystemState,
  getLatestMarketState,
  getMarketHistory,
  getActiveResidents,
  getWealthDistribution,
  getVozBalance,
  getPavBalance,
  getConfig,
} from "../db";
import { GOVERNANCE } from "../simulation/constants";
import {
  detectCartels,
  analyzeCorrelations,
  detectRegimeChanges,
  rankAgentSuccess,
  generateRecommendations,
  generateMerkleRoot,
} from "../services/analyticsEngine";

export const advancedAnalyticsRouter = router({
  /**
   * Detecção de cartéis (agentes que votam sistematicamente juntos)
   */
  cartels: publicProcedure.query(async () => {
    // Simplificado: gerar dados simulados baseados nos perfis
    // Em produção, usaria getVotesForProject para todos os projetos
    const residents = (await getActiveResidents()) as any[];

    // Simular votingRecords baseados nos perfis (conservadores votam juntos, etc)
    const mockVotingRecords: Array<{ projectId: number; voterAgentId: string; vote: string }> = [];
    for (let proj = 1; proj <= 20; proj++) {
      for (const r of residents.slice(0, 100)) { // amostra
        if (Math.random() > (r.votingPropensity ?? 0.5)) continue;

        let vote = "yes";
        if (r.profileType === "ativo_conservador") {
          vote = proj % 3 === 0 ? "no" : "yes"; // conservadores rejeitam ~33%
        } else if (r.profileType === "ativo_progressista") {
          vote = proj % 5 === 0 ? "no" : "yes"; // progressistas rejeitam ~20%
        } else if (r.profileType === "passivo") {
          vote = Math.random() < 0.5 ? "yes" : "no";
        }

        mockVotingRecords.push({ projectId: proj, voterAgentId: r.agentId, vote });
      }
    }

    const cartels = detectCartels(mockVotingRecords);
    return {
      totalCartelsDetected: cartels.length,
      highRisk: cartels.filter((c) => c.riskLevel === "high").length,
      cartels: cartels.slice(0, 20), // top 20
    };
  }),

  /**
   * Correlações entre métricas do ecossistema
   */
  correlations: publicProcedure.query(async () => {
    const history = (await getEcosystemHistory()) as any[];
    if (history.length < 10) return { correlations: [], insufficient: true };

    const timeline = history.map((h: any) => ({
      round: h.roundId,
      pavPrice: h.pavPriceUsd ? parseFloat(h.pavPriceUsd) : 0,
      participation: h.governanceParticipationRate ?? 0,
      projectsApproved: h.totalProjectsApproved ?? 0,
      gini: h.giniCoefficient ?? 0,
      vozCirculating: parseFloat(h.totalVozCirculating ?? "0"),
      residents: h.totalResidents ?? 0,
    }));

    const correlations = analyzeCorrelations(timeline);
    return { correlations, insufficient: false };
  }),

  /**
   * Detecção de regime changes (mudanças bruscas)
   */
  regimeChanges: publicProcedure.query(async () => {
    const history = (await getEcosystemHistory()) as any[];
    const market = await getMarketHistory(0, 260);

    const timeline = history.map((h: any, i: number) => ({
      round: h.roundId,
      pavPrice: h.pavPriceUsd ? parseFloat(h.pavPriceUsd) : 0,
      participation: h.governanceParticipationRate ?? 0,
      volatility: (market as any[])[i]?.volatilityWeekly ?? 0,
    }));

    const changes = detectRegimeChanges(timeline);
    return {
      totalChanges: changes.length,
      bySeverity: {
        crashes: changes.filter((c) => c.type === "price_crash").length,
        surges: changes.filter((c) => c.type === "price_surge").length,
        participationDrops: changes.filter((c) => c.type === "participation_drop").length,
        volatilityShifts: changes.filter((c) => c.type === "volatility_shift").length,
      },
      changes,
    };
  }),

  /**
   * Ranking de agentes por sucesso
   */
  agentRanking: publicProcedure
    .input(z.object({ limit: z.number().min(1).max(100).default(20) }).optional())
    .query(async ({ input }) => {
      const residents = (await getActiveResidents()) as any[];

      const agents = residents.map((r: any) => ({
        agentId: r.agentId,
        profileType: r.profileType,
        reputationScore: r.reputationScore ?? 50,
      }));

      // Simplificado: ranking por reputação + propensão (sem behaviors query pesada)
      const ranking = agents
        .map((a) => ({
          agentId: a.agentId,
          profileType: a.profileType,
          reputationFinal: a.reputationScore,
          totalVotes: 0,
          proposalsCreated: 0,
          proposalsApproved: 0,
          pavPnlUsd: 0,
          successScore: Math.round(a.reputationScore),
        }))
        .sort((a, b) => b.successScore - a.successScore)
        .slice(0, input?.limit ?? 20);

      return { ranking, totalAgents: agents.length };
    }),

  /**
   * Recomendações automáticas de ajustes
   */
  recommendations: publicProcedure.query(async () => {
    const latestState = (await getLatestEcosystemState()) as any;
    if (!latestState) return { recommendations: [], noData: true };

    const recs = generateRecommendations({
      participationRate: latestState.governanceParticipationRate ?? 0.5,
      gini: latestState.giniCoefficient ?? 0.4,
      vozInflationRate: latestState.inflationRate ?? 0.02,
      treasuryBalance: parseFloat(latestState.treasuryBalancePav ?? "500000"),
      minTreasury: GOVERNANCE.MIN_TREASURY,
      churnRate: 0.02,
      pavPriceChange: 0,
      whaleConcentration: latestState.whaleConcentration ?? 0.08,
      approvalRate: latestState.totalProjectsProposed > 0
        ? (latestState.totalProjectsApproved ?? 0) / latestState.totalProjectsProposed
        : 0.5,
    });

    return { recommendations: recs, noData: false };
  }),

  /**
   * Merkle tree do estado final (para blockchain/IPFS)
   */
  merkleTree: publicProcedure.query(async () => {
    const residents = (await getActiveResidents()) as any[];
    const states: Array<{
      agentId: string;
      wallet: string;
      reputation: number;
      vozBalance: string;
      pavBalance: string;
    }> = [];

    for (const r of residents.slice(0, 200)) { // limitar para performance
      const voz = await getVozBalance(r.walletAddress);
      const pav = await getPavBalance(r.walletAddress);
      states.push({
        agentId: r.agentId,
        wallet: r.walletAddress,
        reputation: r.reputationScore ?? 50,
        vozBalance: voz?.balance ?? "0",
        pavBalance: pav?.balance ?? "0",
      });
    }

    const merkle = generateMerkleRoot(states);
    return {
      merkleRoot: merkle.root,
      totalLeaves: merkle.leaves.length,
      sampleLeaves: merkle.leaves.slice(0, 10),
      timestamp: new Date().toISOString(),
    };
  }),
});
