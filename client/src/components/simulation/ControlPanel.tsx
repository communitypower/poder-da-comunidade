import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useInitializeEcosystem, useRunRound, useRunAll, useGetSimulationStatus } from "@/hooks/useSimulation";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

export default function ControlPanel() {
  console.log("🎮 ControlPanel renderizado", new Date().toISOString());

  const [isInitializing, setIsInitializing] = useState(false);
  const [isRunningRound, setIsRunningRound] = useState(false);
  const [isRunningAll, setIsRunningAll] = useState(false);

  const queryClient = useQueryClient();
  const initializeMutation = useInitializeEcosystem();
  const runRoundMutation = useRunRound();
  const runAllMutation = useRunAll();
  const { data: status, isLoading: statusLoading } = useGetSimulationStatus();

  // Debug: log state changes
  useEffect(() => {
    console.log("🔄 ControlPanel state changed:", { isInitializing, isRunningRound, isRunningAll });
  }, [isInitializing, isRunningRound, isRunningAll]);

  console.log("📊 Status da simulação:", status, "Loading:", statusLoading);
  console.log("🔄 Estado dos botões:", { isInitializing, isRunningRound, isRunningAll });
  console.log("⚡ Estado das mutações:", {
    initialize: initializeMutation.status,
    runRound: runRoundMutation.status,
    runAll: runAllMutation.status
  });

  const handleInitialize = async () => {
    console.log("🚀 Iniciando handleInitialize...");
    console.log("📡 Estado antes da chamada:", { isInitializing });

    if (isInitializing) {
      console.log("⚠️ Já está inicializando, ignorando clique");
      return;
    }

    setIsInitializing(true);
    console.log("✅ Estado alterado para inicializando");

    try {
      console.log("📡 Fazendo chamada para initializeEcosystem...");
      const result = await initializeMutation.mutateAsync();
      console.log("✅ Resultado recebido:", result);

      if (result.success) {
        toast.success(result.message);
        console.log("Ecossistema inicializado:", result.data);

        // Invalidate queries to refresh all components
        console.log("🔄 Invalidando queries específicas...");
        await Promise.all([
          queryClient.invalidateQueries({ queryKey: ["analytics", "getKPIs"] }),
          queryClient.invalidateQueries({ queryKey: ["simulate", "getStatus"] }),
          queryClient.invalidateQueries({ queryKey: ["events", "getEvents"] }),
          queryClient.invalidateQueries({ queryKey: ["agents", "getAllAgents"] }),
          queryClient.invalidateQueries({ queryKey: ["governance", "getProjects"] }),
        ]);
        console.log("✅ Queries específicas invalidadas");
      } else {
        throw new Error("Resposta sem sucesso");
      }
    } catch (error) {
      console.error("❌ Erro na inicialização:", error);
      toast.error("Erro ao inicializar ecossistema");
      console.error("Erro detalhado:", error);
    } finally {
      console.log("🏁 Finalizando handleInitialize");
      setIsInitializing(false);
    }
  };

  const handleRunRound = async () => {
    setIsRunningRound(true);
    try {
      const result = await runRoundMutation.mutateAsync({ roundNumber: (status?.currentRound || 0) + 1 });
      toast.success(result.message);
      console.log("Rodada executada:", result.data);

      // Invalidate queries to refresh all components
      await queryClient.invalidateQueries();
    } catch (error) {
      toast.error("Erro ao executar rodada");
      console.error("Erro:", error);
    } finally {
      setIsRunningRound(false);
    }
  };

  const handleRunAll = async () => {
    setIsRunningAll(true);
    try {
      const result = await runAllMutation.mutateAsync();
      toast.success(result.message);
      console.log("Simulação completa iniciada:", result.data);

      // Invalidate queries to refresh all components
      await queryClient.invalidateQueries();
    } catch (error) {
      toast.error("Erro ao iniciar simulação completa");
      console.error("Erro:", error);
    } finally {
      setIsRunningAll(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>🎮 Painel de Controle</CardTitle>
        <CardDescription>
          Controle a simulação tokenômica Pavão
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button
            className="h-16"
            onClick={() => {
              console.log("🖱️ Botão Inicializar clicado!");
              handleInitialize();
            }}
            disabled={isInitializing}
          >
            {isInitializing ? "🚀 Inicializando..." : "🚀 Inicializar Ecossistema"}
          </Button>

          <Button
            className="h-16"
            onClick={handleRunRound}
            disabled={isRunningRound || !status || status.currentRound >= 260}
          >
            {isRunningRound ? "▶️ Executando..." : "▶️ Rodar Rodada"}
          </Button>

          <Button
            className="h-16"
            onClick={handleRunAll}
            disabled={isRunningAll || !status || status.currentRound >= 260}
          >
            {isRunningAll ? "⏭️ Executando..." : "⏭️ Rodar Tudo (260 rodadas)"}
          </Button>
        </div>

        <div className="text-sm text-muted-foreground space-y-1">
          <div>Status: {status?.status || "Carregando..."}</div>
          <div>Rodada atual: {status?.currentRound || 0} / 260</div>
          <div>Progresso: {status?.progress || 0}%</div>
          {status?.lastExecutedAt && (
            <div>Última execução: {new Date(status.lastExecutedAt).toLocaleString()}</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}