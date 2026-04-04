import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Shield, TrendingUp, Scale, Store, ArrowRight } from "lucide-react";

export default function Comites() {
  const comites = [
    {
      id: "popular",
      title: "Comitê Popular",
      icon: Users,
      color: "text-green-500",
      bg: "bg-green-500/10",
      border: "border-green-500/20",
      description: "O coração da comunidade. Focado em questões sociais, moradia, saúde e bem-estar dos residentes.",
      responsibilities: [
        "Propor melhorias em áreas comuns",
        "Organizar eventos culturais",
        "Gerenciar programas de auxílio"
      ]
    },
    {
      id: "comercio",
      title: "Comitê do Comércio",
      icon: Store,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
      border: "border-orange-500/20",
      description: "Impulsionando a economia local. Apoio aos comerciantes, feirantes e novos empreendedores.",
      responsibilities: [
        "Organizar feiras e eventos comerciais",
        "Criar parcerias com fornecedores",
        "Digitalizar o comércio local"
      ]
    },
    {
      id: "seguranca",
      title: "Comitê de Segurança",
      icon: Shield,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
      description: "Zelando pela paz. Iniciativas para garantir a segurança e a tranquilidade de todos.",
      responsibilities: [
        "Monitoramento comunitário",
        "Iluminação pública",
        "Mediação de conflitos"
      ]
    },
    {
      id: "investimentos",
      title: "Comitê de Investimentos",
      icon: TrendingUp,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
      border: "border-yellow-500/20",
      description: "Olhando para o futuro. Análise de grandes projetos e captação de recursos externos.",
      responsibilities: [
        "Avaliar viabilidade de projetos",
        "Gerenciar fundo de reserva",
        "Atrair parceiros externos"
      ]
    },
    {
      id: "regulatorio",
      title: "Comitê Regulatório",
      icon: Scale,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
      description: "A base da justiça. Garante que todas as ações sigam as regras da governança.",
      responsibilities: [
        "Auditar votações",
        "Revisar propostas",
        "Atualizar regras do ecossistema"
      ]
    }
  ];

  return (
    <div className="container py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="font-display text-5xl font-bold">Nossos Comitês</h1>
        <p className="text-xl text-muted-foreground">
          A governança descentralizada é organizada em cinco pilares especializados, garantindo que cada aspecto da comunidade receba a atenção necessária.
        </p>
      </div>

      <div className="grid gap-8">
        {comites.map((comite) => (
          <Card key={comite.id} className={`overflow-hidden transition-all hover:shadow-lg ${comite.border} border`}>
            <div className="grid md:grid-cols-[300px_1fr] gap-6">
              <div className={`${comite.bg} p-8 flex flex-col items-center justify-center text-center space-y-4`}>
                <div className={`p-4 rounded-2xl bg-background shadow-sm ${comite.color}`}>
                  <comite.icon className="w-12 h-12" />
                </div>
                <h3 className="font-display text-2xl font-bold">{comite.title}</h3>
              </div>
              <div className="p-8 flex flex-col justify-center space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {comite.description}
                </p>
                <div>
                  <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground">Responsabilidades</h4>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {comite.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm font-medium">
                        <div className={`w-1.5 h-1.5 rounded-full ${comite.color.replace('text-', 'bg-')}`} />
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4">
                  <Button variant="outline" className="rounded-full group">
                    Ver Propostas deste Comitê
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
