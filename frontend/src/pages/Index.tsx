import { ArrowRight, Users, BookOpen, Calendar, Award, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";
import statsBackground from "@/assets/stats-bg.jpg";

const Index = () => {
  const stats = [
    { label: "Petianos Ativos", value: "12", icon: Users },
    { label: "Projetos Desenvolvidos", value: "15+", icon: BookOpen },
    { label: "Eventos Realizados", value: "20+", icon: Calendar },
    { label: "Anos de Excelência", value: "17", icon: Award },
  ];

  const highlights = [
    {
      title: "Pesquisa",
      description: "Desenvolvemos pesquisas de ponta em análise estatística aplicada",
      link: "/projetos",
    },
    {
      title: "Ensino",
      description: "Promovemos a excelência no ensino através de monitoria e tutoriais",
      link: "/materiais",
    },
    {
      title: "Extensão",
      description: "Conectamos a universidade com a comunidade através de projetos sociais",
      link: "/eventos",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* CAMADA DA IMAGEM */}
        {/* blur-sm aplica o desfoque. scale-105 evita bordas brancas nas laterais */}
        <div 
          className="absolute inset-0 bg-cover bg-center blur-sm scale-105"
          style={{ backgroundImage: `url(${heroImage})` }}
        />

        {/* CAMADA DO GRADIENTEEEEE */}
        <div className="absolute inset-0 bg-gradient-primary/80"></div>

        {/* CONTEÚDO */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-slide-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              PET Estatística
              <span className="block text-2xl md:text-4xl mt-2 opacity-90">
                Universidade Federal do Ceará
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto leading-relaxed">
              Desenvolvendo excelência acadêmica através de ensino, pesquisa e extensão 
              na área de Estatística desde 2009
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20" asChild>
                <Link to="/projetos">
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Nossos Projetos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20" asChild>
                <Link to="/eventos">
                  <Calendar className="mr-2 h-5 w-5" />
                  Próximos Eventos
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="text-center hover:scale-105 transition-transform duration-300 shadow-soft">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-primary mb-2">{stat.value}</h3>
                    <p className="text-muted-foreground font-medium">{stat.label}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Sobre o PET Estatística UFC
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                O Programa de Educação Tutorial (PET) em Estatística da UFC é um grupo 
                composto por estudantes de graduação que desenvolvem atividades 
                extracurriculares complementares à sua formação acadêmica.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Sob orientação de um professor tutor, promovemos a indissociabilidade 
                entre ensino, pesquisa e extensão, contribuindo para a formação de 
                estatísticos qualificados e comprometidos com a sociedade.
              </p>
              <Button size="lg" asChild>
                <Link to="/depoimentos">
                  <Users className="mr-2 h-5 w-5" />
                  Conheça Nossa Equipe
                </Link>
              </Button>
            </div>
            <div 
              className="relative h-96 bg-cover bg-center rounded-lg shadow-large"
              style={{ backgroundImage: `url(${statsBackground})` }}
            >
              <div className="absolute inset-0 bg-gradient-primary/20 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-gradient-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nossos Pilares
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Conheça as três dimensões que fundamentam nossas atividades no PET
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <Card key={index} className="group hover:scale-105 transition-all duration-300 shadow-medium hover:shadow-large">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {highlight.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {highlight.description}
                  </p>
                  <Button variant="outline" size="sm" asChild className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Link to={highlight.link}>
                      Saiba Mais
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;