import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetKPIs } from "@/hooks/useSimulation";

export default function KpiDashboard() {
  const { data: kpis, isLoading } = useGetKPIs();

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>📊 Dashboard de KPIs</CardTitle>
          <CardDescription>Carregando métricas...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            Carregando dados da simulação...
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!kpis) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>📊 Dashboard de KPIs</CardTitle>
          <CardDescription>Métricas em tempo real da simulação</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            Inicialize o ecossistema para ver os KPIs
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>📊 Dashboard de KPIs</CardTitle>
          <CardDescription>
            Métricas em tempo real da simulação - Rodada {kpis.currentRound}/{kpis.totalRounds}
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">População</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpis.population.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Agentes ativos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Tokens Totais</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpis.totalTokens.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">PAV + VOZ</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Tesouro</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpis.treasury.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">PAV</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Projetos Ativos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpis.activeProjects}</div>
            <p className="text-xs text-muted-foreground">Em andamento</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Participação</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(kpis.participationRate * 100).toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Taxa de engajamento</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Equidade</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{((1 - kpis.giniCoefficient) * 100).toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">1 - Coeficiente de Gini</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Satisfação</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(kpis.averageSatisfaction * 100).toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Média dos agentes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Capitalização</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpis.marketCap.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Valor de mercado</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>📈 Status da Simulação</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 flex-wrap">
            <Badge variant={kpis.currentRound > 0 ? "default" : "secondary"}>
              {kpis.currentRound > 0 ? "Inicializada" : "Não inicializada"}
            </Badge>
            <Badge variant="outline">
              Rodada {kpis.currentRound} de {kpis.totalRounds}
            </Badge>
            <Badge variant="outline">
              Progresso: {((kpis.currentRound / kpis.totalRounds) * 100).toFixed(1)}%
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}