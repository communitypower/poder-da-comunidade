import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Settings, 
  Plus, 
  Search, 
  MoreHorizontal, 
  CheckCircle2, 
  XCircle,
  AlertTriangle
} from "lucide-react";

export default function Admin() {
  // Dados simulados
  const stats = [
    { label: "Total de Membros", value: "5,230", change: "+12%", icon: Users },
    { label: "Propostas Ativas", value: "8", change: "+2", icon: FileText },
    { label: "Votos Hoje", value: "1,450", change: "+25%", icon: CheckCircle2 },
    { label: "Novos Cadastros", value: "45", change: "+5%", icon: Plus },
  ];

  const pendingMembers = [
    { id: 1, name: "Carlos Eduardo", email: "carlos@email.com", date: "Hoje, 10:30", status: "pending" },
    { id: 2, name: "Fernanda Lima", email: "fernanda@email.com", date: "Ontem, 15:45", status: "pending" },
    { id: 3, name: "Roberto Santos", email: "roberto@email.com", date: "Ontem, 09:20", status: "pending" },
  ];

  const recentProposals = [
    { id: 101, title: "Reforma da Creche Comunitária", author: "Comitê Popular", status: "review", date: "Hoje" },
    { id: 102, title: "Festival de Música Local", author: "Comitê do Comércio", status: "active", date: "Ontem" },
    { id: 103, title: "Novas Câmeras de Segurança", author: "Comitê de Segurança", status: "draft", date: "2 dias atrás" },
  ];

  return (
    <div className="container py-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-display text-3xl font-bold">Painel Administrativo</h1>
          <p className="text-muted-foreground">Bem-vindo de volta, Administrador.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" /> Configurações
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" /> Nova Proposta
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i}>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                <span className="text-xs text-green-500 font-medium bg-green-500/10 px-2 py-0.5 rounded-full mt-2 inline-block">
                  {stat.change}
                </span>
              </div>
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <stat.icon className="w-5 h-5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="members">Membros</TabsTrigger>
          <TabsTrigger value="proposals">Propostas</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Pending Approvals */}
            <Card>
              <CardHeader>
                <CardTitle>Aprovações Pendentes</CardTitle>
                <CardDescription>Novos membros aguardando verificação.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback>{member.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{member.name}</p>
                          <p className="text-xs text-muted-foreground">{member.date}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-green-500 hover:text-green-600 hover:bg-green-500/10">
                          <CheckCircle2 className="w-5 h-5" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-500/10">
                          <XCircle className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="link" className="w-full mt-4">Ver todos os pendentes</Button>
              </CardContent>
            </Card>

            {/* Recent Proposals */}
            <Card>
              <CardHeader>
                <CardTitle>Propostas Recentes</CardTitle>
                <CardDescription>Status das últimas submissões.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentProposals.map((prop) => (
                    <div key={prop.id} className="flex items-center justify-between p-3 border border-border/50 rounded-lg">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{prop.title}</span>
                          {prop.status === 'review' && <Badge variant="secondary" className="text-[10px] h-5">Revisão</Badge>}
                          {prop.status === 'active' && <Badge className="text-[10px] h-5 bg-green-500">Ativa</Badge>}
                          {prop.status === 'draft' && <Badge variant="outline" className="text-[10px] h-5">Rascunho</Badge>}
                        </div>
                        <p className="text-xs text-muted-foreground">{prop.author} • {prop.date}</p>
                      </div>
                      <Button size="sm" variant="ghost">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
                <Button variant="link" className="w-full mt-4">Gerenciar propostas</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="members">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Gerenciamento de Membros</CardTitle>
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Buscar membro..." className="pl-8" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Lista completa de membros será carregada aqui.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="proposals">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Todas as Propostas</CardTitle>
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Buscar proposta..." className="pl-8" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Lista completa de propostas será carregada aqui.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
