/**
 * PAVÃO — Analytics Engine
 * 
 * Análises avançadas pós-simulação:
 *  - Detecção de cartéis (agentes que votam juntos sistematicamente)
 *  - Correlação preço PAV × aprovações de governança
 *  - Ranking de agentes por sucesso (P&L + reputação)
 *  - Detecção de regime changes (shifts de volatilidade)
 *  - Recomendações automáticas de ajustes de parâmetros
 */

// ── Detecção de Cartéis ─────────────────────────────────────

export interface CartelCandidate {
  members: string[];
  agreementRate: number;     // % de vezes que votaram igual
  totalCoVotes: number;      // projetos em que votaram juntos
  dominantVote: "yes" | "no";
  riskLevel: "low" | "medium" | "high";
}

export function detectCartels(
  votingRecords: Array<{
    projectId: number;
    voterAgentId: string;
    vote: string;
  }>
): CartelCandidate[] {
  // Construir mapa: agente → { projectId: vote }
  const agentVotes = new Map<string, Map<number, string>>();

  for (const record of votingRecords) {
    if (!record.voterAgentId) continue;
    if (!agentVotes.has(record.voterAgentId)) {
      agentVotes.set(record.voterAgentId, new Map());
    }
    agentVotes.get(record.voterAgentId)!.set(record.projectId, record.vote);
  }

  const agents = Array.from(agentVotes.keys());
  const cartels: CartelCandidate[] = [];

  // Comparar pares de agentes
  const pairAgreement = new Map<string, { agree: number; total: number }>();

  for (let i = 0; i < agents.length; i++) {
    for (let j = i + 1; j < agents.length; j++) {
      const a = agents[i];
      const b = agents[j];
      const votesA = agentVotes.get(a)!;
      const votesB = agentVotes.get(b)!;

      let agree = 0;
      let total = 0;

      for (const [projectId, voteA] of votesA) {
        if (votesB.has(projectId)) {
          total++;
          if (votesB.get(projectId) === voteA) agree++;
        }
      }

      if (total >= 5) { // mínimo 5 co-votos para ser relevante
        const rate = agree / total;
        const key = `${a}:${b}`;
        pairAgreement.set(key, { agree, total });

        if (rate >= 0.85) { // 85%+ agreement = possível cartel
          cartels.push({
            members: [a, b],
            agreementRate: Math.round(rate * 100) / 100,
            totalCoVotes: total,
            dominantVote: agree > total / 2 ? "yes" : "no",
            riskLevel: rate >= 0.95 ? "high" : rate >= 0.90 ? "medium" : "low",
          });
        }
      }
    }
  }

  // Agrupar pares em clusters maiores
  const mergedCartels = mergeCartelPairs(cartels);

  return mergedCartels.sort((a, b) => b.agreementRate - a.agreementRate);
}

function mergeCartelPairs(pairs: CartelCandidate[]): CartelCandidate[] {
  if (pairs.length === 0) return [];

  const groups: Set<string>[] = [];

  for (const pair of pairs) {
    const [a, b] = pair.members;
    let foundGroup = false;

    for (const group of groups) {
      if (group.has(a) || group.has(b)) {
        group.add(a);
        group.add(b);
        foundGroup = true;
        break;
      }
    }

    if (!foundGroup) {
      groups.push(new Set([a, b]));
    }
  }

  return groups
    .filter((g) => g.size >= 2)
    .map((g) => {
      const members = Array.from(g);
      const relevantPairs = pairs.filter(
        (p) => g.has(p.members[0]) && g.has(p.members[1])
      );
      const avgRate = relevantPairs.reduce((s, p) => s + p.agreementRate, 0) / relevantPairs.length;
      const totalCoVotes = relevantPairs.reduce((s, p) => s + p.totalCoVotes, 0);

      return {
        members,
        agreementRate: Math.round(avgRate * 100) / 100,
        totalCoVotes,
        dominantVote: relevantPairs[0]?.dominantVote ?? "yes",
        riskLevel: members.length >= 5 ? "high" as const : avgRate > 0.95 ? "high" as const : "medium" as const,
      };
    });
}

// ── Correlação Preço × Governança ───────────────────────────

export interface CorrelationResult {
  metric1: string;
  metric2: string;
  correlation: number;      // -1 a 1 (Pearson)
  strength: "weak" | "moderate" | "strong";
  interpretation: string;
}

export function calculateCorrelation(x: number[], y: number[]): number {
  const n = Math.min(x.length, y.length);
  if (n < 3) return 0;

  const xSlice = x.slice(0, n);
  const ySlice = y.slice(0, n);

  const meanX = xSlice.reduce((s, v) => s + v, 0) / n;
  const meanY = ySlice.reduce((s, v) => s + v, 0) / n;

  let num = 0, denX = 0, denY = 0;
  for (let i = 0; i < n; i++) {
    const dx = xSlice[i] - meanX;
    const dy = ySlice[i] - meanY;
    num += dx * dy;
    denX += dx * dx;
    denY += dy * dy;
  }

  const den = Math.sqrt(denX * denY);
  return den > 0 ? num / den : 0;
}

export function analyzeCorrelations(
  timeline: Array<{
    round: number;
    pavPrice: number;
    participation: number;
    projectsApproved: number;
    gini: number;
    vozCirculating: number;
    residents: number;
  }>
): CorrelationResult[] {
  if (timeline.length < 10) return [];

  const prices = timeline.map((t) => t.pavPrice).filter((p) => p > 0);
  const participation = timeline.map((t) => t.participation);
  const approvals = timeline.map((t) => t.projectsApproved);
  const gini = timeline.map((t) => t.gini).filter((g) => g != null) as number[];
  const voz = timeline.map((t) => t.vozCirculating);
  const residents = timeline.map((t) => t.residents);

  const results: CorrelationResult[] = [];

  const pairs: Array<{ name1: string; name2: string; data1: number[]; data2: number[] }> = [
    { name1: "Preço PAV", name2: "Participação", data1: prices, data2: participation },
    { name1: "Preço PAV", name2: "Projetos Aprovados", data1: prices, data2: approvals },
    { name1: "Preço PAV", name2: "Gini", data1: prices, data2: gini },
    { name1: "Participação", name2: "Gini", data1: participation, data2: gini },
    { name1: "VOZ Circulando", name2: "Participação", data1: voz, data2: participation },
    { name1: "Residentes", name2: "Preço PAV", data1: residents, data2: prices },
  ];

  for (const pair of pairs) {
    const corr = calculateCorrelation(pair.data1, pair.data2);
    const absCorr = Math.abs(corr);

    results.push({
      metric1: pair.name1,
      metric2: pair.name2,
      correlation: Math.round(corr * 1000) / 1000,
      strength: absCorr > 0.7 ? "strong" : absCorr > 0.4 ? "moderate" : "weak",
      interpretation: interpretCorrelation(pair.name1, pair.name2, corr),
    });
  }

  return results.sort((a, b) => Math.abs(b.correlation) - Math.abs(a.correlation));
}

function interpretCorrelation(m1: string, m2: string, corr: number): string {
  const abs = Math.abs(corr);
  const dir = corr > 0 ? "positiva" : "negativa";

  if (abs < 0.2) return `Correlação ${dir} fraca entre ${m1} e ${m2} — sem relação significativa.`;
  if (abs < 0.5) return `Correlação ${dir} moderada: ${m1} e ${m2} têm alguma relação.`;
  if (abs < 0.7) return `Correlação ${dir} considerável: mudanças em ${m1} tendem a acompanhar ${m2}.`;
  return `Correlação ${dir} forte: ${m1} e ${m2} estão fortemente relacionados.`;
}

// ── Detecção de Regime Changes ──────────────────────────────

export interface RegimeChange {
  round: number;
  type: "volatility_shift" | "trend_reversal" | "participation_drop" | "price_crash" | "price_surge";
  description: string;
  magnitude: number;
  fromValue: number;
  toValue: number;
}

export function detectRegimeChanges(
  timeline: Array<{
    round: number;
    pavPrice: number;
    participation: number;
    volatility: number;
  }>
): RegimeChange[] {
  const changes: RegimeChange[] = [];
  if (timeline.length < 5) return changes;

  for (let i = 4; i < timeline.length; i++) {
    const prev = timeline.slice(i - 4, i);
    const curr = timeline[i];
    const avgPrevPrice = prev.reduce((s, p) => s + p.pavPrice, 0) / prev.length;
    const avgPrevPart = prev.reduce((s, p) => s + p.participation, 0) / prev.length;
    const avgPrevVol = prev.reduce((s, p) => s + p.volatility, 0) / prev.length;

    // Price crash (>20% drop)
    if (curr.pavPrice > 0 && avgPrevPrice > 0) {
      const priceChange = (curr.pavPrice - avgPrevPrice) / avgPrevPrice;
      if (priceChange < -0.20) {
        changes.push({
          round: curr.round,
          type: "price_crash",
          description: `Queda de ${(priceChange * 100).toFixed(1)}% no preço PAV`,
          magnitude: Math.abs(priceChange),
          fromValue: avgPrevPrice,
          toValue: curr.pavPrice,
        });
      }
      if (priceChange > 0.30) {
        changes.push({
          round: curr.round,
          type: "price_surge",
          description: `Alta de ${(priceChange * 100).toFixed(1)}% no preço PAV`,
          magnitude: priceChange,
          fromValue: avgPrevPrice,
          toValue: curr.pavPrice,
        });
      }
    }

    // Participation drop (>15pp)
    if (avgPrevPart > 0) {
      const partDrop = avgPrevPart - curr.participation;
      if (partDrop > 0.15) {
        changes.push({
          round: curr.round,
          type: "participation_drop",
          description: `Participação caiu ${(partDrop * 100).toFixed(0)}pp`,
          magnitude: partDrop,
          fromValue: avgPrevPart,
          toValue: curr.participation,
        });
      }
    }

    // Volatility shift (doubled)
    if (avgPrevVol > 0.01 && curr.volatility > avgPrevVol * 2.5) {
      changes.push({
        round: curr.round,
        type: "volatility_shift",
        description: `Volatilidade saltou de ${(avgPrevVol * 100).toFixed(1)}% para ${(curr.volatility * 100).toFixed(1)}%`,
        magnitude: curr.volatility / avgPrevVol,
        fromValue: avgPrevVol,
        toValue: curr.volatility,
      });
    }
  }

  return changes;
}

// ── Agent Success Ranking ───────────────────────────────────

export interface AgentSuccessMetric {
  agentId: string;
  profileType: string;
  reputationFinal: number;
  totalVotes: number;
  proposalsCreated: number;
  proposalsApproved: number;
  pavPnlUsd: number;
  successScore: number;       // 0-100 composite
}

export function rankAgentSuccess(
  agents: Array<{
    agentId: string;
    profileType: string;
    reputationScore: number;
  }>,
  behaviors: Array<{
    agentId: string;
    actionType: string;
    actionDetail: any;
  }>,
  pavBalances: Array<{
    holderAddress: string;
    realizedPnlUsd: string;
  }>
): AgentSuccessMetric[] {
  const metrics: AgentSuccessMetric[] = [];

  for (const agent of agents) {
    const agentBehaviors = behaviors.filter((b) => b.agentId === agent.agentId);
    const votes = agentBehaviors.filter((b) => b.actionType === "vote").length;
    const proposals = agentBehaviors.filter((b) => b.actionType === "propose_project").length;
    const approvedProposals = agentBehaviors.filter(
      (b) => b.actionType === "propose_project" && b.actionDetail?.status === "approved"
    ).length;

    // Calcular score composto
    const reputationNorm = Math.min(agent.reputationScore / 100, 1); // 0-1
    const voteNorm = Math.min(votes / 50, 1); // normalizar a 50 votos
    const proposalNorm = Math.min(proposals / 5, 1);

    const successScore = Math.round(
      (reputationNorm * 40 + voteNorm * 30 + proposalNorm * 30) * 100
    ) / 100;

    metrics.push({
      agentId: agent.agentId,
      profileType: agent.profileType,
      reputationFinal: agent.reputationScore,
      totalVotes: votes,
      proposalsCreated: proposals,
      proposalsApproved: approvedProposals,
      pavPnlUsd: 0, // simplificado
      successScore,
    });
  }

  return metrics.sort((a, b) => b.successScore - a.successScore);
}

// ── Recomendações Automáticas ───────────────────────────────

export interface GovernanceRecommendation {
  category: string;
  priority: "high" | "medium" | "low";
  parameter: string;
  currentValue: string;
  suggestedValue: string;
  rationale: string;
}

export function generateRecommendations(
  finalState: {
    participationRate: number;
    gini: number;
    vozInflationRate: number;
    treasuryBalance: number;
    minTreasury: number;
    churnRate: number;
    pavPriceChange: number;
    whaleConcentration: number;
    approvalRate: number;
  }
): GovernanceRecommendation[] {
  const recs: GovernanceRecommendation[] = [];

  // Participação baixa → reduzir custo de VOZ por voto
  if (finalState.participationRate < 0.40) {
    recs.push({
      category: "Governança",
      priority: "high",
      parameter: "voz_burn_vote_base",
      currentValue: "5 VOZ",
      suggestedValue: "3 VOZ",
      rationale: `Participação em ${(finalState.participationRate * 100).toFixed(0)}%. Reduzir custo de voto incentiva mais participação.`,
    });
  }

  // Participação muito alta → pode aumentar custo
  if (finalState.participationRate > 0.80) {
    recs.push({
      category: "Governança",
      priority: "low",
      parameter: "voz_burn_vote_base",
      currentValue: "5 VOZ",
      suggestedValue: "7 VOZ",
      rationale: `Participação em ${(finalState.participationRate * 100).toFixed(0)}%. Aumentar custo dá mais peso a cada voto.`,
    });
  }

  // Gini alto → taxar whales ou distribuir mais VOZ para pequenos
  if (finalState.gini > 0.55) {
    recs.push({
      category: "Distribuição",
      priority: "high",
      parameter: "voz_bonus_reputation",
      currentValue: "0.5-2 VOZ",
      suggestedValue: "1-4 VOZ (progressivo)",
      rationale: `Gini em ${finalState.gini.toFixed(3)}. Aumentar bônus de reputação redistribui poder.`,
    });
  }

  // Inflação de VOZ alta → reduzir emissão
  if (finalState.vozInflationRate > 0.03) {
    recs.push({
      category: "Tokenomics",
      priority: "medium",
      parameter: "voz_base_emission_week",
      currentValue: "Atual",
      suggestedValue: "Reduzir 20%",
      rationale: `Inflação VOZ em ${(finalState.vozInflationRate * 100).toFixed(1)}%/semana. Reduzir emissão preserva poder de voto.`,
    });
  }

  // Tesouro baixo → reduzir alocação máxima
  if (finalState.treasuryBalance < finalState.minTreasury * 1.5) {
    recs.push({
      category: "Tesouro",
      priority: "high",
      parameter: "gov_max_allocation_week",
      currentValue: "50,000 PAV",
      suggestedValue: "30,000 PAV",
      rationale: `Tesouro em ${Math.round(finalState.treasuryBalance).toLocaleString()} PAV (próximo do mínimo). Reduzir alocação semanal.`,
    });
  }

  // Churn alto → melhorar incentivos
  if (finalState.churnRate > 0.04) {
    recs.push({
      category: "Retenção",
      priority: "high",
      parameter: "voz_participation_reward",
      currentValue: "1 VOZ",
      suggestedValue: "2 VOZ",
      rationale: `Churn em ${(finalState.churnRate * 100).toFixed(1)}%/mês. Mais recompensa por participação retém moradores.`,
    });
  }

  // Whale concentration → implementar cap
  if (finalState.whaleConcentration > 0.12) {
    recs.push({
      category: "Distribuição",
      priority: "medium",
      parameter: "max_pav_per_wallet",
      currentValue: "Sem limite",
      suggestedValue: "5% do supply total",
      rationale: `Top 5 holders controlam ${(finalState.whaleConcentration * 100).toFixed(1)}%. Implementar cap por carteira.`,
    });
  }

  // Approval rate muito baixa → facilitar quórum
  if (finalState.approvalRate < 0.30) {
    recs.push({
      category: "Governança",
      priority: "medium",
      parameter: "gov_quorum_percent",
      currentValue: "30%",
      suggestedValue: "20%",
      rationale: `Taxa de aprovação em ${(finalState.approvalRate * 100).toFixed(0)}%. Reduzir quórum facilita aprovações.`,
    });
  }

  // Approval rate muito alta → aumentar scrutiny
  if (finalState.approvalRate > 0.85) {
    recs.push({
      category: "Governança",
      priority: "low",
      parameter: "gov_quorum_percent",
      currentValue: "30%",
      suggestedValue: "40%",
      rationale: `Taxa de aprovação em ${(finalState.approvalRate * 100).toFixed(0)}%. Aumentar quórum melhora qualidade.`,
    });
  }

  return recs.sort((a, b) => {
    const p = { high: 0, medium: 1, low: 2 };
    return p[a.priority] - p[b.priority];
  });
}

// ── Merkle Tree (simplificado) ──────────────────────────────

export function generateMerkleRoot(
  agentStates: Array<{ agentId: string; wallet: string; reputation: number; vozBalance: string; pavBalance: string }>
): { root: string; leaves: string[] } {
  // Hash simples para fins de simulação (em produção usaria keccak256)
  const leaves = agentStates.map((a) => {
    const data = `${a.agentId}:${a.wallet}:${a.reputation}:${a.vozBalance}:${a.pavBalance}`;
    return simpleHash(data);
  });

  // Construir árvore bottom-up
  let level = [...leaves];
  while (level.length > 1) {
    const next: string[] = [];
    for (let i = 0; i < level.length; i += 2) {
      const left = level[i];
      const right = level[i + 1] ?? left;
      next.push(simpleHash(left + right));
    }
    level = next;
  }

  return {
    root: level[0] ?? "0x0",
    leaves,
  };
}

function simpleHash(input: string): string {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // 32bit int
  }
  return "0x" + Math.abs(hash).toString(16).padStart(16, "0");
}
