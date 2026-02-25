import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { ArrowLeft, Calendar, Users, Tag, Layers, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface IProject {
  id: string;
  title: string;
  description: string;
  images: string[];
  category?: string;
  type?: string;
  participants: string[];
  status?: string;
  year?: string;
  tags: string[];
}

const DetalhesProjeto = () => {
  const { id } = useParams();
  const [project, setProject] = useState<IProject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await api.get(`/projetos/${id}`);
        setProject(response.data);
      } catch (error) {
        console.error("Erro ao buscar projeto:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  const getStatusColor = (status: string = "Indefinido") => {
    switch (status) {
      case "Ativo": return "bg-green-100 text-green-700 border-green-200";
      case "Em_Andamento": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Planejado": return "bg-blue-100 text-blue-700 border-blue-200";
      case "Concluido": return "bg-gray-200 text-gray-700 border-gray-300";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  if (loading) return <div className="min-h-screen py-20 text-center">Carregando detalhes...</div>;
  if (!project) return <div className="min-h-screen py-20 text-center">Projeto não encontrado.</div>;

  return (
    <div className="min-h-screen bg-background pb-20">
      
      {/* --- HERO HEADER --- */}
      <div className="bg-secondary/30 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Button variant="ghost" className="mb-6 pl-0 hover:bg-transparent hover:text-primary" asChild>
            <Link to="/projetos" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" /> Voltar para a lista
            </Link>
          </Button>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge className={getStatusColor(project.status)}>
                {project.status?.replace("_", " ")}
              </Badge>
              {project.type && (
                <Badge variant="secondary" className="uppercase tracking-wide text-xs">
                  {project.type}
                </Badge>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              {project.title}
            </h1>
            {project.category && (
              <p className="text-xl text-muted-foreground flex items-center gap-2">
                <Layers className="h-5 w-5" />
                {project.category}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/*COLUNA PRINCIPAL*/}
          <div className="lg:col-span-2 space-y-12">
            
            {/* IMAGEM DE CAPA */}
            {project.images && project.images.length > 0 && (
              <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
                <img 
                  src={project.images[0]} 
                  alt="Capa do Projeto" 
                  className="w-full h-auto object-cover max-h-[500px]"
                />
              </div>
            )}

            {/* DESCRIÇÃO DO PROJETO */}
            <section>
              <h2 className="text-2xl font-bold mb-6 text-foreground">Sobre o Projeto</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground whitespace-pre-line leading-relaxed">
                {project.description}
              </div>
            </section>

            {/* GALERIA */}
            {project.images && project.images.length > 1 && (
              <section>
                <h3 className="text-xl font-bold mb-4">Galeria do Projeto</h3>
                <Carousel className="w-full max-w-xl mx-auto lg:max-w-full">
                  <CarouselContent>
                    {project.images.slice(1).map((img, index) => (
                      <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                        <div className="p-1">
                          <Card>
                            <CardContent className="flex aspect-video items-center justify-center p-0 overflow-hidden rounded-lg">
                              <img src={img} alt={`Galeria ${index}`} className="w-full h-full object-cover" />
                            </CardContent>
                          </Card>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </section>
            )}

            {/* TAGS */}
            {project.tags && project.tags.length > 0 && (
              <section className="pt-4 border-t">
                <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
                  Tecnologias e Tópicos
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="px-3 py-1 text-sm hover:bg-secondary transition-colors">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/*COLUNA LATERAL*/}
          <div className="space-y-6">
            <Card className="shadow-medium border-border/60 sticky top-24">
              <CardContent className="p-6 space-y-6">
                
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2 rounded-lg text-primary">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Ano de Realização</p>
                    <p className="text-lg font-semibold">{project.year || "Contínuo"}</p>
                  </div>
                </div>

                <Separator />

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Users className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold">Equipe Envolvida</h3>
                  </div>
                  
                  {project.participants && project.participants.length > 0 ? (
                    <div className="space-y-2">
                      {project.participants.map((person, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/50 p-2 rounded-md">
                          <div className="w-2 h-2 rounded-full bg-primary/60"></div>
                          {person}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground italic">Equipe não listada.</p>
                  )}
                </div>

                <Separator />

                <div className="bg-secondary/30 rounded-lg p-4 flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Status Atual</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Este projeto está classificado como <strong>{project.status?.replace("_", " ")}</strong>.
                    </p>
                  </div>
                </div>

              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DetalhesProjeto;