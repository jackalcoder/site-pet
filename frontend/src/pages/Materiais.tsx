import { Search, Download, BookOpen, FileText, Video, Code, Filter, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const Materiais = () => {
  const materials = [
    {
      id: 1,
      title: "Apostila de Estatística Descritiva",
      type: "PDF",
      category: "Apostila",
      subject: "Estatística Básica",
      description: "Material completo sobre medidas de tendência central, dispersão e representações gráficas.",
      author: "Equipe PET Estatística",
      date: "2024-02-15",
      downloads: 1247,
      size: "2.5 MB",
      level: "Básico",
    },
    {
      id: 2,
      title: "Videoaula: Distribuições de Probabilidade",
      type: "Video",
      category: "Videoaula",
      subject: "Probabilidade",
      description: "Série de vídeos explicando as principais distribuições de probabilidade e suas aplicações.",
      author: "Prof. Ronald",
      date: "2024-02-10",
      downloads: 892,
      duration: "45 min",
      level: "Intermediário",
    },
    {
      id: 3,
      title: "Script R: Análise de Regressão Linear",
      type: "Code",
      category: "Código",
      subject: "Regressão",
      description: "Scripts comentados em R para análise de regressão linear simples e múltipla.",
      author: "Luís Miguel (Petiano)",
      date: "2024-02-08",
      downloads: 634,
      size: "156 KB",
      level: "Intermediário",
    },
    {
      id: 4,
      title: "Lista de Exercícios: Teste de Hipóteses",
      type: "PDF",
      category: "Exercícios",
      subject: "Inferência",
      description: "Exercícios práticos sobre testes de hipóteses com soluções detalhadas.",
      author: "Kelvin Oliveira (Petiana)",
      date: "2024-02-05",
      downloads: 756,
      size: "1.8 MB",
      level: "Intermediário",
    },
    {
      id: 5,
      title: "Tutorial Python: Pandas para Análise de Dados",
      type: "Code",
      category: "Tutorial",
      subject: "Python",
      description: "Guia prático para manipulação e análise de dados usando a biblioteca Pandas.",
      author: "Millene Mota (Petiano)",
      date: "2024-02-01",
      downloads: 1089,
      size: "3.2 MB",
      level: "Básico",
    },
    {
      id: 6,
      title: "Slides: Análise Multivariada",
      type: "PDF",
      category: "Slides",
      subject: "Análise Multivariada",
      description: "Apresentação sobre técnicas de análise multivariada: PCA, Análise Fatorial e Cluster.",
      author: "Prof. Ronald",
      date: "2024-01-28",
      downloads: 523,
      size: "4.1 MB",
      level: "Avançado",
    },
  ];

  const categories = ["Todos", "Apostila", "Videoaula", "Código", "Exercícios", "Tutorial", "Slides"];
  const levels = ["Todos", "Básico", "Intermediário", "Avançado"];
  const subjects = ["Todos", "Estatística Básica", "Probabilidade", "Regressão", "Inferência", "Python", "Análise Multivariada"];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "PDF": return <FileText className="h-5 w-5" />;
      case "Video": return <Video className="h-5 w-5" />;
      case "Code": return <Code className="h-5 w-5" />;
      default: return <BookOpen className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "PDF": return "bg-red-100 text-red-800";
      case "Video": return "bg-blue-100 text-blue-800";
      case "Code": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Básico": return "bg-green-100 text-green-800";
      case "Intermediário": return "bg-yellow-100 text-yellow-800";
      case "Avançado": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Materiais Didáticos
          </h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Acesse apostilas, videoaulas, códigos e outros recursos educacionais desenvolvidos pelo PET Estatística
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Buscar materiais..."
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Button variant="outline" className="w-full justify-start">
                <Filter className="h-4 w-4 mr-2" />
                Categoria
              </Button>
            </div>
            <div>
              <Button variant="outline" className="w-full justify-start">
                <Filter className="h-4 w-4 mr-2" />
                Nível
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tags */}
      <section className="py-4 bg-secondary/30 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            <span className="text-sm font-medium text-muted-foreground mr-2">Filtros rápidos:</span>
            {categories.slice(1, 4).map((category) => (
              <Badge key={category} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                {category}
              </Badge>
            ))}
            {levels.slice(1).map((level) => (
              <Badge key={level} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                {level}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Recursos Disponíveis</h2>
              <p className="text-muted-foreground">Encontrados {materials.length} materiais</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                Data ↓
              </Button>
              <Button variant="outline" size="sm">
                Downloads ↓
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((material) => (
              <Card key={material.id} className="group hover:scale-105 transition-all duration-300 shadow-soft hover:shadow-medium">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(material.type)}`}>
                        {getTypeIcon(material.type)}
                        <span>{material.type}</span>
                      </div>
                      <Badge variant="outline" className={getLevelColor(material.level)}>
                        {material.level}
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors leading-tight">
                    {material.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-3">
                    <Badge variant="secondary" className="text-xs mb-2">
                      {material.subject}
                    </Badge>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {material.description}
                    </p>
                  </div>

                  <div className="space-y-2 mb-4 text-xs text-muted-foreground">
                    <div className="flex items-center justify-between">
                      <span>Autor: {material.author}</span>
                      <span>{formatDate(material.date)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>{material.downloads} downloads</span>
                      <span>{material.size || material.duration}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 group-hover:scale-105 transition-transform">
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contribution CTA */}
      <section className="py-16 bg-gradient-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Contribua com Materiais
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Tem material didático de qualidade? Compartilhe com a comunidade acadêmica
          </p>
          <Button size="lg" asChild>
            <a href="/contato">
              <BookOpen className="mr-2 h-5 w-5" />
              Enviar Material
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Materiais;