import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";

export const governanceRouter = router({
  getProjects: publicProcedure.query(async ({ ctx }) => {
    // TODO: Implement real projects from database
    return [
      {
        id: "proj_1",
        title: "Sistema de Saúde Comunitária",
        description: "Implementar infraestrutura de saúde digital",
        cost: 50000,
        votes: 245,
        status: "active",
        satisfaction: 0.85,
        createdAt: new Date().toISOString(),
      },
      {
        id: "proj_2",
        title: "Educação Digital",
        description: "Plataforma de aprendizado online",
        cost: 75000,
        votes: 189,
        status: "active",
        satisfaction: 0.78,
        createdAt: new Date().toISOString(),
      },
    ];
  }),

  createProject: publicProcedure
    .input(z.object({
      title: z.string(),
      description: z.string(),
      cost: z.number(),
      proposerId: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement project creation
      return {
        success: true,
        message: "Projeto criado com sucesso",
        projectId: `proj_${Date.now()}`,
      };
    }),

  vote: publicProcedure
    .input(z.object({
      projectId: z.string(),
      agentId: z.string(),
      vote: z.enum(["yes", "no"]),
      weight: z.number(),
    }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement voting logic
      return {
        success: true,
        message: "Voto registrado",
        voteId: `vote_${Date.now()}`,
      };
    }),
});

export type GovernanceRouter = typeof governanceRouter;