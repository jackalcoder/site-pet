import { Calendar, User, ArrowRight, Tag, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const Noticias = () => {
  const featuredNews = {
    id: 1,
    title: "PET Estatística UFC conquista 1º lugar em competição nacional de análise de dados",
    excerpt: "Equipe de petianos se destaca na Olimpíada Brasileira de Estatística com projeto inovador sobre análise de dados educacionais.",
    content: "A equipe do PET Estatística UFC conquistou o primeiro lugar na categoria universitária da Olimpíada Brasileira de Estatística, realizada pela Associação Brasileira de Estatística (ABE). O projeto vencedor, intitulado 'Análise Preditiva do Desempenho Acadêmico', utilizou técnicas avançadas de machine learning para identificar fatores que influenciam o sucesso estudantil.",
    author: "Equipe PET",
    date: "2024-03-01",
    category: "Conquista",
    image: "/api/placeholder/600/300",
    featured: true,
  };

  const news = [
    {
      id: 2,
      title: "Novo projeto de extensão beneficia mais de 200 estudantes do ensino médio",
      excerpt: "Iniciativa do PET oferece curso gratuito de estatística básica para escolas públicas de Fortaleza.",
      author: "Maria Silva",
      date: "2024-02-25",
      category: "Extensão",
      readTime: 3,
    },
    {
      id: 3,
      title: "Petiano defende dissertação sobre modelos de séries temporais",
      excerpt: "Ex-integrante do grupo apresenta trabalho sobre previsão de demanda energética no Ceará.",
      author: "João Santos",
      date: "2024-02-20",
      category: "Pesquisa",
      readTime: 5,
    },
    {
      id: 4,
      title: "PET Estatística participa da Semana de Ciência e Tecnologia da UFC",
      excerpt: "Grupo apresenta trabalhos e oferece minicurso durante evento institucional.",
      author: "Ana Costa",
      date: "2024-02-15",
      category: "Evento",
      readTime: 2,
    },
    {
      id: 5,
      title: "Parceria com empresa de tecnologia gera oportunidades de estágio",
      excerpt: "Acordo firmado entre PET e StartupTech oferece vagas exclusivas para petianos.",
      author: "Carlos Oliveira",
      date: "2024-02-10",
      category: "Parceria",
      readTime: 4,
    },
    {
      id: 6,
      title: "Publicação científica de petianos é aceita em revista internacional",
      excerpt: "Artigo sobre análise de dados de saúde pública será publicado no Journal of Applied Statistics.",
      author: "Fernanda Lima",
      date: "2024-02-05",
      category: "Publicação",
      readTime: 6,
    },
    {
      id: 7,
      title: "Workshop de R atrai mais de 100 participantes",
      excerpt: "Evento organizado pelo PET quebra recorde de inscrições e recebe elogios dos participantes.",
      author: "Pedro Rocha",
      date: "2024-01-30",
      category: "Evento",
      readTime: 3,
    },
  ];

  const categories = ["Todas", "Conquista", "Extensão", "Pesquisa", "Evento", "Parceria", "Publicação"];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Conquista": return "bg-yellow-100 text-yellow-800";
      case "Extensão": return "bg-green-100 text-green-800";
      case "Pesquisa": return "bg-blue-100 text-blue-800";
      case "Evento": return "bg-purple-100 text-purple-800";
      case "Parceria": return "bg-orange-100 text-orange-800";
      case "Publicação": return "bg-pink-100 text-pink-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Notícias
          </h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Acompanhe as últimas novidades, conquistas e atividades do PET Estatística UFC
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Buscar notícias..."
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === "Todas" ? "default" : "outline"}
                  size="sm"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured News */}
        <section className="mb-12">
          <Card className="overflow-hidden hover:scale-105 transition-all duration-300 shadow-large">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="h-64 lg:h-auto bg-gradient-primary"></div>
              <div className="p-8">
                <div className="flex items-center space-x-2 mb-4">
                  <Badge className={getCategoryColor(featuredNews.category)}>
                    {featuredNews.category}
                  </Badge>
                  <Badge variant="outline">Destaque</Badge>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 leading-tight">
                  {featuredNews.title}
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {featuredNews.excerpt}
                </p>
                <div className="flex items-center text-sm text-muted-foreground mb-6 space-x-4">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {featuredNews.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {formatDate(featuredNews.date)}
                  </div>
                </div>
                <Button size="lg">
                  Ler Notícia Completa
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </Card>
        </section>

        {/* News Grid */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-8">Outras Notícias</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((article) => (
              <Card key={article.id} className="group hover:scale-105 transition-all duration-300 shadow-soft hover:shadow-medium">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getCategoryColor(article.category)}>
                      {article.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {article.readTime} min de leitura
                    </span>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors leading-tight">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center text-xs text-muted-foreground mb-4 space-x-3">
                    <div className="flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {article.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {formatDate(article.date)}
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    Ler Mais
                    <ArrowRight className="ml-2 h-3 w-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Carregar Mais Notícias
          </Button>
        </div>
      </div>

      {/* Newsletter CTA */}
      <section className="py-16 bg-gradient-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Fique por dentro das novidades
          </h2>
          <p className="text-lg opacity-90 mb-8">
            Inscreva-se em nossa newsletter e receba as últimas notícias diretamente em seu email
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              placeholder="Seu email"
              className="flex-1 bg-white/10 border-white/20 text-white placeholder-white/70"
            />
            <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              Assinar
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Noticias;