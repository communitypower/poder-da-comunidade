import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useGetProjects } from "@/hooks/useSimulation";

export default function VotingNetwork() {
  const { data: projects, isLoading } = useGetProjects();

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>🕸️ Rede de Votação</CardTitle>
          <CardDescription>Carregando dados de votação...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            Carregando projetos e votações...
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>🕸️ Rede de Votação</CardTitle>
          <CardDescription>
            Projetos em votação e participação comunitária
          </CardDescription>
        </CardHeader>
      </Card>

      {!projects || projects.length === 0 ? (
        <Card>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              Nenhum projeto em votação no momento
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {projects.map((project) => (
            <Card key={project.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </div>
                  <Badge variant={project.status === "active" ? "default" : "secondary"}>
                    {project.status === "active" ? "Ativo" : "Concluído"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>Custo do Projeto:</span>
                    <span className="font-medium">{project.cost.toLocaleString()} PAV</span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span>Votos Recebidos:</span>
                    <span className="font-medium">{project.votes} votos</span>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Satisfação:</span>
                      <span className="font-medium">{(project.satisfaction * 100).toFixed(1)}%</span>
                    </div>
                    <Progress value={project.satisfaction * 100} className="h-2" />
                  </div>

                  <div className="text-xs text-muted-foreground">
                    Criado em {new Date(project.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}