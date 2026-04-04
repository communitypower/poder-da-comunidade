import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the database functions
vi.mock("./db", () => {
  const mockCadastros: Array<{
    id: number;
    nome: string;
    cpf: string;
    whatsapp: string;
    endereco: string;
    comprovante: string | null;
    status: "pendente" | "aprovado" | "rejeitado";
    motivoRejeicao: string | null;
    walletAddress: string | null;
    createdAt: Date;
    updatedAt: Date;
  }> = [];
  let nextId = 1;

  return {
    getDb: vi.fn().mockResolvedValue({}),
    upsertUser: vi.fn(),
    getUserByOpenId: vi.fn(),
    createCadastro: vi.fn().mockImplementation(async (data: Record<string, unknown>) => {
      const cadastro = {
        id: nextId++,
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockCadastros.push(cadastro as typeof mockCadastros[0]);
      return [{ insertId: cadastro.id }];
    }),
    listCadastros: vi.fn().mockImplementation(async () => {
      return [...mockCadastros].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    }),
    getCadastroById: vi.fn().mockImplementation(async (id: number) => {
      return mockCadastros.find((c) => c.id === id);
    }),
    updateCadastroStatus: vi.fn().mockImplementation(async (id: number, status: string, walletAddress?: string, motivoRejeicao?: string) => {
      const cadastro = mockCadastros.find((c) => c.id === id);
      if (cadastro) {
        cadastro.status = status as "pendente" | "aprovado" | "rejeitado";
        if (walletAddress) cadastro.walletAddress = walletAddress;
        if (motivoRejeicao) cadastro.motivoRejeicao = motivoRejeicao;
      }
    }),
    // Reset helper for tests
    _resetMockCadastros: () => {
      mockCadastros.length = 0;
      nextId = 1;
    },
  };
});

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

function createAdminContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@pavao.com",
    name: "Admin Comitê",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

function createRegularUserContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 2,
    openId: "regular-user",
    email: "user@pavao.com",
    name: "Morador Regular",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("cadastros", () => {
  beforeEach(async () => {
    const db = await import("./db");
    (db as unknown as { _resetMockCadastros: () => void })._resetMockCadastros();
  });

  describe("create", () => {
    it("permite criar cadastro sem autenticação (público)", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.cadastros.create({
        nome: "João da Silva",
        cpf: "123.456.789-00",
        whatsapp: "+55 21 98765-4321",
        endereco: "Rua Nova, Beco do Sossego, Casa 12",
      });

      expect(result).toEqual({ success: true, id: expect.any(Number) });
    });

    it("rejeita cadastro com nome muito curto", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.cadastros.create({
          nome: "Jo",
          cpf: "123.456.789-00",
          whatsapp: "+55 21 98765-4321",
          endereco: "Rua Nova, Casa 12",
        })
      ).rejects.toThrow();
    });

    it("rejeita cadastro com CPF inválido (muito curto)", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.cadastros.create({
          nome: "João da Silva",
          cpf: "123",
          whatsapp: "+55 21 98765-4321",
          endereco: "Rua Nova, Casa 12",
        })
      ).rejects.toThrow();
    });
  });

  describe("list", () => {
    it("retorna lista de cadastros para admin", async () => {
      const publicCtx = createPublicContext();
      const publicCaller = appRouter.createCaller(publicCtx);

      // Criar alguns cadastros
      await publicCaller.cadastros.create({
        nome: "João da Silva",
        cpf: "123.456.789-00",
        whatsapp: "+55 21 98765-4321",
        endereco: "Rua Nova, Casa 12",
      });
      await publicCaller.cadastros.create({
        nome: "Maria Oliveira",
        cpf: "987.654.321-11",
        whatsapp: "+55 21 91234-5678",
        endereco: "Ladeira do Pavão, Apto 2",
      });

      const adminCtx = createAdminContext();
      const adminCaller = appRouter.createCaller(adminCtx);
      const cadastros = await adminCaller.cadastros.list();

      expect(cadastros).toHaveLength(2);
    });

    it("rejeita acesso de usuário não-admin", async () => {
      const ctx = createRegularUserContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.cadastros.list()).rejects.toThrow();
    });

    it("rejeita acesso de usuário não autenticado", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.cadastros.list()).rejects.toThrow();
    });
  });

  describe("approve", () => {
    it("aprova cadastro pendente como admin", async () => {
      const publicCtx = createPublicContext();
      const publicCaller = appRouter.createCaller(publicCtx);

      const created = await publicCaller.cadastros.create({
        nome: "João da Silva",
        cpf: "123.456.789-00",
        whatsapp: "+55 21 98765-4321",
        endereco: "Rua Nova, Casa 12",
      });

      const adminCtx = createAdminContext();
      const adminCaller = appRouter.createCaller(adminCtx);

      const result = await adminCaller.cadastros.approve({
        id: created.id,
        walletAddress: "0x1234567890abcdef1234567890abcdef12345678",
      });

      expect(result).toEqual({ success: true, message: "Cadastro aprovado com sucesso" });
    });

    it("rejeita aprovação por usuário não-admin", async () => {
      const ctx = createRegularUserContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.cadastros.approve({ id: 1 })).rejects.toThrow();
    });
  });

  describe("reject", () => {
    it("rejeita cadastro pendente com motivo", async () => {
      const publicCtx = createPublicContext();
      const publicCaller = appRouter.createCaller(publicCtx);

      const created = await publicCaller.cadastros.create({
        nome: "Carlos Santos",
        cpf: "456.789.123-22",
        whatsapp: "+55 21 99999-8888",
        endereco: "Rua Principal, Perto da Quadra",
      });

      const adminCtx = createAdminContext();
      const adminCaller = appRouter.createCaller(adminCtx);

      const result = await adminCaller.cadastros.reject({
        id: created.id,
        motivo: "Comprovante de residência ilegível",
      });

      expect(result).toEqual({ success: true, message: "Cadastro rejeitado" });
    });

    it("rejeita sem motivo suficiente", async () => {
      const publicCtx = createPublicContext();
      const publicCaller = appRouter.createCaller(publicCtx);

      const created = await publicCaller.cadastros.create({
        nome: "Carlos Santos",
        cpf: "456.789.123-22",
        whatsapp: "+55 21 99999-8888",
        endereco: "Rua Principal, Perto da Quadra",
      });

      const adminCtx = createAdminContext();
      const adminCaller = appRouter.createCaller(adminCtx);

      await expect(
        adminCaller.cadastros.reject({
          id: created.id,
          motivo: "abc",
        })
      ).rejects.toThrow();
    });
  });

  describe("stats", () => {
    it("retorna estatísticas corretas", async () => {
      const publicCtx = createPublicContext();
      const publicCaller = appRouter.createCaller(publicCtx);

      await publicCaller.cadastros.create({
        nome: "João da Silva",
        cpf: "123.456.789-00",
        whatsapp: "+55 21 98765-4321",
        endereco: "Rua Nova, Casa 12",
      });

      const adminCtx = createAdminContext();
      const adminCaller = appRouter.createCaller(adminCtx);

      const stats = await adminCaller.cadastros.stats();

      expect(stats.total).toBe(1);
      expect(stats.pendentes).toBe(1);
      expect(stats.aprovados).toBe(0);
      expect(stats.rejeitados).toBe(0);
    });
  });
});
