import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertCircle, CheckCircle2, UploadCloud, ShieldCheck, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Cadastro() {
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    whatsapp: '',
    endereco: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  // Mutation tRPC para criar cadastro
  const createMutation = trpc.cadastros.create.useMutation({
    onSuccess: () => {
      setIsSuccess(true);
      toast.success("Cadastro enviado com sucesso!");
    },
    onError: (err) => {
      toast.error(`Erro ao enviar cadastro: ${err.message}`);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({
      nome: formData.nome,
      cpf: formData.cpf,
      whatsapp: formData.whatsapp,
      endereco: formData.endereco,
    });
  };

  if (isSuccess) {
    return (
      <div className="container py-12 max-w-2xl flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">Cadastro Recebido!</h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-lg">
          Seus dados foram enviados para o Comitê de Verificação. Assim que aprovado, este será o seu Token VOZ (SBT) que garantirá sua cidadania digital.
        </p>
        
        <div className="relative w-full max-w-md mx-auto mb-8 rounded-xl overflow-hidden border-2 border-primary/30 shadow-2xl shadow-primary/20">
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent z-10"></div>
          <img 
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663187585221/iAsEu56uq4CXZhnXbQRQQ2/pasted_file_FSIrcg_image_86bd9234.png" 
            alt="NFT VOZ - Pavão-Pavãozinho" 
            className="w-full h-auto object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-left">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-primary text-primary-foreground">Soulbound Token</span>
              <span className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-secondary text-secondary-foreground">Intransferível</span>
            </div>
            <h4 className="font-display font-bold text-2xl text-white mb-1">Soberania Cívica VOZ</h4>
            <p className="text-sm text-white/80 font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
              Status: Aguardando Emissão
            </p>
          </div>
        </div>

        <Card className="w-full bg-muted/30 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-center gap-2 text-primary font-medium">
              <ShieldCheck className="w-5 h-5" />
              <span>Processo protegido pelo Pacto pela Realidade</span>
            </div>
          </CardContent>
        </Card>
        <Button className="mt-8" onClick={() => window.location.href = '/'}>
          Voltar para o Início
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12 max-w-3xl">
      <div className="text-center space-y-4 mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold">
          Cadastro de <span className="text-primary">Moradores</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Verifique sua residência no Pavão-Pavãozinho para receber seu token VOZ (Poder de Voto) e participar do Airdrop inicial de PAV.
        </p>
      </div>

      <div className="grid gap-8">
        {/* Progresso */}
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-muted -z-10 rounded-full"></div>
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary -z-10 rounded-full transition-all duration-500"
            style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
          ></div>
          
          {[1, 2, 3].map((num) => (
            <div 
              key={num}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                step >= num 
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30' 
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {step > num ? <CheckCircle2 className="w-5 h-5" /> : num}
            </div>
          ))}
        </div>

        <Card className="border-primary/20 shadow-xl">
          <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); setStep(step + 1); }}>
            <CardHeader>
              <CardTitle>
                {step === 1 && "Dados Pessoais"}
                {step === 2 && "Comprovante de Residência"}
                {step === 3 && "Termos do Pacto"}
              </CardTitle>
              <CardDescription>
                {step === 1 && "Suas informações básicas para identificação na comunidade."}
                {step === 2 && "Precisamos confirmar que você é morador do Pavão-Pavãozinho."}
                {step === 3 && "Leia e aceite os termos do Pacto pela Realidade."}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {step === 1 && (
                <div className="space-y-4 animate-in slide-in-from-right-4">
                  <div className="grid gap-2">
                    <Label htmlFor="nome">Nome Completo</Label>
                    <Input id="nome" value={formData.nome} onChange={handleInputChange} placeholder="Ex: Maria da Silva" required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="cpf">CPF</Label>
                    <Input id="cpf" value={formData.cpf} onChange={handleInputChange} placeholder="000.000.000-00" required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="whatsapp">Número do seu WhatsApp (Esse será o seu cofre seguro)</Label>
                    <Input id="whatsapp" value={formData.whatsapp} onChange={handleInputChange} placeholder="+55 (21) 99999-9999" required />
                    <p className="text-xs text-muted-foreground">Nossa tecnologia criará uma carteira Web3 blindada atrelada a este número. Sem senhas complexas.</p>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-in slide-in-from-right-4">
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Atenção</AlertTitle>
                    <AlertDescription>
                      Aceitamos contas de luz, água, internet ou declaração da Associação de Moradores com data máxima de 3 meses.
                    </AlertDescription>
                  </Alert>

                  <div className="grid gap-2">
                    <Label htmlFor="endereco">Endereço Completo na Comunidade</Label>
                    <Input id="endereco" value={formData.endereco} onChange={handleInputChange} placeholder="Ex: Rua Nova, Beco do Sossego, Casa 12" required />
                  </div>

                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer">
                    <UploadCloud className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                    <p className="font-medium mb-1">Clique para enviar ou arraste o arquivo</p>
                    <p className="text-xs text-muted-foreground">PDF, JPG ou PNG (Max. 5MB)</p>
                    <Input id="file" type="file" className="hidden" />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6 animate-in slide-in-from-right-4">
                  <div className="bg-muted/50 p-4 rounded-lg text-sm space-y-4 h-48 overflow-y-auto border border-border">
                    <h4 className="font-bold">O Pacto pela Realidade</h4>
                    <p>Ao me cadastrar no sistema CriptoPavão, eu concordo que:</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>O token VOZ é inalienável e representa meu poder de decisão na comunidade. Não tentarei vendê-lo ou transferi-lo.</li>
                      <li>Participarei ativamente das votações que impactam o desenvolvimento do Pavão-Pavãozinho.</li>
                      <li>Compreendo que a Cooperativa DAO (Mercado Verde) atua dentro das diretrizes da ZISC para promover a transição econômica pacífica.</li>
                      <li>Meus dados serão mantidos em sigilo pelo Comitê de Verificação e usados apenas para garantir a integridade do sistema "Um Morador, Um Voto".</li>
                    </ul>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Checkbox id="terms" required />
                    <div className="grid gap-1.5 leading-none">
                      <Label htmlFor="terms" className="font-medium cursor-pointer">
                        Li e aceito os termos do Pacto pela Realidade
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Confirmo que todas as informações fornecidas são verdadeiras.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>

            <CardFooter className="flex justify-between border-t pt-6">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setStep(step - 1)}
                disabled={step === 1 || createMutation.isPending}
              >
                Voltar
              </Button>
              <Button type="submit" disabled={createMutation.isPending}>
                {createMutation.isPending ? (
                  <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Enviando...</>
                ) : (
                  step === 3 ? "Finalizar Cadastro" : "Próximo Passo"
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
