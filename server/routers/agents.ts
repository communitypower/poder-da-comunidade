import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";

export const agentsRouter = router({
  getAllAgents: publicProcedure
    .input(z.object({
      limit: z.number().optional().default(100),
      offset: z.number().optional().default(0),
    }))
    .query(async ({ ctx, input }) => {
      // TODO: Implement real agents from database
      // For now, return mock data
      const agents = [];
      for (let i = 1; i <= Math.min(input.limit, 1248); i++) {
        agents.push({
          id: `agent_${i}`,
          name: `Agente ${i}`,
          type: ["Conservador", "Moderado", "Arrojado", "Especulador"][Math.floor(Math.random() * 4)],
          wealth: Math.random() * 10000,
          reputation: Math.random() * 100,
          strategy: ["HODL", "Trading", "Staking", "Governance"][Math.floor(Math.random() * 4)],
          satisfaction: Math.random(),
          tokens: {
            pav: Math.random() * 1000,
            voz: Math.random() * 500,
          },
          activity: Math.random(),
          lastAction: new Date(Date.now() - Math.random() * 86400000).toISOString(),
        });
      }
      return agents;
    }),

  getAgentDetails: publicProcedure
    .input(z.object({
      agentId: z.string(),
    }))
    .query(async ({ ctx, input }) => {
      // TODO: Implement real agent details
      return {
        id: input.agentId,
        name: `Agente ${input.agentId.split('_')[1]}`,
        profile: {
          age: Math.floor(Math.random() * 60) + 18,
          income: Math.random() * 5000,
          riskTolerance: Math.random(),
          experience: Math.floor(Math.random() * 10),
        },
        portfolio: {
          pav: Math.random() * 1000,
          voz: Math.random() * 500,
          totalValue: Math.random() * 10000,
        },
        behavior: {
          tradingFrequency: Math.random(),
          governanceParticipation: Math.random(),
          socialActivity: Math.random(),
        },
        history: [], // TODO: Add transaction history
      };
    }),

  getAgentStats: publicProcedure.query(async ({ ctx }) => {
    return {
      totalAgents: 1248,
      activeAgents: 1248,
      averageWealth: 1250,
      averageReputation: 65,
      strategyDistribution: {
        HODL: 0.4,
        Trading: 0.3,
        Staking: 0.2,
        Governance: 0.1,
      },
      typeDistribution: {
        Conservador: 0.3,
        Moderado: 0.4,
        Arrojado: 0.2,
        Especulador: 0.1,
      },
    };
  }),
});

export type AgentsRouter = typeof agentsRouter;