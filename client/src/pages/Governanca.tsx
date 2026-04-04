import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, Clock, XCircle, AlertCircle } from "lucide-react";
import { Link } from "wouter";

export default function Governanca() {
  const proposals = [
    {
      id: 1,
      title: "Instalação de Wi-Fi Gratuito na Praça Central",
      comite: "Comitê Popular",
      status: "active",
      votesFor: 12500,
      votesAgainst: 3400,
      timeLeft: "2 dias",
      description: "Proposta para instalação de 3 pontos de acesso Wi-Fi de alta velocidade na praça central para uso livre da comunidade.",
      coords: { lat: -22.9815, lng: -43.1945 } // Perto do Comitê Popular
    },
    {
      id: 2,
      title: "Reforma da Quadra Esportiva",
      comite: "Comitê de Investimentos",
      status: "passed",
      votesFor: 45000,
      votesAgainst: 1200,
      timeLeft: "Encerrado",
      description: "Captação de recursos para reforma completa do piso e iluminação da quadra poliesportiva.",
      coords: { lat: -22.9825, lng: -43.1960 } // Área mais abaixo
    },
    {
      id: 3,
      title: "Novo Horário para Feira Noturna",
      comite: "Comitê do Comércio",
      status: "rejected",
      votesFor: 5000,
      votesAgainst: 8900,
      timeLeft: "Encerrado",
      description: "Alteração do horário de início da feira noturna das 18h para as 17h.",
      coords: { lat: -22.9820, lng: -43.1950 } // Polo Comercial
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-500 hover:bg-green-600"><Clock className="w-3 h-3 mr-1" /> Ativo</Badge>;
      case "passed":
        return <Badge className="bg-blue-500 hover:bg-blue-600"><CheckCircle2 className="w-3 h-3 mr-1" /> Aprovado</Badge>;
      case "rejected":
        return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" /> Rejeitado</Badge>;
      default:
        return <Badge variant="secondary">Rascunho</Badge>;
    }
  };

  return (
    <div className="container py-12 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold mb-2">Governança</h1>
          <p className="text-muted-foreground">Participe das decisões e vote nas propostas ativas.</p>
        </div>
        <Button size="lg" className="rounded-full font-display">
          + Nova Proposta
        </Button>
      </div>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
          <TabsTrigger value="active">Ativas</TabsTrigger>
          <TabsTrigger value="passed">Aprovadas</TabsTrigger>
          <TabsTrigger value="rejected">Rejeitadas</TabsTrigger>
        </TabsList>

        <div className="mt-8 grid gap-6">
          {proposals.map((prop) => (
            <Link key={prop.id} href={`/proposta/${prop.id}`}>
              <Card className="group hover:border-primary/50 transition-all cursor-pointer hover:shadow-md">
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getStatusBadge(prop.status)}
                      <Badge variant="outline" className="text-xs">{prop.comite}</Badge>
                    </div>
                    <CardTitle className="text-xl font-display group-hover:text-primary transition-colors">
                      {prop.title}
                    </CardTitle>
                  </div>
                  <div className="text-sm font-medium text-muted-foreground bg-muted px-3 py-1 rounded-full">
                    #{prop.id.toString().padStart(3, '0')}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {prop.description}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-green-500 font-medium">A favor: {prop.votesFor.toLocaleString()}</span>
                      <span className="text-red-500 font-medium">Contra: {prop.votesAgainst.toLocaleString()}</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden flex">
                      <div 
                        className="h-full bg-green-500 transition-all duration-500" 
                        style={{ width: `${(prop.votesFor / (prop.votesFor + prop.votesAgainst)) * 100}%` }}
                      />
                      <div 
                        className="h-full bg-red-500 transition-all duration-500" 
                        style={{ width: `${(prop.votesAgainst / (prop.votesFor + prop.votesAgainst)) * 100}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between items-center border-t bg-muted/20 pt-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    {prop.status === 'active' ? `Encerra em ${prop.timeLeft}` : `Encerrado`}
                  </div>
                  {prop.status === 'active' ? (
                    <Button variant="secondary" size="sm" className="rounded-full">
                      Votar Agora
                    </Button>
                  ) : (
                    <Button variant="ghost" size="sm" className="rounded-full">
                      Ver Detalhes
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      </Tabs>
    </div>
  );
}
