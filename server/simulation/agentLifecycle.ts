/**
 * PAVÃO — Agent Lifecycle Manager
 * 
 * Gerencia criação e destruição dinâmica de agentes durante a simulação:
 *  - Criar novos residentes com wallet, NFT, VOZ, PAV
 *  - Desativar agentes que saem (churn)
 *  - Ativar especuladores na fase ICO
 *  - Tracking de agent lifecycle events
 */

import { randomBytes } from "crypto";
import {
  insertResidentsBatch,
  insertMerchantsBatch,
  insertNftsBatch,
  insertVozBalancesBatch,
  insertPavBalancesBatch,
  deactivateResident,
  getActiveResidents,
  getActiveMerchants,
  insertBehaviorsBatch,
} from "../db";
import {
  randomBetween,
  randomInt,
  pick,
} from "./constants";
import type {
  InsertResident,
  InsertMerchant,
  InsertNftPavao,
  InsertVozBalance,
  InsertPavBalance,
  InsertAgentBehavior,
  Resident,
  Merchant,
} from "../../drizzle/schema";

// ── Nomes ───────────────────────────────────────────────────

const FIRST_NAMES = [
  "Ana", "Maria", "João", "Pedro", "Lucas", "Juliana", "Fernanda", "Carlos",
  "Rafael", "Marcos", "Patrícia", "Camila", "André", "Bruno", "Daniela",
  "Eduardo", "Felipe", "Gabriela", "Helena", "Igor", "Larissa", "Matheus",
  "Natália", "Paulo", "Roberto", "Sandra", "Thiago", "Vanessa", "Wellington",
  "Yasmin", "Aline", "Beatriz", "Diego", "Érica", "Fábio", "Gustavo",
];

const LAST_NAMES = [
  "Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Alves",
  "Pereira", "Lima", "Gomes", "Costa", "Ribeiro", "Martins", "Carvalho",
  "Araújo", "Melo", "Barbosa", "Nascimento", "Moura", "Monteiro",
];

const MERCHANT_PREFIXES = [
  "Mercadinho", "Loja", "Bar", "Salão", "Oficina", "Padaria",
  "Restaurante", "Farmácia", "Lanchonete", "Pet Shop", "Barbearia",
  "Costura", "Açougue", "Sorveteria", "Academia",
];

// ── Counter (global para evitar colisão de IDs) ─────────────

let _residentCounter = 2000; // começa acima dos iniciais (1248)
let _merchantCounter = 500;
let _nftCounter = 2000;

export function setCounters(residents: number, merchants: number, nfts: number) {
  _residentCounter = residents;
  _merchantCounter = merchants;
  _nftCounter = nfts;
}

function generateWallet(): string {
  return "0x" + randomBytes(20).toString("hex");
}

// ── Criar novos residentes ──────────────────────────────────

export interface NewAgentResult {
  residentsCreated: InsertResident[];
  merchantsCreated: InsertMerchant[];
  behaviors: InsertAgentBehavior[];
}

export async function createNewResidents(
  count: number,
  roundId: number
): Promise<NewAgentResult> {
  const newResidents: InsertResident[] = [];
  const nfts: InsertNftPavao[] = [];
  const vozBals: InsertVozBalance[] = [];
  const pavBals: InsertPavBalance[] = [];
  const behaviors: InsertAgentBehavior[] = [];

  for (let i = 0; i < count; i++) {
    const wallet = generateWallet();
    const agentId = `RES-${String(++_residentCounter).padStart(4, "0")}`;

    // Novos residentes têm distribuição diferente dos iniciais
    // Mais passivos e poucos ativos (seleção natural — quem entra tarde é menos engajado)
    const profileRoll = Math.random();
    let profileType: InsertResident["profileType"];
    if (profileRoll < 0.15) profileType = "ativo_conservador";
    else if (profileRoll < 0.25) profileType = "ativo_progressista";
    else if (profileRoll < 0.30) profileType = "ativo_especulador";
    else profileType = "passivo"; // 70% passivos

    const resident: InsertResident = {
      agentId,
      name: `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`,
      walletAddress: wallet,
      profileType,
      reputationScore: randomBetween(20, 45), // novatos começam baixo
      activityLevel: randomBetween(0.1, 0.5),
      votingPropensity: profileType === "passivo"
        ? randomBetween(0.05, 0.20)
        : randomBetween(0.3, 0.7),
      preferredProjectType: pick(["infraestrutura", "social", "economico", "cultural", "seguranca"]),
      pavHoldStrategy: profileType === "ativo_especulador"
        ? pick(["trader", "speculator"])
        : "indiferente",
      riskTolerance: randomBetween(0.2, 0.6),
      stopLossPercent: 15,
      takeProfitPercent: 50,
      isActive: true,
    };

    newResidents.push(resident);

    nfts.push({
      tokenId: ++_nftCounter,
      ownerAddress: wallet,
      tier: "resident",
      participationScore: 0,
      votingPower: 1,
      metadataUri: `ipfs://pavao-nft/resident/${_nftCounter}`,
    });

    vozBals.push({
      holderAddress: wallet,
      balance: "0",
      totalEarned: "0",
      totalBurned: "0",
    });

    pavBals.push({
      holderAddress: wallet,
      balance: "0",
      costBasisUsd: "0",
      totalBought: "0",
      totalSold: "0",
      realizedPnlUsd: "0",
    });

    behaviors.push({
      agentId,
      roundId,
      actionType: "enter",
      actionDetail: { profileType, reputation: resident.reputationScore },
      outcome: "success",
      decisionRationale: `Novo residente entrou na rodada ${roundId}`,
    });
  }

  if (newResidents.length > 0) {
    await insertResidentsBatch(newResidents);
    await insertNftsBatch(nfts);
    await insertVozBalancesBatch(vozBals);
    await insertPavBalancesBatch(pavBals);
  }

  return { residentsCreated: newResidents, merchantsCreated: [], behaviors };
}

// ── Criar novos comerciantes ────────────────────────────────

export async function createNewMerchants(
  count: number,
  roundId: number
): Promise<NewAgentResult> {
  const newMerchants: InsertMerchant[] = [];
  const nfts: InsertNftPavao[] = [];
  const vozBals: InsertVozBalance[] = [];
  const pavBals: InsertPavBalance[] = [];
  const behaviors: InsertAgentBehavior[] = [];

  const categories = [
    "alimentacao", "servicos", "comercio", "turismo",
    "tecnologia", "educacao", "saude", "outro",
  ] as const;

  for (let i = 0; i < count; i++) {
    const wallet = generateWallet();
    const agentId = `MER-${String(++_merchantCounter).padStart(4, "0")}`;
    const category = pick([...categories]);

    const merchant: InsertMerchant = {
      agentId,
      name: `${pick(MERCHANT_PREFIXES)} ${pick(LAST_NAMES)}`,
      walletAddress: wallet,
      category,
      reputationScore: randomBetween(30, 55),
      transactionVolume: "0",
      weeklyRevenuePav: "0",
      votingPropensity: randomBetween(0.3, 0.7),
      preferredProjectType: pick(["economico", "infraestrutura"]) as any,
      isActive: true,
    };

    newMerchants.push(merchant);

    nfts.push({
      tokenId: ++_nftCounter,
      ownerAddress: wallet,
      tier: "merchant",
      participationScore: 0,
      votingPower: 1.2,
      metadataUri: `ipfs://pavao-nft/merchant/${_nftCounter}`,
    });

    vozBals.push({ holderAddress: wallet, balance: "0", totalEarned: "0", totalBurned: "0" });
    pavBals.push({ holderAddress: wallet, balance: "0", costBasisUsd: "0", totalBought: "0", totalSold: "0", realizedPnlUsd: "0" });

    behaviors.push({
      agentId,
      roundId,
      actionType: "enter",
      actionDetail: { category, type: "merchant" },
      outcome: "success",
      decisionRationale: `Novo comerciante (${category}) entrou na rodada ${roundId}`,
    });
  }

  if (newMerchants.length > 0) {
    await insertMerchantsBatch(newMerchants);
    await insertNftsBatch(nfts);
    await insertVozBalancesBatch(vozBals);
    await insertPavBalancesBatch(pavBals);
  }

  return { residentsCreated: [], merchantsCreated: newMerchants, behaviors };
}

// ── Processar churn (desativar agentes) ─────────────────────

export async function processChurn(
  residents: Resident[],
  churnCount: number,
  roundId: number
): Promise<{ churned: string[]; behaviors: InsertAgentBehavior[] }> {
  const churned: string[] = [];
  const behaviors: InsertAgentBehavior[] = [];

  if (churnCount <= 0) return { churned, behaviors };

  // Priorizar passivos com baixa reputação para churn
  const candidates = residents
    .filter((r) => r.isActive && r.profileType !== "governanca") // governança nunca sai
    .sort((a, b) => {
      // Score de churn: baixa reputação + passivo = mais provável
      const scoreA = (a.reputationScore ?? 50) + (a.profileType === "passivo" ? -20 : 0);
      const scoreB = (b.reputationScore ?? 50) + (b.profileType === "passivo" ? -20 : 0);
      return scoreA - scoreB;
    });

  const toChurn = candidates.slice(0, Math.min(churnCount, candidates.length));

  for (const resident of toChurn) {
    await deactivateResident(resident.agentId, roundId);
    churned.push(resident.agentId);

    behaviors.push({
      agentId: resident.agentId,
      roundId,
      actionType: "exit",
      actionDetail: {
        reason: "churn",
        reputation: resident.reputationScore,
        profileType: resident.profileType,
      },
      outcome: "success",
      decisionRationale: `Saiu por inatividade (rep: ${resident.reputationScore?.toFixed(0)})`,
    });
  }

  return { churned, behaviors };
}

// ── Ativar especuladores (fase ICO) ─────────────────────────

export async function activateSpeculators(
  residents: Resident[],
  roundId: number
): Promise<{ activated: string[]; behaviors: InsertAgentBehavior[] }> {
  const activated: string[] = [];
  const behaviors: InsertAgentBehavior[] = [];

  const inactiveSpecs = residents.filter(
    (r) => !r.isActive && r.profileType === "ativo_especulador"
  );

  for (const spec of inactiveSpecs) {
    // Ativar (nota: precisaria de update no DB — simplificado)
    activated.push(spec.agentId);

    behaviors.push({
      agentId: spec.agentId,
      roundId,
      actionType: "enter",
      actionDetail: { reason: "ico_activation", type: "speculator" },
      outcome: "success",
      decisionRationale: "Especulador ativado pela fase ICO",
    });
  }

  return { activated, behaviors };
}
