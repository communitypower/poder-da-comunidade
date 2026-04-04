import { z } from "zod";
import { publicProcedure, protectedProcedure, adminProcedure, router } from "../_core/trpc";
import { createCadastro, listCadastros, getCadastroById, updateCadastroStatus } from "../db";

export const cadastrosRouter = router({
  // Criar novo cadastro (público - qualquer morador pode se cadastrar)
  create: publicProcedure
    .input(
      z.object({
        nome: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
        cpf: z.string().min(11, "CPF inválido").max(14),
        whatsapp: z.string().min(10, "WhatsApp inválido").max(20),
        endereco: z.string().min(5, "Endereço deve ter pelo menos 5 caracteres"),
        comprovante: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const result = await createCadastro({
        nome: input.nome,
        cpf: input.cpf,
        whatsapp: input.whatsapp,
        endereco: input.endereco,
        comprovante: input.comprovante ?? null,
        status: "pendente",
      });
      return { success: true, id: Number(result[0].insertId) };
    }),

  // Listar todos os cadastros (admin only - para o dashboard do comitê)
  list: adminProcedure.query(async () => {
    const cadastros = await listCadastros();
    return cadastros;
  }),

  // Buscar cadastro por ID
  getById: adminProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const cadastro = await getCadastroById(input.id);
      if (!cadastro) {
        throw new Error("Cadastro não encontrado");
      }
      return cadastro;
    }),

  // Aprovar cadastro (admin only)
  approve: adminProcedure
    .input(
      z.object({
        id: z.number(),
        walletAddress: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const cadastro = await getCadastroById(input.id);
      if (!cadastro) {
        throw new Error("Cadastro não encontrado");
      }
      if (cadastro.status !== "pendente") {
        throw new Error("Este cadastro já foi processado");
      }
      await updateCadastroStatus(input.id, "aprovado", input.walletAddress);
      return { success: true, message: "Cadastro aprovado com sucesso" };
    }),

  // Rejeitar cadastro (admin only)
  reject: adminProcedure
    .input(
      z.object({
        id: z.number(),
        motivo: z.string().min(5, "Motivo de rejeição deve ter pelo menos 5 caracteres"),
      })
    )
    .mutation(async ({ input }) => {
      const cadastro = await getCadastroById(input.id);
      if (!cadastro) {
        throw new Error("Cadastro não encontrado");
      }
      if (cadastro.status !== "pendente") {
        throw new Error("Este cadastro já foi processado");
      }
      await updateCadastroStatus(input.id, "rejeitado", undefined, input.motivo);
      return { success: true, message: "Cadastro rejeitado" };
    }),

  // Estatísticas (admin only)
  stats: adminProcedure.query(async () => {
    const cadastros = await listCadastros();
    const pendentes = cadastros.filter((c) => c.status === "pendente").length;
    const aprovados = cadastros.filter((c) => c.status === "aprovado").length;
    const rejeitados = cadastros.filter((c) => c.status === "rejeitado").length;
    return { total: cadastros.length, pendentes, aprovados, rejeitados };
  }),
});
