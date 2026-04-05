import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function FiveYearReport() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>📈 Relatório de 5 Anos</CardTitle>
        <CardDescription>
          Análise completa da simulação tokenômica
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8 text-muted-foreground">
          Execute a simulação completa para gerar o relatório
        </div>
      </CardContent>
    </Card>
  );
}