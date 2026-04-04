import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Coins, ShieldCheck, TrendingUp, Users, Lock, BarChart3 } from "lucide-react";

export default function Token() {
  return (
    <div className="container py-12 space-y-16">
      {/* Hero Section */}
      <div className="text-center space-y-6 max-w-3xl mx-auto">
        <Badge variant="outline" className="px-4 py-1 border-primary/50 text-primary bg-primary/5 text-sm uppercase tracking-wider">
          Economia Dual Token
        </Badge>
        <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight">
          Dois Tokens, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            Um Propósito
          </span>
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Separamos o valor financeiro do poder político para garantir uma economia próspera sem comprometer a soberania da comunidade.
        </p>
      </div>

      {/* Dual Token Structure */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Token PAV */}
        <Card className="relative overflow-hidden border-primary/20 bg-gradient-to-br from-background to-primary/5">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Coins className="w-32 h-32" />
          </div>
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">P</div>
              <Badge className="bg-primary">Utility Token</Badge>
            </div>
            <CardTitle className="text-3xl font-display">Token PAV</CardTitle>
            <CardDescription className="text-lg">O motor econômico da comunidade</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
                <span><strong>Negociável:</strong> Pode ser comprado e vendido em exchanges (DEX/CEX).</span>
              </li>
              <li className="flex items-start gap-3">
                <Coins className="w-5 h-5 text-primary mt-0.5" />
                <span><strong>Meio de Pagamento:</strong> Usado no comércio local com descontos exclusivos.</span>
              </li>
              <li className="flex items-start gap-3">
                <BarChart3 className="w-5 h-5 text-primary mt-0.5" />
                <span><strong>Investimento:</strong> Valorização atrelada ao crescimento do PIB da comunidade.</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Token VOZ */}
        <Card className="relative overflow-hidden border-secondary/20 bg-gradient-to-br from-background to-secondary/5">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <ShieldCheck className="w-32 h-32" />
          </div>
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white font-bold">V</div>
              <Badge variant="secondary">Soulbound Token (SBT)</Badge>
            </div>
            <CardTitle className="text-3xl font-display">Token VOZ</CardTitle>
            <CardDescription className="text-lg">A garantia da sua cidadania digital</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-secondary mt-0.5" />
                <span><strong>Intransferível:</strong> Não pode ser vendido ou enviado para outra carteira.</span>
              </li>
              <li className="flex items-start gap-3">
                <Users className="w-5 h-5 text-secondary mt-0.5" />
                <span><strong>Poder de Voto:</strong> Garante direito a voto nas propostas e eleições de comitês.</span>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-secondary mt-0.5" />
                <span><strong>Identidade:</strong> Prova que você é um morador verificado e ativo.</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Mercado Verde & DAO */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold mb-4">Mercado Verde & Cooperativa DAO</h2>
          <p className="text-muted-foreground">
            Como o Token PAV viabiliza a inclusão econômica no mercado legal de cannabis através de engenharia societária.
          </p>
        </div>
        
        <Card className="border-green-500/30 bg-gradient-to-br from-background to-green-500/5">
          <CardHeader>
            <CardTitle className="text-2xl text-green-500">A Anistia Produtiva</CardTitle>
            <CardDescription>Transformando conhecimento prático em desenvolvimento legal.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-bold text-lg">O Desafio da Visibilidade</h4>
                <p className="text-muted-foreground">
                  A legalização da cannabis exige "compliance" e antecedentes limpos, o que excluiria os atuais operadores locais do mercado, entregando o lucro a grandes corporações externas.
                </p>
                <p className="text-muted-foreground">
                  Nossa solução é a <strong>Cooperativa Tokenizada (DAO)</strong>. A gestão técnica (CNPJ) é feita por profissionais "ficha limpa", enquanto a propriedade do capital é distribuída anonimamente via Tokens PAV.
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="font-bold text-lg">Como Funciona</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 font-bold text-xs mt-0.5">1</div>
                    <span className="text-sm"><strong>Aporte:</strong> Operadores locais aportam infraestrutura e capital na DAO em troca de Tokens PAV.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 font-bold text-xs mt-0.5">2</div>
                    <span className="text-sm"><strong>Operação Legal:</strong> A Cooperativa obtém licenças e opera legalmente no mercado de cannabis medicinal.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 font-bold text-xs mt-0.5">3</div>
                    <span className="text-sm"><strong>Dividendos:</strong> Os lucros da operação são distribuídos aos detentores de PAV via contratos inteligentes, garantindo anonimato e segurança.</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tokenomics 2.0: Emissão e Distribuição */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold mb-4">Tokenomics 2.0: A Economia Regenerativa</h2>
          <p className="text-muted-foreground">
            Estrutura otimizada de emissão, distribuição e incentivos para garantir a sustentabilidade econômica a longo prazo.
          </p>
        </div>

        <Tabs defaultValue="supply" className="w-full max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="supply">Distribuição (Supply)</TabsTrigger>
            <TabsTrigger value="ico">Fase ICO</TabsTrigger>
            <TabsTrigger value="mining">Mineração Social</TabsTrigger>
            <TabsTrigger value="growth">Ciclo de Valorização</TabsTrigger>
          </TabsList>
          
          <TabsContent value="supply" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Distribuição do Token PAV</CardTitle>
                <CardDescription>Fornecimento Máximo Fixo: 100.000.000 PAV</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-bold">Alocação Inicial (Genesis Block)</h4>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex justify-between items-center border-b border-border/50 pb-2">
                        <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary"></div> Tesouro da Comunidade</span>
                        <span className="font-bold text-foreground">30% (30M)</span>
                      </li>
                      <li className="flex justify-between items-center border-b border-border/50 pb-2">
                        <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div> Mineração Social (10 anos)</span>
                        <span className="font-bold text-foreground">20% (20M)</span>
                      </li>
                      <li className="flex justify-between items-center border-b border-border/50 pb-2">
                        <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500"></div> Liquidez (DEX) & Estabilização</span>
                        <span className="font-bold text-foreground">20% (20M)</span>
                      </li>
                      <li className="flex justify-between items-center border-b border-border/50 pb-2">
                        <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-purple-500"></div> ICO / Venda Pública</span>
                        <span className="font-bold text-foreground">15% (15M)</span>
                      </li>
                      <li className="flex justify-between items-center border-b border-border/50 pb-2">
                        <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-500"></div> Equipe (Vesting 3 anos)</span>
                        <span className="font-bold text-foreground">15% (15M)</span>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-bold mb-2 text-primary">Fundo de Estabilização</h4>
                      <p className="text-sm leading-relaxed">
                        Protege os comerciantes locais da volatilidade. Parte do capital do ICO e lucros do Mercado Verde formam um lastro em BRL/USD, garantindo a troca de PAV por moeda fiduciária a uma taxa estável para fornecedores externos.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="ico" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Initial Coin Offering (ICO)</CardTitle>
                <CardDescription>A oportunidade inicial para investidores e apoiadores.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-bold mb-1">Preço Pré-Venda</h4>
                      <p className="text-2xl font-mono text-primary">1 PAV = $0.10 USD</p>
                    </div>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-bold mb-1">Soft Cap</h4>
                      <p className="text-xl font-mono">$500,000 USD</p>
                      <p className="text-xs text-muted-foreground">Mínimo para viabilizar obras iniciais</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-bold">Alocação de Recursos</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex justify-between border-b border-border/50 pb-1">
                        <span>Fundo de Obras Comunitárias</span>
                        <span className="font-bold text-foreground">60%</span>
                      </li>
                      <li className="flex justify-between border-b border-border/50 pb-1">
                        <span>Liquidez (DEX)</span>
                        <span className="font-bold text-foreground">20%</span>
                      </li>
                      <li className="flex justify-between border-b border-border/50 pb-1">
                        <span>Marketing & Parcerias</span>
                        <span className="font-bold text-foreground">10%</span>
                      </li>
                      <li className="flex justify-between border-b border-border/50 pb-1">
                        <span>Reserva de Emergência</span>
                        <span className="font-bold text-foreground">10%</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="mining" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Mineração Social (Proof-of-Impact)</CardTitle>
                <CardDescription>Recompensando ações que fortalecem a economia circular da favela.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="leading-relaxed text-muted-foreground">
                    Em vez de minerar tokens com computadores, novos tokens PAV são emitidos para recompensar o engajamento cívico e econômico.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    <div className="p-4 border border-border rounded-lg text-center">
                      <h4 className="font-bold text-lg mb-1">Comerciantes</h4>
                      <p className="text-sm text-muted-foreground mb-2">Cashback em PAV para cada venda realizada na moeda local.</p>
                      <span className="text-xs font-bold text-primary">Incentivo ao Comércio</span>
                    </div>
                    <div className="p-4 border border-border rounded-lg text-center">
                      <h4 className="font-bold text-lg mb-1">Moradores</h4>
                      <p className="text-sm text-muted-foreground mb-2">Recompensas por participar de mutirões, aulas e assembleias da DAO.</p>
                      <span className="text-xs font-bold text-primary">Engajamento Cívico</span>
                    </div>
                    <div className="p-4 border border-border rounded-lg text-center">
                      <h4 className="font-bold text-lg mb-1">Taxa de Inatividade</h4>
                      <p className="text-sm text-muted-foreground mb-2">Carteiras inativas por 90 dias sofrem demurrage (1%/mês).</p>
                      <span className="text-xs font-bold text-destructive">Evita Acumulação Extrema</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="growth" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Mecanismo de Valorização</CardTitle>
                <CardDescription>Como o sucesso da comunidade impulsiona o token.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <h4 className="font-bold flex items-center gap-2">
                      <Coins className="w-4 h-4 text-primary" /> Buyback & Burn
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Parte do lucro gerado pelos empreendimentos financiados (aluguéis, serviços) é usada para recomprar tokens PAV no mercado e queimá-los, reduzindo a oferta e aumentando o valor.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary" /> Demanda Real
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Comerciantes locais oferecem descontos para pagamentos em PAV, criando uma demanda constante e utilidade real para a moeda no dia a dia.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-primary" /> Staking de Governança
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Investidores podem fazer staking de PAV para ganhar rendimentos, retirando tokens de circulação e reduzindo a pressão de venda.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* CTA */}
      <div className="bg-muted/30 rounded-2xl p-8 md:p-12 text-center space-y-6">
        <h2 className="font-display text-3xl font-bold">Pronto para fazer parte?</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Adquira tokens PAV para investir no futuro ou verifique sua residência para receber seus tokens VOZ e começar a decidir os rumos da comunidade.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="rounded-full font-bold">
            Participar do ICO
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full font-bold">
            Solicitar Token VOZ
          </Button>
        </div>
      </div>
    </div>
  );
}
