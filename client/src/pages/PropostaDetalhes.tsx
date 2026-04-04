import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, ThumbsUp, MessageSquare, Share2, Clock, CheckCircle2, AlertCircle, MapPin } from "lucide-react";
import { Link, useRoute } from "wouter";
import { useState, useRef } from "react";
import { MapView } from "@/components/Map";

export default function PropostaDetalhes() {
  const [, params] = useRoute("/proposta/:id");
  const id = params?.id;

  // Dados simulados da proposta
  const proposal = {
    id: 1,
    title: "Instalação de Wi-Fi Gratuito na Praça Central",
    author: "Comitê Popular",
    authorAvatar: "CP",
    status: "active",
    description: "Esta proposta visa a instalação de 3 pontos de acesso Wi-Fi de alta velocidade na praça central da comunidade. O objetivo é fornecer internet gratuita para estudantes e moradores que frequentam o local, promovendo a inclusão digital.",
    details: [
      "Custo estimado: 5.000 PAV (convertidos em equipamentos)",
      "Prazo de execução: 30 dias após aprovação",
      "Manutenção: Responsabilidade do Comitê de Tecnologia Local"
    ],
    votesFor: 12500,
    votesAgainst: 3400,
    timeLeft: "2 dias",
    coords: { lat: -22.9815, lng: -43.1945 },
    comments: [
      {
        id: 1,
        user: "João da Padaria",
        avatar: "JP",
        text: "Excelente iniciativa! Vai ajudar muito as crianças que precisam estudar e não têm internet em casa.",
        time: "Há 2 horas",
        likes: 12
      },
      {
        id: 2,
        user: "Ana Souza",
        avatar: "AS",
        text: "Precisamos garantir que a manutenção será feita. Quem vai pagar a conta mensal da internet?",
        time: "Há 5 horas",
        likes: 8
      }
    ]
  };

  const [newComment, setNewComment] = useState("");
  const mapRef = useRef<google.maps.Map | null>(null);

  const handleMapReady = (map: google.maps.Map) => {
    mapRef.current = map;
    
    // Estilo escuro/solarpunk para o mapa
    map.setOptions({
      styles: [
        { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
        { featureType: "road", elementType: "geometry", stylers: [{ color: "#38414e" }] },
        { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#212a37" }] },
        { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] },
      ],
      disableDefaultUI: true,
      zoomControl: true,
    });

    // Adicionar marcador da proposta
    new window.google.maps.Marker({
      position: proposal.coords,
      map,
      title: proposal.title,
      icon: {
        path: window.google.maps.SymbolPath.BACKWARD_CLOSED_ARROW,
        scale: 6,
        fillColor: "#0ea5e9",
        fillOpacity: 1,
        strokeColor: "#ffffff",
        strokeWeight: 2,
      },
    });
  };

  return (
    <div className="container py-12 max-w-4xl space-y-8">
      <Link href="/governanca">
        <Button variant="ghost" className="pl-0 hover:pl-2 transition-all">
          <ArrowLeft className="mr-2 h-4 w-4" /> Voltar para Governança
        </Button>
      </Link>

      <div className="grid gap-8">
        {/* Cabeçalho da Proposta */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Badge className="bg-green-500 hover:bg-green-600 px-3 py-1 text-sm">
              <Clock className="w-3 h-3 mr-1" /> Ativa
            </Badge>
            <span className="text-muted-foreground text-sm">Proposta #{id}</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold leading-tight">
            {proposal.title}
          </h1>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-primary/10 text-primary font-bold">{proposal.authorAvatar}</AvatarFallback>
            </Avatar>
            <span>Proposto por <strong className="text-foreground">{proposal.author}</strong></span>
            <span>•</span>
            <span>Encerra em {proposal.timeLeft}</span>
          </div>
        </div>

        <div className="grid md:grid-cols-[2fr_1fr] gap-8">
          {/* Conteúdo Principal */}
          <div className="space-y-8">
            <Card>
              <CardContent className="pt-6 space-y-6">
                <div className="prose prose-slate dark:prose-invert max-w-none">
                  <h3 className="text-xl font-bold mb-2">Descrição</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {proposal.description}
                  </p>
                  
                  <h3 className="text-xl font-bold mt-6 mb-2">Detalhes Técnicos</h3>
                  <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                    {proposal.details.map((detail, i) => (
                      <li key={i}>{detail}</li>
                    ))}
                  </ul>

                  <h3 className="text-xl font-bold mt-8 mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" /> Local de Aplicação
                  </h3>
                  <div className="rounded-xl overflow-hidden border border-border h-[300px]">
                    <MapView 
                      initialCenter={proposal.coords} 
                      initialZoom={17} 
                      onMapReady={handleMapReady}
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Seção de Comentários */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" /> Discussão
                </h3>
                <span className="text-sm text-muted-foreground">{proposal.comments.length} comentários</span>
              </div>

              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex gap-4">
                    <Avatar>
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>EU</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                      <Textarea 
                        placeholder="Participe da discussão... O que você acha desta proposta?" 
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="min-h-[100px]"
                      />
                      <div className="flex justify-end">
                        <Button disabled={!newComment.trim()}>Publicar Comentário</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-4">
                {proposal.comments.map((comment) => (
                  <Card key={comment.id} className="bg-muted/30 border-none">
                    <CardContent className="pt-6">
                      <div className="flex gap-4">
                        <Avatar>
                          <AvatarFallback>{comment.avatar}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="font-bold block">{comment.user}</span>
                              <span className="text-xs text-muted-foreground">{comment.time}</span>
                            </div>
                          </div>
                          <p className="text-sm leading-relaxed">{comment.text}</p>
                          <div className="flex items-center gap-4 pt-2">
                            <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground hover:text-primary">
                              <ThumbsUp className="w-3 h-3 mr-1.5" /> {comment.likes}
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground hover:text-primary">
                              Responder
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar de Votação */}
          <div className="space-y-6">
            <Card className="sticky top-24 border-primary/20 shadow-lg shadow-primary/5">
              <CardHeader>
                <CardTitle>Status da Votação</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-green-500">A favor ({Math.round((proposal.votesFor / (proposal.votesFor + proposal.votesAgainst)) * 100)}%)</span>
                    <span className="text-red-500">Contra ({Math.round((proposal.votesAgainst / (proposal.votesFor + proposal.votesAgainst)) * 100)}%)</span>
                  </div>
                  <div className="h-3 w-full bg-muted rounded-full overflow-hidden flex">
                    <div 
                      className="h-full bg-green-500" 
                      style={{ width: `${(proposal.votesFor / (proposal.votesFor + proposal.votesAgainst)) * 100}%` }}
                    />
                    <div 
                      className="h-full bg-red-500" 
                      style={{ width: `${(proposal.votesAgainst / (proposal.votesFor + proposal.votesAgainst)) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground pt-1">
                    <span>{proposal.votesFor.toLocaleString()} votos</span>
                    <span>{proposal.votesAgainst.toLocaleString()} votos</span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <Button className="w-full bg-green-500 hover:bg-green-600 text-white h-12 text-lg font-bold shadow-md shadow-green-500/20">
                    <CheckCircle2 className="mr-2 h-5 w-5" /> Votar a Favor
                  </Button>
                  <Button variant="outline" className="w-full border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 hover:border-red-300 dark:hover:bg-red-950/30">
                    <AlertCircle className="mr-2 h-5 w-5" /> Votar Contra
                  </Button>
                </div>

                <div className="bg-muted/50 p-3 rounded-lg text-xs text-center text-muted-foreground">
                  <p>Seu poder de voto atual: <strong>150 PAV</strong></p>
                  <p>Custo para votar: <strong>0 PAV</strong> (Gas free)</p>
                </div>
              </CardContent>
              <CardFooter className="justify-center border-t pt-4">
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <Share2 className="w-4 h-4 mr-2" /> Compartilhar Proposta
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
