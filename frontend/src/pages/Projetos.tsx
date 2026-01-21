import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Search, Filter, PlusCircle } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import projectsImage from "@/assets/projects-image.jpg";

interface IProject {
  id: string;
  title: string;
  description: string;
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

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get("http://localhost:3333/api/projetos");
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
        return "bg-green-100 text-green-700";
      case "Em_Andamento":
        return "bg-yellow-100 text-yellow-800";
      case "Planejado":
        return "bg-blue-100 text-blue-700";
      case "Concluido":
        return "bg-gray-200 text-gray-700";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Carregando projetos...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section
        className="relative py-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${projectsImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-primary/80"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Nossos Projetos
          </h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Conheça os projetos de ensino, pesquisa e extensão desenvolvidos pelo
            PET Estatística UFC
          </p>
        </div>
      </section>

      {/* Filtros */}
      <section className="py-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 items-center flex-1">
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input placeholder="Buscar projetos..." className="pl-10" />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Todos
                </Button>
              </div>
            </div>
            <div>
              <Button asChild variant="secondary">
                <Link to="/admin/projetos">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Área de Projetos
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="p-5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                {/* Status */}
                <div className="flex items-center justify-between mb-3">
                  <Badge className={`${getStatusColor(project.status)}`}>
                    {project.status?.replace("_", " ") || "Sem Status"}
                  </Badge>
                  {project.type && (
                    <span className="text-xs font-medium text-muted-foreground">
                      {capitalize(project.type)}
                    </span>
                  )}
                </div>

                {/* Título */}
                <CardHeader className="p-0">
                  <CardTitle className="text-lg font-semibold leading-snug">
                    {project.title}
                  </CardTitle>
                </CardHeader>

                {/* Descrição */}
                <CardContent className="p-0 mt-2 space-y-3">
                  <p className="text-muted-foreground text-sm">
                    {project.description}
                  </p>

                  {/* Participantes */}
                  {project.participants && (
                    <div className="flex flex-wrap gap-2">
                      {project.participants.map((p, idx) => (
                        <Badge key={idx} variant="secondary">
                          {p}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Tags */}
                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, idx) => (
                        <Badge key={idx} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Ano + Detalhes */}
                  <div className="flex items-center justify-between pt-3 text-sm text-muted-foreground">
                    {project.year && <span>{project.year}</span>}
                    <Link
                      to={`/projetos/${project.id}`}
                      className="text-primary hover:underline"
                    >
                      Detalhes →
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projetos;
