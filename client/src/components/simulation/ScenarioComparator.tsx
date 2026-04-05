import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ScenarioComparator() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>⚖️ Comparador de Cenários</CardTitle>
        <CardDescription>
          Compare snapshots de diferentes rodadas
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8 text-muted-foreground">
          Execute a simulação para capturar cenários
        </div>
      </CardContent>
    </Card>
  );
}