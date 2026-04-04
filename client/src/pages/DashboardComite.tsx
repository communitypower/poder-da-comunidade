import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Clock, FileText, Search, Loader2, AlertTriangle, RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

export default function DashboardComite() {
  const { user, loading: authLoading, isAuthenticated } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejectingId, setRejectingId] = useState<number | null>(null);
  const [rejectMotivo, setRejectMotivo] = useState("");

  const utils = trpc.useUtils();

  // Buscar cadastros do banco de dados
  const isAdmin = isAuthenticated && user?.role === "admin";

  const { data: cadastros, isLoading, error, refetch } = trpc.cadastros.list.useQuery(undefined, {
    retry: false,
    refetchOnWindowFocus: false,
    enabled: isAdmin,
  });

  // Buscar estatísticas
  const { data: stats } = trpc.cadastros.stats.useQuery(undefined, {
    retry: false,
    refetchOnWindowFocus: false,
    enabled: isAdmin,
  });

  // Mutation para aprovar
  const approveMutation = trpc.cadastros.approve.useMutation({
    onSuccess: (data) => {
      toast.success(data.message);
      utils.cadastros.list.invalidate();
      utils.cadastros.stats.invalidate();
    },
    onError: (err) => {
      toast.error(`Erro ao aprovar: ${err.message}`);
    },
  });

  // Mutation para rejeitar
  const rejectMutation = trpc.cadastros.reject.useMutation({
    onSuccess: (data) => {
      toast.success(data.message);
      setRejectDialogOpen(false);
      setRejectingId(null);
      setRejectMotivo("");
      utils.cadastros.list.invalidate();
      utils.cadastros.stats.invalidate();
    },
    onError: (err) => {
      toast.error(`Erro ao rejeitar: ${err.message}`);
    },
  });

  const handleAprovar = (id: number) => {
    approveMutation.mutate({ id });
  };

  const handleOpenRejectDialog = (id: number) => {
    setRejectingId(id);
    setRejectMotivo("");
    setRejectDialogOpen(true);
  };

  const handleRejeitar = () => {
    if (rejectingId === null || rejectMotivo.length < 5) return;
    rejectMutation.mutate({ id: rejectingId, motivo: rejectMotivo });
  };

  // Se não está autenticado ou não é admin
  if (authLoading) {
    return (
      <div className="container py-12 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container py-12 max-w-lg text-center">
        <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
        <h2 className="font-display text-2xl font-bold mb-2">Acesso Restrito</h2>
        <p className="text-muted-foreground mb-6">Você precisa estar autenticado como membro do Comitê para acessar este painel.</p>
        <Button onClick={() => window.location.href = getLoginUrl()}>
          Fazer Login
        </Button>
      </div>
    );
  }

  if (user?.role !== "admin") {
    return (
      <div className="container py-12 max-w-lg text-center">
        <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h2 className="font-display text-2xl font-bold mb-2">Acesso Negado</h2>
        <p className="text-muted-foreground mb-6">Apenas membros do Comitê de Verificação (administradores) podem acessar este painel.</p>
        <Button variant="outline" onClick={() => window.location.href = "/"}>
          Voltar para o Início
        </Button>
      </div>
    );
  }

  const filteredCadastros = (cadastros ?? []).filter(c =>
    c.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.cpf.includes(searchTerm) ||
    c.status.includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container py-12 max-w-6xl animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">Dashboard do Comitê</h1>
          <p className="text-muted-foreground">Gerencie as solicitações de cidadania digital (Token VOZ).</p>
        </div>

        <div className="flex gap-4">
          <Card className="bg-primary/10 border-primary/20">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-primary/20 rounded-full">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Pendentes</p>
                <p className="text-2xl font-bold">{stats?.pendentes ?? 0}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-green-500/10 border-green-500/20">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-green-500/20 rounded-full">
                <CheckCircle2 className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Aprovados</p>
                <p className="text-2xl font-bold">{stats?.aprovados ?? 0}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="mb-8 border-primary/20 shadow-lg shadow-primary/5">
        <CardHeader className="bg-muted/30 border-b border-border/50">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle>Lista de Cadastros</CardTitle>
              <CardDescription>Revise os dados e comprovantes antes de aprovar a emissão do Token VOZ.</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => refetch()} className="h-9">
                <RefreshCw className="w-4 h-4 mr-1" /> Atualizar
              </Button>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nome ou CPF..."
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <span className="ml-3 text-muted-foreground">Carregando cadastros...</span>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <AlertTriangle className="w-8 h-8 text-destructive mb-2" />
              <p className="text-destructive font-medium">Erro ao carregar cadastros</p>
              <p className="text-sm text-muted-foreground mt-1">{error.message}</p>
              <Button variant="outline" size="sm" className="mt-4" onClick={() => refetch()}>
                Tentar novamente
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border/50">
                  <tr>
                    <th className="px-6 py-4 font-medium">Morador</th>
                    <th className="px-6 py-4 font-medium">Contato</th>
                    <th className="px-6 py-4 font-medium">Endereço</th>
                    <th className="px-6 py-4 font-medium">Comprovante</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {filteredCadastros.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                        Nenhum cadastro encontrado.
                      </td>
                    </tr>
                  ) : (
                    filteredCadastros.map((cadastro) => (
                      <tr key={cadastro.id} className="hover:bg-muted/20 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-medium text-foreground">{cadastro.nome}</div>
                          <div className="text-xs text-muted-foreground">{cadastro.cpf}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-foreground">{cadastro.whatsapp}</div>
                          <div className="text-xs text-muted-foreground">
                            Enviado em: {new Date(cadastro.createdAt).toLocaleDateString('pt-BR')}
                          </div>
                        </td>
                        <td className="px-6 py-4 max-w-[200px] truncate" title={cadastro.endereco}>
                          {cadastro.endereco}
                        </td>
                        <td className="px-6 py-4">
                          {cadastro.comprovante ? (
                            <Button variant="outline" size="sm" className="h-8 gap-2 text-xs">
                              <FileText className="w-3 h-3" />
                              Ver Documento
                            </Button>
                          ) : (
                            <span className="text-xs text-muted-foreground italic">Não enviado</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          {cadastro.status === "pendente" && <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Pendente</Badge>}
                          {cadastro.status === "aprovado" && <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">Aprovado</Badge>}
                          {cadastro.status === "rejeitado" && <Badge variant="outline" className="bg-red-500/10 text-red-500 border-red-500/20">Rejeitado</Badge>}
                        </td>
                        <td className="px-6 py-4 text-right">
                          {cadastro.status === "pendente" ? (
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-8 w-8 p-0 text-green-500 hover:text-green-600 hover:bg-green-500/10 border-green-500/20"
                                onClick={() => handleAprovar(cadastro.id)}
                                disabled={approveMutation.isPending}
                                title="Aprovar Cadastro"
                              >
                                {approveMutation.isPending ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  <CheckCircle2 className="w-4 h-4" />
                                )}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-500/10 border-red-500/20"
                                onClick={() => handleOpenRejectDialog(cadastro.id)}
                                disabled={rejectMutation.isPending}
                                title="Rejeitar Cadastro"
                              >
                                <XCircle className="w-4 h-4" />
                              </Button>
                            </div>
                          ) : (
                            <div className="flex flex-col items-end gap-1">
                              <span className="text-xs text-muted-foreground italic">Processado</span>
                              {cadastro.status === "rejeitado" && cadastro.motivoRejeicao && (
                                <span className="text-xs text-red-400 max-w-[150px] truncate" title={cadastro.motivoRejeicao}>
                                  Motivo: {cadastro.motivoRejeicao}
                                </span>
                              )}
                              {cadastro.status === "aprovado" && cadastro.walletAddress && (
                                <span className="text-xs text-green-400 font-mono max-w-[150px] truncate" title={cadastro.walletAddress}>
                                  {cadastro.walletAddress.slice(0, 6)}...{cadastro.walletAddress.slice(-4)}
                                </span>
                              )}
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog de Rejeição */}
      <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rejeitar Cadastro</DialogTitle>
            <DialogDescription>
              Informe o motivo da rejeição. O morador será notificado e poderá submeter novamente.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            placeholder="Ex: Comprovante de residência ilegível, documento vencido..."
            value={rejectMotivo}
            onChange={(e) => setRejectMotivo(e.target.value)}
            className="min-h-[100px]"
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectDialogOpen(false)}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleRejeitar}
              disabled={rejectMotivo.length < 5 || rejectMutation.isPending}
            >
              {rejectMutation.isPending ? (
                <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Rejeitando...</>
              ) : (
                "Confirmar Rejeição"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
