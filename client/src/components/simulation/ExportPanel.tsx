import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ExportPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>📤 Painel de Exportação</CardTitle>
        <CardDescription>
          Baixe dados CSV, JSON e relatórios PDF
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8 text-muted-foreground">
          Execute a simulação para habilitar exportações
        </div>
      </CardContent>
    </Card>
  );
}