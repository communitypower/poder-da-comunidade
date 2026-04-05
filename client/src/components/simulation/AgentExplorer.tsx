import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useGetAllAgents, useGetAgentStats } from "@/hooks/useSimulation";

export default function AgentExplorer() {
  const { data: agents, isLoading: agentsLoading } = useGetAllAgents(20, 0); // Show first 20 agents
  const { data: stats } = useGetAgentStats();

  if (agentsLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>👥 Explorador de Agentes</CardTitle>
          <CardDescription>Carregando dados dos agentes...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            Carregando agentes...
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>👥 Explorador de Agentes</CardTitle>
          <CardDescription>
            Analise o comportamento dos {stats?.totalAgents || 1248} agentes autônomos
          </CardDescription>
        </CardHeader>
      </Card>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total de Agentes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalAgents}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Riqueza Média</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.averageWealth.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Reputação Média</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.averageReputation.toFixed(1)}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Agentes Ativos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeAgents}</div>
            </CardContent>
          </Card>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Agentes Recentes</CardTitle>
          <CardDescription>Primeiros 20 agentes do ecossistema</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Riqueza</TableHead>
                <TableHead>Reputação</TableHead>
                <TableHead>Estratégia</TableHead>
                <TableHead>Atividade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {agents?.map((agent) => (
                <TableRow key={agent.id}>
                  <TableCell className="font-mono text-sm">{agent.id}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{agent.type}</Badge>
                  </TableCell>
                  <TableCell>{agent.wealth.toFixed(2)}</TableCell>
                  <TableCell>{agent.reputation.toFixed(1)}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{agent.strategy}</Badge>
                  </TableCell>
                  <TableCell>{(agent.activity * 100).toFixed(1)}%</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}