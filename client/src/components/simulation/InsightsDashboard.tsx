/**
 * PAVÃO — Dashboard de Insights Avançados
 * Cartéis, correlações, regime changes, ranking de agentes, recomendações
 */

import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useSimulationStatus } from "@/hooks/useSimulation";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  Cell,
} from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  AlertTriangle,
  TrendingUp,
  Users,
  Shield,
  Lightbulb,
  Loader2,
  Link2,
  Zap,
  Trophy,
  GitBranch,
} from "lucide-react";

export default function InsightsDashboard() {
  const { data: status } = useSimulationStatus();
  const hasData = (status?.currentRound ?? 0) > 0;

  if (!hasData) {
    return (
      <div className="text-center py-20 text-muted-foreground">
        Execute rodadas da simulação para ver insights avançados.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Insights Avançados</h2>
        <p className="text-muted-foreground mt-1">
          Análises de rede, correlações, detecção de padrões e recomendações
        </p>
      </div>

      <Tabs defaultValue="recommendations" className="space-y-4">
        <TabsList className="flex flex-wrap gap-0.5">
          <TabsTrigger value="recommendations" className="gap-1.5">
            <Lightbulb className="h-4 w-4" />
            Recomendações
          </TabsTrigger>
          <TabsTrigger value="cartels" className="gap-1.5">
            <Users className="h-4 w-4" />
            Cartéis
          </TabsTrigger>
          <TabsTrigger value="correlations" className="gap-1.5">
            <Link2 className="h-4 w-4" />
            Correlações
          </TabsTrigger>
          <TabsTrigger value="regimes" className="gap-1.5">
            <Zap className="h-4 w-4" />
            Regime Changes
          </TabsTrigger>
          <TabsTrigger value="ranking" className="gap-1.5">
            <Trophy className="h-4 w-4" />
            Ranking
          </TabsTrigger>
          <TabsTrigger value="merkle" className="gap-1.5">
            <GitBranch className="h-4 w-4" />
            Merkle
          </TabsTrigger>
        </TabsList>

        <TabsContent value="recommendations"><RecommendationsTab /></TabsContent>
        <TabsContent value="cartels"><CartelsTab /></TabsContent>
        <TabsContent value="correlations"><CorrelationsTab /></TabsContent>
        <TabsContent value="regimes"><RegimeChangesTab /></TabsContent>
        <TabsContent value="ranking"><RankingTab /></TabsContent>
        <TabsContent value="merkle"><MerkleTab /></TabsContent>
      </Tabs>
    </div>
  );
}

// ── Recommendations ─────────────────────────────────────────

function RecommendationsTab() {
  const { data, isLoading } = trpc.insights.recommendations.useQuery();

  if (isLoading) return <Spinner />;
  if (!data || data.noData) return <NoData />;

  const priorityColors = { high: "border-red-300 bg-red-50", medium: "border-yellow-300 bg-yellow-50", low: "border-blue-200 bg-blue-50" };
  const priorityLabels = { high: "🔴 Alta", medium: "🟡 Média", low: "🔵 Baixa" };

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">{data.recommendations.length} recomendações geradas</p>
      {data.recommendations.map((rec: any, i: number) => (
        <div key={i} className={`rounded-lg border p-4 ${priorityColors[rec.priority as keyof typeof priorityColors] ?? ""}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold">{rec.category}</span>
            <span className="text-xs">{priorityLabels[rec.priority as keyof typeof priorityLabels]}</span>
          </div>
          <p className="text-sm mb-2">{rec.rationale}</p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span>Parâmetro: <code className="font-mono">{rec.parameter}</code></span>
            <span>Atual: <strong>{rec.currentValue}</strong></span>
            <span>Sugerido: <strong className="text-primary">{rec.suggestedValue}</strong></span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Cartels ─────────────────────────────────────────────────

function CartelsTab() {
  const { data, isLoading } = trpc.insights.cartels.useQuery();

  if (isLoading) return <Spinner />;

  const riskColors = { high: "text-red-600 bg-red-100", medium: "text-yellow-600 bg-yellow-100", low: "text-blue-600 bg-blue-100" };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <StatBox label="Cartéis Detectados" value={data?.totalCartelsDetected ?? 0} />
        <StatBox label="Alto Risco" value={data?.highRisk ?? 0} color="text-red-600" />
        <StatBox label="Agentes em Cartéis" value={data?.cartels?.reduce((s: number, c: any) => s + c.members.length, 0) ?? 0} />
      </div>

      <ScrollArea className="h-[400px]">
        <div className="space-y-2 pr-3">
          {(data?.cartels ?? []).map((cartel: any, i: number) => (
            <div key={i} className="rounded-lg border bg-card p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium">{cartel.members.length} membros</span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${riskColors[cartel.riskLevel as keyof typeof riskColors]}`}>
                  {cartel.riskLevel}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Concordância: {(cartel.agreementRate * 100).toFixed(0)}% em {cartel.totalCoVotes} co-votos
              </p>
              <p className="text-xs font-mono mt-1 text-muted-foreground truncate">
                {cartel.members.slice(0, 8).join(", ")}{cartel.members.length > 8 ? "..." : ""}
              </p>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

// ── Correlations ────────────────────────────────────────────

function CorrelationsTab() {
  const { data, isLoading } = trpc.insights.correlations.useQuery();

  if (isLoading) return <Spinner />;
  if (data?.insufficient) return <NoData msg="Dados insuficientes (mín. 10 rodadas)" />;

  const barData = (data?.correlations ?? []).map((c: any) => ({
    name: `${c.metric1} × ${c.metric2}`,
    correlation: c.correlation,
    color: c.correlation > 0 ? "#10b981" : "#ef4444",
  }));

  return (
    <div className="space-y-4">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={barData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis type="number" domain={[-1, 1]} tick={{ fontSize: 11 }} />
          <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={180} />
          <Tooltip formatter={(v: number) => [v.toFixed(3), "Correlação"]} />
          <Bar dataKey="correlation" radius={[0, 4, 4, 0]}>
            {barData.map((entry: any, idx: number) => (
              <Cell key={idx} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="space-y-2">
        {(data?.correlations ?? []).map((c: any, i: number) => (
          <div key={i} className="rounded-lg border bg-card p-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="font-medium">{c.metric1} × {c.metric2}</span>
              <span className={`font-mono font-bold ${c.correlation > 0 ? "text-green-600" : "text-red-500"}`}>
                {c.correlation > 0 ? "+" : ""}{c.correlation.toFixed(3)}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">{c.interpretation}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Regime Changes ──────────────────────────────────────────

function RegimeChangesTab() {
  const { data, isLoading } = trpc.insights.regimeChanges.useQuery();

  if (isLoading) return <Spinner />;

  const typeIcons: Record<string, string> = {
    price_crash: "📉",
    price_surge: "📈",
    participation_drop: "👥",
    volatility_shift: "⚡",
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatBox label="Total Mudanças" value={data?.totalChanges ?? 0} />
        <StatBox label="Crashes" value={data?.bySeverity?.crashes ?? 0} color="text-red-600" />
        <StatBox label="Surges" value={data?.bySeverity?.surges ?? 0} color="text-green-600" />
        <StatBox label="Vol. Shifts" value={data?.bySeverity?.volatilityShifts ?? 0} color="text-yellow-600" />
      </div>

      <ScrollArea className="h-[400px]">
        <div className="space-y-2 pr-3">
          {(data?.changes ?? []).map((c: any, i: number) => (
            <div key={i} className="rounded-lg border bg-card p-3 text-sm">
              <div className="flex items-center gap-2 mb-1">
                <span>{typeIcons[c.type] ?? "🔄"}</span>
                <span className="font-medium">Rodada {c.round}</span>
              </div>
              <p className="text-muted-foreground">{c.description}</p>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

// ── Agent Ranking ───────────────────────────────────────────

function RankingTab() {
  const { data, isLoading } = trpc.insights.agentRanking.useQuery({ limit: 20 });

  if (isLoading) return <Spinner />;

  const profileColors: Record<string, string> = {
    ativo_conservador: "#3b82f6",
    ativo_progressista: "#8b5cf6",
    ativo_especulador: "#f59e0b",
    passivo: "#94a3b8",
    governanca: "#10b981",
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Top {data?.ranking?.length ?? 0} de {data?.totalAgents ?? 0} agentes</p>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="px-3 py-2 text-left">#</th>
              <th className="px-3 py-2 text-left">Agente</th>
              <th className="px-3 py-2 text-left">Perfil</th>
              <th className="px-3 py-2 text-right">Reputação</th>
              <th className="px-3 py-2 text-right">Score</th>
            </tr>
          </thead>
          <tbody>
            {(data?.ranking ?? []).map((agent: any, i: number) => (
              <tr key={agent.agentId} className="border-b">
                <td className="px-3 py-2 font-medium">
                  {i < 3 ? ["🥇", "🥈", "🥉"][i] : i + 1}
                </td>
                <td className="px-3 py-2 font-mono">{agent.agentId}</td>
                <td className="px-3 py-2">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full mr-1.5"
                    style={{ backgroundColor: profileColors[agent.profileType] ?? "#6b7280" }}
                  />
                  {agent.profileType}
                </td>
                <td className="px-3 py-2 text-right">{agent.reputationFinal.toFixed(1)}</td>
                <td className="px-3 py-2 text-right font-bold">{agent.successScore}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Merkle Tree ─────────────────────────────────────────────

function MerkleTab() {
  const { data, isLoading } = trpc.insights.merkleTree.useQuery();

  if (isLoading) return <Spinner />;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border-2 border-dashed p-6">
        <h3 className="font-semibold mb-2">Merkle Root do Estado Final</h3>
        <p className="font-mono text-sm bg-muted p-3 rounded-lg break-all">
          {data?.merkleRoot ?? "—"}
        </p>
        <div className="flex gap-4 mt-3 text-sm text-muted-foreground">
          <span>Leaves: {data?.totalLeaves ?? 0}</span>
          <span>Timestamp: {data?.timestamp?.split("T")[0] ?? "—"}</span>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2 text-muted-foreground">Amostra de Leaves (primeiras 10)</h4>
        <div className="space-y-1">
          {(data?.sampleLeaves ?? []).map((leaf: string, i: number) => (
            <div key={i} className="font-mono text-xs bg-muted/50 px-3 py-1 rounded">
              [{i}] {leaf}
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Esta Merkle root pode ser publicada em blockchain (IPFS) para comprovar o estado final
        imutável de todos os agentes do ecossistema.
      </p>
    </div>
  );
}

// ── Shared Components ───────────────────────────────────────

function Spinner() {
  return (
    <div className="flex items-center justify-center py-16">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  );
}

function NoData({ msg }: { msg?: string }) {
  return (
    <div className="text-center py-16 text-muted-foreground">
      {msg ?? "Sem dados disponíveis."}
    </div>
  );
}

function StatBox({ label, value, color }: { label: string; value: number | string; color?: string }) {
  return (
    <div className="rounded-lg border bg-card p-3 text-center">
      <p className={`text-2xl font-bold ${color ?? ""}`}>{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
