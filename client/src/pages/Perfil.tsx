import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Wallet, History, UserCheck, Award, LogOut, CheckCircle2, XCircle, Coins, ShieldCheck } from "lucide-react";

export default function Perfil() {
  // Dados simulados do usuário
  const user = {
    name: "Maria da Silva",
    role: "Moradora Verificada",
    since: "Jan 2026",
    walletAddress: "0x71C...9A21",
    balance: 1250,
    vozBalance: 1,
    level: 3,
    xp: 750,
    nextLevelXp: 1000,
    badges: [
      { name: "Pioneira", icon: "🌟", desc: "Participou da fundação do projeto" },
      { name: "Votante Ativa", icon: "🗳️", desc: "Votou em mais de 5 propostas" },
      { name: "Comentarista", icon: "💬", desc: "Contribuiu com 10 comentários relevantes" }
    ],
    nextRewards: "Desbloqueia criação de propostas"
  };

  // Histórico de votação simulado
  const votingHistory = [
    {
      id: 1,
      proposal: "Instalação de Wi-Fi Gratuito na Praça Central",
      date: "05 Jan 2026",
      vote: "Favor",
      status: "active",
      tokensUsed: 1
    },
    {
      id: 3,
      proposal: "Novo Horário para Feira Noturna",
      date: "28 Dez 2025",
      vote: "Contra",
      status: "rejected",
      tokensUsed: 1
    }
  ];

  return (
    <div className="container py-12 space-y-8">
      {/* Header do Perfil */}
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <Card className="w-full md:w-1/3 bg-gradient-to-br from-card to-muted/50 border-primary/20">
          <CardContent className="pt-6 flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <Avatar className="w-24 h-24 border-4 border-background shadow-xl">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>MS</AvatarFallback>
              </Avatar>
              <div className="absolute bottom-0 right-0 bg-green-500 p-1.5 rounded-full border-2 border-background" title="Verificado">
                <UserCheck className="w-4 h-4 text-white" />
              </div>
            </div>
            
            <div>
              <h2 className="font-display text-2xl font-bold">{user.name}</h2>
              <p className="text-muted-foreground text-sm">{user.walletAddress}</p>
            </div>

            <div className="flex gap-2 flex-wrap justify-center">
              <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                {user.role}
              </Badge>
              {user.badges.map((badge, i) => (
                <div key={i} className="group relative">
                  <Badge variant="outline" className="border-primary/30 cursor-help transition-colors hover:bg-primary/5">
                    <span className="mr-1">{badge.icon}</span>
                    {badge.name}
                  </Badge>
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                    {badge.desc}
                  </div>
                </div>
              ))}
            </div>

            <div className="w-full pt-4 border-t border-border/50 space-y-4">
              <div className="flex justify-between items-end">
                <div className="text-left">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Nível {user.level}</p>
                  <p className="text-xs text-muted-foreground">{user.xp} / {user.nextLevelXp} XP</p>
                </div>
                <span className="text-xs font-medium text-primary">{user.nextRewards}</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500" 
                  style={{ width: `${(user.xp / user.nextLevelXp) * 100}%` }}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center pt-2">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Membro desde</p>
                  <p className="font-semibold">{user.since}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Conquistas</p>
                  <p className="font-semibold">{user.badges.length}</p>
                </div>
              </div>
            </div>
            
            <Button variant="ghost" className="w-full text-destructive hover:text-destructive hover:bg-destructive/10">
              <LogOut className="w-4 h-4 mr-2" /> Sair
            </Button>
          </CardContent>
        </Card>

        <div className="w-full md:w-2/3 space-y-6">
          {/* Carteira Card */}
          <Card className="bg-gradient-to-r from-primary/5 via-background to-background border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg font-medium text-muted-foreground">
                <Wallet className="w-5 h-5 text-primary" />
                Sua Carteira
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Coins className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Saldo PAV (Utility)</p>
                  <h3 className="text-2xl font-bold font-mono">{user.balance} PAV</h3>
                </div>
              </div>
              <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Token VOZ (Governança)</p>
                  <h3 className="text-2xl font-bold font-mono text-secondary">{user.vozBalance} VOZ</h3>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <Button className="rounded-full">Comprar PAV</Button>
                <Button variant="outline" className="rounded-full">Verificar Identidade (VOZ)</Button>
              </div>
            </CardContent>
          </Card>

          {/* Histórico de Atividades */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                Histórico de Votação
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="votes" className="w-full">
                <TabsList className="w-full justify-start bg-muted/50 p-1">
                  <TabsTrigger value="votes">Meus Votos</TabsTrigger>
                  <TabsTrigger value="proposals">Propostas Criadas</TabsTrigger>
                </TabsList>
                
                <TabsContent value="votes" className="mt-4 space-y-4">
                  {votingHistory.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors">
                      <div className="space-y-1">
                        <p className="font-medium line-clamp-1">{item.proposal}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{item.date}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            {item.vote === "Favor" ? (
                              <span className="text-green-500 flex items-center font-medium">
                                <CheckCircle2 className="w-3 h-3 mr-1" /> A Favor
                              </span>
                            ) : (
                              <span className="text-red-500 flex items-center font-medium">
                                <XCircle className="w-3 h-3 mr-1" /> Contra
                              </span>
                            )}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-mono font-bold text-sm text-secondary">{item.tokensUsed} VOZ</span>
                        <p className="text-xs text-muted-foreground">usado</p>
                      </div>
                    </div>
                  ))}
                </TabsContent>
                
                <TabsContent value="proposals" className="mt-8 text-center text-muted-foreground py-8">
                  <p>Você ainda não criou nenhuma proposta.</p>
                  <Button variant="link" className="mt-2 text-primary">Criar minha primeira proposta</Button>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
