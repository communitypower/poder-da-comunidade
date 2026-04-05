import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function BehaviorHeatmap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>🔥 Heatmap de Comportamento</CardTitle>
        <CardDescription>
          Padrões temporais de atividade dos agentes
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8 text-muted-foreground">
          Execute a simulação para gerar o heatmap
        </div>
      </CardContent>
    </Card>
  );
}