import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";

export const eventsRouter = router({
  getEvents: publicProcedure
    .input(z.object({
      limit: z.number().optional().default(50),
      offset: z.number().optional().default(0),
    }))
    .query(async ({ ctx, input }) => {
      // TODO: Implement real events from database
      return [
        {
          id: "evt_1",
          type: "simulation_start",
          message: "Ecossistema Pavão inicializado",
          timestamp: new Date().toISOString(),
          round: 0,
          data: { population: 1248 },
        },
        {
          id: "evt_2",
          type: "project_created",
          message: "Novo projeto proposto: Sistema de Saúde Comunitária",
          timestamp: new Date(Date.now() - 1000).toISOString(),
          round: 1,
          data: { projectId: "proj_1", cost: 50000 },
        },
        {
          id: "evt_3",
          type: "market_trade",
          message: "Grande volume de negociação detectado",
          timestamp: new Date(Date.now() - 2000).toISOString(),
          round: 2,
          data: { volume: 125000, price: 1.25 },
        },
      ];
    }),

  getEventTypes: publicProcedure.query(async ({ ctx }) => {
    return [
      { type: "simulation_start", label: "Início da Simulação", color: "blue" },
      { type: "project_created", label: "Projeto Criado", color: "green" },
      { type: "project_completed", label: "Projeto Concluído", color: "purple" },
      { type: "market_trade", label: "Negociação", color: "orange" },
      { type: "agent_action", label: "Ação do Agente", color: "gray" },
      { type: "economic_event", label: "Evento Econômico", color: "red" },
    ];
  }),
});

export type EventsRouter = typeof eventsRouter;