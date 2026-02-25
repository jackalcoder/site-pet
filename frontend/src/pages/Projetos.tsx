import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import { Search, Filter, PlusCircle, Calendar, Layers } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import projectsImage from "@/assets/projects-image.jpg"; 

interface IProject {
  id: string;
  title: string;
  description: string;
  images: string[];
  fotoUrl?: string;
  category?: string;
  type?: string;
  participants?: string[];
  status?: string;
  year?: string;
  tags?: string[];
}

const capitalize = (text: string) => {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

const Projetos = () => {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.get("/projetos");
        setProjects(response.data);
      } catch (error) {
        console.error("Erro ao buscar projetos:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const getStatusColor = (status: string = "Indefinido") => {
    switch (status) {
      case "Ativo":
        return "bg-green-100 text-green-700 border-green-200 hover:bg-green-200";
      case "Em_Andamento":
        return "bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-200";
      case "Planejado":
        return "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200";
      case "Concluido":
        return "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const filteredProjects = projects.filter(project => 
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-8">
            <Skeleton className="h-48 w-full rounded-xl" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-80 w-full rounded-xl" />
                ))}
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      
      {/* --- HERO HEADER --- */}
      <section
        className="relative py-24 bg-cover bg-center"
        style={{ 
            backgroundImage: `url(${projectsImage})`,
            backgroundColor: '#1e293b' 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up">
            Nossos Projetos
          </h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto leading-relaxed animate-slide-up">
            Conheça as iniciativas de ensino, pesquisa e extensão desenvolvidas 
            pelo PET Estatística UFC que impactam nossa comunidade.
          </p>
        </div>
      </section>

      {/* --- BARRA DE FILTROS --- */}
      <section className="sticky top-16 z-30 bg-background/95 backdrop-blur-sm border-b border-border py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Campo de Busca */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Buscar por título ou categoria..." 
                className="pl-10 bg-secondary/20 border-border focus:bg-background transition-colors"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Botão Admin (Leva para o painel restrito) */}
            <div>
              <Button asChild variant="default" className="shadow-soft hover:scale-105 transition-transform">
                <Link to="/admin/projetos">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Área de Projetos
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* --- LISTAGEM DE CARDS --- */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {filteredProjects.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
                <Layers className="h-16 w-16 mx-auto mb-4 opacity-20" />
                <p className="text-xl">Nenhum projeto encontrado com esse termo.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => {
                const coverImage = (project.images && project.images.length > 0) 
                    ? project.images[0] 
                    : project.fotoUrl || "https://placehold.co/600x400/e2e8f0/1e293b?text=PET+Estatística";

                return (
                  <Card
                    key={project.id}
                    className="flex flex-col overflow-hidden hover:shadow-large hover:-translate-y-1 transition-all duration-300 border-border/60 group"
                  >
                    {/* Imagem de Capa */}
                    <div className="relative h-48 w-full overflow-hidden bg-secondary/20">
                      <img
                        src={coverImage}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      {project.status && (
                        <div className="absolute top-3 right-3">
                            <Badge className={getStatusColor(project.status)}>
                                {project.status.replace("_", " ")}
                            </Badge>
                        </div>
                      )}
                    </div>

                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                            {project.category && (
                                <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                                    {project.category}
                                </p>
                            )}
                            <CardTitle className="text-xl font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">
                                {project.title}
                            </CardTitle>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="flex-1 py-2 space-y-4">
                      <p className="text-muted-foreground text-sm line-clamp-3">
                        {project.description}
                      </p>

                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        {project.year && (
                            <div className="flex items-center gap-1 bg-secondary/50 px-2 py-1 rounded">
                                <Calendar className="h-3 w-3" />
                                <span>{project.year}</span>
                            </div>
                        )}
                        {project.type && (
                            <div className="flex items-center gap-1 bg-secondary/50 px-2 py-1 rounded uppercase">
                                <Layers className="h-3 w-3" />
                                <span>{capitalize(project.type)}</span>
                            </div>
                        )}
                      </div>

                      {/* Tags */}
                      {project.tags && project.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {project.tags.slice(0, 3).map((tag, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs font-normal">
                              #{tag}
                            </Badge>
                          ))}
                          {project.tags.length > 3 && (
                            <span className="text-xs text-muted-foreground">+{project.tags.length - 3}</span>
                          )}
                        </div>
                      )}
                    </CardContent>

                    <CardFooter className="pt-2 pb-6 border-t border-border/50 mt-auto bg-secondary/10">
                      <Button asChild variant="ghost" className="w-full justify-between hover:bg-primary hover:text-white group/btn">
                        <Link to={`/projetos/${project.id}`}>
                          Ver Detalhes
                          <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Projetos;