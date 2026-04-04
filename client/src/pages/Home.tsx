import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Users, Shield, TrendingUp, Scale, Store, Vote, Coins, Lock } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663187585221/iAsEu56uq4CXZhnXbQRQQ2/hero-bg-ipanema-XCcoev5bU6jCwoXhg2hNSd.webp" 
            alt="Favela Pavão-Pavãozinho Futurista com vista para Ipanema" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
        </div>

        <div className="container relative z-10 flex flex-col items-center text-center gap-8 animate-in fade-in zoom-in duration-1000">
          <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
            Governança Descentralizada Ativa
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground drop-shadow-sm max-w-4xl">
            O Futuro do <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent animate-gradient-x">
              Pavão-Pavãozinho
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-light leading-relaxed">
            Empoderando a comunidade através da tecnologia blockchain. 
            Vote com <strong className="text-secondary">VOZ</strong> e invista com <strong className="text-primary">PAV</strong>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Link href="/governanca">
              <Button size="lg" className="rounded-full text-lg px-8 h-14 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:scale-105">
                Participar da Votação <Vote className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/token">
              <Button variant="outline" size="lg" className="rounded-full text-lg px-8 h-14 backdrop-blur-sm bg-background/30 border-primary/20 hover:bg-background/50 transition-all">
                Conhecer os Tokens
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Manifesto Highlight Section */}
      <section className="container">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-card to-card/50 border border-primary/20 shadow-2xl">
          <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                Novo
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                O Pacto pela Realidade
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Conheça o nosso Manifesto Realpolitik. Uma abordagem pragmática para a integração econômica, o mercado verde e a transição pacífica do território.
              </p>
              <Link href="/manifesto">
                <Button size="lg" className="rounded-full group">
                  Ler o Manifesto Completo
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                <div className="bg-background/50 backdrop-blur-sm p-4 rounded-2xl border border-border text-center">
                  <Scale className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <div className="font-bold text-sm">Realpolitik</div>
                </div>
                <div className="bg-background/50 backdrop-blur-sm p-4 rounded-2xl border border-border text-center">
                  <Store className="w-8 h-8 mx-auto mb-2 text-green-500" />
                  <div className="font-bold text-sm">Mercado Verde</div>
                </div>
                <div className="bg-background/50 backdrop-blur-sm p-4 rounded-2xl border border-border text-center col-span-2">
                  <Users className="w-8 h-8 mx-auto mb-2 text-secondary" />
                  <div className="font-bold text-sm">Integração Econômica</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Tokens PAV em Circulação", value: "112.000", sub: "Fase 1 (Airdrop)" },
            { label: "Membros Ativos", value: "5.000+", sub: "Moradores Verificados (VOZ)" },
            { label: "Propostas Aprovadas", value: "12", sub: "Impacto direto na comunidade" },
          ].map((stat, i) => (
            <Card key={i} className="border-primary/10 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="text-4xl font-display font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-lg font-medium text-foreground">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.sub}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="container py-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Tecnologia a favor da <span className="text-secondary">Comunidade</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              O projeto Cripto-Comunitário Pavão-Pavãozinho utiliza a blockchain Ethereum (Layer 2) para criar um sistema de governança transparente e imutável.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Implementamos um sistema de <strong>Token Duplo</strong> para separar o poder financeiro do poder político, garantindo que as decisões sejam tomadas pelos moradores, não por especuladores.
            </p>
            <ul className="space-y-4 mt-4">
              {[
                "Transparência total nas decisões",
                "Fundo comunitário auditável",
                "Inclusão digital e financeira",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                  <div className="h-2 w-2 rounded-full bg-secondary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-2xl opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-500" />
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663187585221/iAsEu56uq4CXZhnXbQRQQ2/governance-meeting_1145a3c9.jpg" 
              alt="Reunião de Governança" 
              className="relative rounded-2xl shadow-2xl border border-white/10 w-full object-cover aspect-video transform transition-transform duration-500 group-hover:scale-[1.01]"
            />
          </div>
        </div>
      </section>

      {/* Committees Section */}
      <section className="container py-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Comitês de Governança</h2>
          <p className="text-lg text-muted-foreground">
            A gestão é dividida em cinco pilares fundamentais, cada um focado em uma área vital para o desenvolvimento do Pavão-Pavãozinho.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { 
              title: "Comitê Popular", 
              icon: Users, 
              desc: "Focado no bem-estar social, moradia e qualidade de vida dos residentes.",
              color: "text-green-500"
            },
            { 
              title: "Comitê do Comércio", 
              icon: Store, 
              desc: "Impulsiona a economia local, apoiando comerciantes e novos negócios.",
              color: "text-orange-500"
            },
            { 
              title: "Comitê de Segurança", 
              icon: Shield, 
              desc: "Propõe e gerencia iniciativas para a segurança e paz na comunidade.",
              color: "text-blue-500"
            },
            { 
              title: "Comitê de Investimentos", 
              icon: TrendingUp, 
              desc: "Analisa projetos de grande porte e captação de recursos externos.",
              color: "text-yellow-500"
            },
            { 
              title: "Comitê Regulatório", 
              icon: Scale, 
              desc: "Garante a conformidade das propostas com as regras do ecossistema.",
              color: "text-purple-500"
            },
          ].map((comite, i) => (
            <Card key={i} className="group hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 bg-card/40 backdrop-blur-sm">
              <CardHeader>
                <div className={`h-12 w-12 rounded-xl bg-background flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300 ${comite.color}`}>
                  <comite.icon className="h-6 w-6" />
                </div>
                <CardTitle className="font-display text-xl">{comite.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{comite.desc}</p>
              </CardContent>
            </Card>
          ))}
          
          {/* Call to Action Card */}
          <Card className="bg-gradient-to-br from-primary/20 to-secondary/20 border-none flex flex-col justify-center items-center text-center p-6">
            <h3 className="font-display text-xl font-bold mb-2">Faça Parte</h3>
            <p className="text-sm text-muted-foreground mb-4">Junte-se a um comitê e ajude a moldar o futuro.</p>
            <Button variant="secondary" className="rounded-full w-full">Saiba Mais</Button>
          </Card>
        </div>
      </section>

      {/* Tokenomics Teaser (Dual Token) */}
      <section className="container py-12">
        <div className="relative rounded-3xl overflow-hidden bg-card border border-border/50">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10" />
          <div className="grid md:grid-cols-2 gap-8 items-center relative z-20 p-8 md:p-16">
            <div className="space-y-6">
              <h2 className="font-display text-3xl md:text-4xl font-bold">Economia Dual Token</h2>
              <p className="text-lg text-muted-foreground">
                Um sistema robusto que protege a soberania da comunidade enquanto atrai investimentos.
              </p>
              
              <div className="grid gap-4">
                <div className="flex items-start gap-4 p-4 rounded-lg bg-primary/5 border border-primary/10">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <Coins className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Token PAV (Utility)</h4>
                    <p className="text-sm text-muted-foreground">Negociável, usado para pagamentos e investimentos. Valorização atrelada ao crescimento.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 rounded-lg bg-secondary/5 border border-secondary/10">
                  <div className="p-2 bg-secondary/10 rounded-full">
                    <Lock className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Token VOZ (Governança)</h4>
                    <p className="text-sm text-muted-foreground">Intransferível (Soulbound). Garante direito a voto exclusivo para moradores verificados.</p>
                  </div>
                </div>
              </div>

              <Link href="/token">
                <Button className="rounded-full group mt-4">
                  Ver Detalhes da Distribuição 
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
            <div className="flex justify-center">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663187585221/iAsEu56uq4CXZhnXbQRQQ2/token-pavao_7a0c17ca.png" 
                alt="Token PAV" 
                className="w-64 h-64 object-contain animate-float drop-shadow-[0_0_30px_rgba(0,229,255,0.3)]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
