import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useGetEvents, useGetEventTypes } from "@/hooks/useSimulation";

export default function EventLog() {
  const { data: events, isLoading: eventsLoading } = useGetEvents();
  const { data: eventTypes } = useGetEventTypes();

  const getEventColor = (type: string) => {
    const eventType = eventTypes?.find(et => et.type === type);
    return eventType?.color || "gray";
  };

  const getEventLabel = (type: string) => {
    const eventType = eventTypes?.find(et => et.type === type);
    return eventType?.label || type;
  };

  if (eventsLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>📝 Log de Eventos</CardTitle>
          <CardDescription>Carregando eventos...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            Carregando histórico de eventos...
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>📝 Log de Eventos</CardTitle>
        <CardDescription>
          Histórico de eventos da simulação ({events?.length || 0} eventos)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96">
          {!events || events.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              Nenhum evento registrado ainda
            </div>
          ) : (
            <div className="space-y-3">
              {events.map((event) => (
                <div key={event.id} className="flex items-start gap-3 p-3 border rounded-lg">
                  <Badge
                    variant="outline"
                    className={`capitalize`}
                    style={{ borderColor: `var(--${getEventColor(event.type)})` }}
                  >
                    {getEventLabel(event.type)}
                  </Badge>
                  <div className="flex-1">
                    <p className="text-sm">{event.message}</p>
                    <div className="flex gap-2 mt-1 text-xs text-muted-foreground">
                      <span>Rodada {event.round}</span>
                      <span>•</span>
                      <span>{new Date(event.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}