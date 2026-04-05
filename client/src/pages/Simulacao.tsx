/**
 * PAVÃO — Página principal da Simulação (Sprint 7 - Final Completo)
 * 10 tabs: Controle, Dashboard, Agentes, Rede, Heatmap, Insights, Cenários, Exportar, Eventos, Relatório
 */

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SimulationControlPanel from "@/components/simulation/ControlPanel";
import KpiDashboard from "@/components/simulation/KpiDashboard";
import FiveYearReport from "@/components/simulation/FiveYearReport";
import EventLog from "@/components/simulation/EventLog";
import AgentExplorer from "@/components/simulation/AgentExplorer";
import VotingNetwork from "@/components/simulation/VotingNetwork";
import BehaviorHeatmap from "@/components/simulation/BehaviorHeatmap";
import ExportPanel from "@/components/simulation/ExportPanel";
import ScenarioComparator from "@/components/simulation/ScenarioComparator";
import InsightsDashboard from "@/components/simulation/InsightsDashboard";
import { useSimulationStatus } from "@/hooks/useSimulation";
import {
  BarChart3,
  PlayCircle,
  FileText,
  Activity,
  Users,
  Network,
  Grid3x3,
  Download,
  GitCompare,
  Brain,
} from "lucide-react";

export default function Simulacao() {
  const { data: status } = useSimulationStatus();
  const hasData = status?.currentRound && status.currentRound > 0;
  const isCompleted = status?.status === "completed";

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          🦚 Simulação Tokenômica — 5 Anos
        </h1>
        <p className="text-muted-foreground mt-1">
          Sistema multiagente com dinâmica econômica emergente •{" "}
          {status?.currentRound ?? 0} / 260 rodadas
          {isCompleted && " • ✅ Simulação Completa"}
        </p>
      </div>

      <Tabs defaultValue="control" className="space-y-6">
        <div className="overflow-x-auto -mx-4 px-4">
          <TabsList className="inline-flex w-auto min-w-full sm:min-w-0 gap-0.5">
            <TabsTrigger value="control" className="gap-1.5 px-2.5">
              <PlayCircle className="h-4 w-4" />
              <span className="hidden lg:inline">Controle</span>
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="gap-1.5 px-2.5" disabled={!hasData}>
              <BarChart3 className="h-4 w-4" />
              <span className="hidden lg:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="agents" className="gap-1.5 px-2.5" disabled={!hasData}>
              <Users className="h-4 w-4" />
              <span className="hidden lg:inline">Agentes</span>
            </TabsTrigger>
            <TabsTrigger value="network" className="gap-1.5 px-2.5" disabled={!hasData}>
              <Network className="h-4 w-4" />
              <span className="hidden lg:inline">Rede</span>
            </TabsTrigger>
            <TabsTrigger value="heatmap" className="gap-1.5 px-2.5" disabled={!hasData}>
              <Grid3x3 className="h-4 w-4" />
              <span className="hidden lg:inline">Heatmap</span>
            </TabsTrigger>
            <TabsTrigger value="insights" className="gap-1.5 px-2.5" disabled={!hasData}>
              <Brain className="h-4 w-4" />
              <span className="hidden lg:inline">Insights</span>
            </TabsTrigger>
            <TabsTrigger value="scenarios" className="gap-1.5 px-2.5" disabled={!hasData}>
              <GitCompare className="h-4 w-4" />
              <span className="hidden lg:inline">Cenários</span>
            </TabsTrigger>
            <TabsTrigger value="export" className="gap-1.5 px-2.5" disabled={!hasData}>
              <Download className="h-4 w-4" />
              <span className="hidden lg:inline">Exportar</span>
            </TabsTrigger>
            <TabsTrigger value="events" className="gap-1.5 px-2.5" disabled={!hasData}>
              <Activity className="h-4 w-4" />
              <span className="hidden lg:inline">Eventos</span>
            </TabsTrigger>
            <TabsTrigger value="report" className="gap-1.5 px-2.5" disabled={!isCompleted}>
              <FileText className="h-4 w-4" />
              <span className="hidden lg:inline">Relatório</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="control"><SimulationControlPanel /></TabsContent>
        <TabsContent value="dashboard"><KpiDashboard /></TabsContent>
        <TabsContent value="agents"><AgentExplorer /></TabsContent>
        <TabsContent value="network"><VotingNetwork /></TabsContent>
        <TabsContent value="heatmap"><BehaviorHeatmap /></TabsContent>
        <TabsContent value="insights"><InsightsDashboard /></TabsContent>
        <TabsContent value="scenarios"><ScenarioComparator /></TabsContent>
        <TabsContent value="export"><ExportPanel /></TabsContent>
        <TabsContent value="events"><EventLog /></TabsContent>
        <TabsContent value="report"><FiveYearReport /></TabsContent>
      </Tabs>
    </div>
  );
}
