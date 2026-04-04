import { useRef, useState } from "react";
import { MapView } from "@/components/Map";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Leaf, Shield, Users, Store, TrendingUp } from "lucide-react";

// Coordenadas aproximadas do Pavão-Pavãozinho
const PAVAO_CENTER = { lat: -22.9812, lng: -43.1955 };

const ZONAS = [
  {
    id: "zisc",
    title: "ZISC (Zona de Interesse Social da Cannabis)",
    desc: "Área designada para a Cooperativa DAO do Mercado Verde. Cultivo certificado e laboratórios.",
    color: "#22c55e", // green-500
    icon: Leaf,
    coords: { lat: -22.9805, lng: -43.1960 },
    polygon: [
      { lat: -22.9800, lng: -43.1965 },
      { lat: -22.9800, lng: -43.1955 },
      { lat: -22.9810, lng: -43.1955 },
      { lat: -22.9810, lng: -43.1965 },
    ]
  },
  {
    id: "comite-popular",
    title: "Sede do Comitê Popular",
    desc: "Centro de decisões comunitárias e assembleias de governança (VOZ).",
    color: "#3b82f6", // blue-500
    icon: Users,
    coords: { lat: -22.9815, lng: -43.1945 },
  },
  {
    id: "comercio",
    title: "Polo Comercial",
    desc: "Área de maior densidade de comércios que aceitam o token PAV.",
    color: "#f97316", // orange-500
    icon: Store,
    coords: { lat: -22.9820, lng: -43.1950 },
  },
  {
    id: "seguranca",
    title: "Posto de Monitoramento",
    desc: "Base do Comitê de Segurança para manutenção do Pacto pela Realidade.",
    color: "#eab308", // yellow-500
    icon: Shield,
    coords: { lat: -22.9808, lng: -43.1940 },
  }
];

const PROPOSTAS = [
  {
    id: "prop-1",
    title: "Proposta #001: Wi-Fi Gratuito",
    desc: "Instalação de 3 pontos de acesso Wi-Fi de alta velocidade na praça central.",
    color: "#0ea5e9", // primary
    coords: { lat: -22.9815, lng: -43.1945 },
    status: "Ativa"
  },
  {
    id: "prop-2",
    title: "Proposta #002: Reforma da Quadra",
    desc: "Reforma completa do piso e iluminação da quadra poliesportiva.",
    color: "#3b82f6", // blue
    coords: { lat: -22.9825, lng: -43.1960 },
    status: "Aprovada"
  },
  {
    id: "prop-3",
    title: "Proposta #003: Feira Noturna",
    desc: "Alteração do horário de início da feira noturna das 18h para as 17h.",
    color: "#ef4444", // red
    coords: { lat: -22.9820, lng: -43.1950 },
    status: "Rejeitada"
  }
];

export default function Mapa() {
  const mapRef = useRef<google.maps.Map | null>(null);
  const [activeZone, setActiveZone] = useState<string | null>(null);

  const handleMapReady = (map: google.maps.Map) => {
    mapRef.current = map;

    // Estilo escuro/solarpunk para o mapa
    map.setOptions({
      styles: [
        { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
        {
          featureType: "administrative.locality",
          elementType: "labels.text.fill",
          stylers: [{ color: "#d59563" }],
        },
        {
          featureType: "poi",
          elementType: "labels.text.fill",
          stylers: [{ color: "#d59563" }],
        },
        {
          featureType: "poi.park",
          elementType: "geometry",
          stylers: [{ color: "#263c3f" }],
        },
        {
          featureType: "poi.park",
          elementType: "labels.text.fill",
          stylers: [{ color: "#6b9a76" }],
        },
        {
          featureType: "road",
          elementType: "geometry",
          stylers: [{ color: "#38414e" }],
        },
        {
          featureType: "road",
          elementType: "geometry.stroke",
          stylers: [{ color: "#212a37" }],
        },
        {
          featureType: "road",
          elementType: "labels.text.fill",
          stylers: [{ color: "#9ca5b3" }],
        },
        {
          featureType: "water",
          elementType: "geometry",
          stylers: [{ color: "#17263c" }],
        },
        {
          featureType: "water",
          elementType: "labels.text.fill",
          stylers: [{ color: "#515c6d" }],
        },
        {
          featureType: "water",
          elementType: "labels.text.stroke",
          stylers: [{ color: "#17263c" }],
        },
      ],
    });

    // Adicionar marcadores e polígonos das Zonas
    ZONAS.forEach((zona) => {
      const marker = new window.google.maps.Marker({
        position: zona.coords,
        map,
        title: zona.title,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: zona.color,
          fillOpacity: 1,
          strokeColor: "#ffffff",
          strokeWeight: 2,
        },
      });

      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div style="padding: 8px; color: #333; max-width: 200px;">
            <h3 style="margin: 0 0 4px 0; font-weight: bold; font-size: 14px;">${zona.title}</h3>
            <p style="margin: 0; font-size: 12px;">${zona.desc}</p>
          </div>
        `,
      });

      marker.addListener("click", () => {
        infoWindow.open(map, marker);
        setActiveZone(zona.id);
      });

      if (zona.polygon) {
        const polygon = new window.google.maps.Polygon({
          paths: zona.polygon,
          strokeColor: zona.color,
          strokeOpacity: 0.8,
          strokeWeight: 2,
          fillColor: zona.color,
          fillOpacity: 0.35,
        });
        polygon.setMap(map);
      }
    });

    // Adicionar marcadores das Propostas
    PROPOSTAS.forEach((prop) => {
      const marker = new window.google.maps.Marker({
        position: prop.coords,
        map,
        title: prop.title,
        icon: {
          path: window.google.maps.SymbolPath.BACKWARD_CLOSED_ARROW,
          scale: 5,
          fillColor: prop.color,
          fillOpacity: 1,
          strokeColor: "#ffffff",
          strokeWeight: 1,
        },
      });

      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div style="padding: 8px; color: #333; max-width: 200px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
              <h3 style="margin: 0; font-weight: bold; font-size: 14px;">${prop.title}</h3>
              <span style="font-size: 10px; padding: 2px 6px; border-radius: 10px; background: #f0f0f0;">${prop.status}</span>
            </div>
            <p style="margin: 0 0 8px 0; font-size: 12px;">${prop.desc}</p>
            <a href="/proposta/${prop.id.split('-')[1]}" style="font-size: 12px; color: #0ea5e9; text-decoration: none; font-weight: bold;">Ver Detalhes →</a>
          </div>
        `,
      });

      marker.addListener("click", () => {
        infoWindow.open(map, marker);
      });
    });
  };

  const focusZone = (zona: typeof ZONAS[0]) => {
    setActiveZone(zona.id);
    if (mapRef.current) {
      mapRef.current.panTo(zona.coords);
      mapRef.current.setZoom(17);
    }
  };

  return (
    <div className="container py-12 animate-in fade-in duration-500">
      <div className="flex flex-col gap-8">
        <div className="space-y-4">
          <h1 className="font-display text-4xl md:text-5xl font-bold">
            Mapa <span className="text-primary">Territorial</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Explore as zonas de atuação do projeto CriptoPavão. Acompanhe a infraestrutura da governança descentralizada e as áreas de desenvolvimento econômico.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Painel Lateral */}
          <div className="space-y-4 order-2 lg:order-1">
            <h2 className="font-display text-2xl font-bold mb-4">Zonas de Atuação</h2>
            <div className="grid gap-4">
              {ZONAS.map((zona) => {
                const Icon = zona.icon;
                const isActive = activeZone === zona.id;
                
                return (
                  <Card 
                    key={zona.id} 
                    className={`cursor-pointer transition-all duration-300 hover:border-primary/50 ${isActive ? 'border-primary shadow-md shadow-primary/20 bg-primary/5' : 'bg-card/50'}`}
                    onClick={() => focusZone(zona)}
                  >
                    <CardContent className="p-4 flex items-start gap-4">
                      <div 
                        className="p-2 rounded-lg shrink-0" 
                        style={{ backgroundColor: `${zona.color}20`, color: zona.color }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground mb-1">{zona.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">{zona.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Mapa */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <Card className="overflow-hidden border-primary/20 shadow-xl h-[600px] relative">
              <MapView 
                initialCenter={PAVAO_CENTER} 
                initialZoom={16} 
                onMapReady={handleMapReady}
                className="w-full h-full"
              />
              
              {/* Overlay Overlay */}
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                <Badge variant="secondary" className="bg-background/80 backdrop-blur-md border-primary/30">
                  <MapPin className="w-3 h-3 mr-1" /> Pavão-Pavãozinho
                </Badge>
                <Badge variant="outline" className="bg-background/80 backdrop-blur-md border-green-500/30 text-green-500">
                  <Leaf className="w-3 h-3 mr-1" /> ZISC Ativa
                </Badge>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
