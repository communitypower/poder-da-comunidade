import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Circle, Clock } from "lucide-react";

export default function Roadmap() {
  const steps = [
    {
      phase: "Fase 1",
      title: "Fundação e Airdrop",
      status: "current",
      date: "Q1 2026",
      items: [
        { text: "Desenvolvimento dos Smart Contracts", done: true },
        { text: "Auditoria de Segurança", done: true },
        { text: "Lançamento do Site Oficial", done: true },
        { text: "Cadastro de Moradores", done: true },
        { text: "Airdrop Inicial (112.000 PAV)", done: false },
      ]
    },
    {
      phase: "Fase 2",
      title: "Governança Ativa",
      status: "upcoming",
      date: "Q2 2026",
      items: [
        { text: "Primeira Votação Comunitária", done: false },
        { text: "Formação dos Comitês", done: false },
        { text: "Implementação do Fundo de Reserva", done: false },
        { text: "Parcerias com Comércio Local", done: false },
      ]
    },
    {
      phase: "Fase 3",
      title: "Expansão e Investimento",
      status: "upcoming",
      date: "Q3 2026",
      items: [
        { text: "Abertura para Investidores Externos (ICO)", done: false },
        { text: "Listagem em DEX (Exchange Descentralizada)", done: false },
        { text: "Financiamento de Grandes Obras", done: false },
        { text: "Expansão para outras comunidades", done: false },
      ]
    }
  ];

  return (
    <div className="container py-12 max-w-4xl">
      <div className="text-center space-y-4 mb-16">
        <h1 className="font-display text-5xl font-bold">Roadmap</h1>
        <p className="text-xl text-muted-foreground">
          Nossa jornada para transformar o Pavão-Pavãozinho. Acompanhe cada passo da nossa evolução.
        </p>
      </div>

      <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
        {steps.map((step, i) => (
          <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            
            {/* Icon */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              {step.status === 'done' ? (
                <CheckCircle2 className="w-6 h-6 text-green-500" />
              ) : step.status === 'current' ? (
                <Clock className="w-6 h-6 text-primary animate-pulse" />
              ) : (
                <Circle className="w-6 h-6 text-muted-foreground" />
              )}
            </div>

            {/* Content Card */}
            <Card className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 ${step.status === 'current' ? 'border-primary ring-1 ring-primary/20' : ''}`}>
              <div className="flex justify-between items-center mb-4">
                <span className={`font-display font-bold text-lg ${step.status === 'current' ? 'text-primary' : 'text-muted-foreground'}`}>
                  {step.phase}
                </span>
                <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                  {step.date}
                </span>
              </div>
              <h3 className="font-bold text-xl mb-4">{step.title}</h3>
              <ul className="space-y-3">
                {step.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-muted-foreground">
                    {item.done ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-muted-foreground/30 mt-0.5 shrink-0" />
                    )}
                    <span className={item.done ? "text-foreground line-through opacity-70" : ""}>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
