import { Calendar, Clock, MapPin, Users, ExternalLink, Bell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const Eventos = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: "Workshop de Análise Multivariada",
      date: "2024-03-15",
      time: "14:00",
      location: "Laboratório de Informática - Bloco 910",
      type: "Workshop",
      description: "Introdução às técnicas de análise multivariada usando R e Python",
      instructor: "Prof. Dr. Carlos Silva",
      capacity: 30,
      registered: 18,
      status: "Inscrições Abertas",
    },
    {
      id: 2,
      title: "Palestra: Estatística na Era dos Big Data",
      date: "2024-03-20",
      time: "16:00",
      location: "Auditório Central - Campus Pici",
      type: "Palestra",
      description: "Como a estatística se adapta aos desafios dos grandes volumes de dados",
      instructor: "Dra. Maria Fernanda Costa",
      capacity: 100,
      registered: 67,
      status: "Inscrições Abertas",
    },
    {
      id: 3,
      title: "Minicurso de Visualização de Dados",
      date: "2024-03-25",
      time: "09:00",
      location: "Sala de Aula - Bloco 910",
      type: "Minicurso",
      description: "Criação de gráficos eficazes usando ggplot2 e outras ferramentas",
      instructor: "Equipe PET Estatística",
      capacity: 25,
      registered: 25,
      status: "Lotado",
    },
  ];

  const pastEvents = [
    {
      id: 4,
      title: "Seminário de Estatística Aplicada",
      date: "2024-02-10",
      type: "Seminário",
      participants: 85,
      description: "Apresentação de trabalhos de iniciação científica e projetos de extensão",
    },
    {
      id: 5,
      title: "Curso de R para Iniciantes",
      date: "2024-01-20",
      type: "Curso",
      participants: 40,
      description: "Introdução à linguagem R para análise estatística",
    },
    {
      id: 6,
      title: "Mesa Redonda: Carreira em Estatística",
      date: "2023-12-05",
      type: "Mesa Redonda",
      participants: 120,
      description: "Discussão sobre oportunidades de carreira para estatísticos",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Inscrições Abertas": return "bg-green-100 text-green-800";
      case "Lotado": return "bg-red-100 text-red-800";
      case "Em Breve": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Workshop": return "bg-purple-100 text-purple-800";
      case "Palestra": return "bg-blue-100 text-blue-800";
      case "Minicurso": return "bg-green-100 text-green-800";
      case "Seminário": return "bg-orange-100 text-orange-800";
      case "Curso": return "bg-indigo-100 text-indigo-800";
      case "Mesa Redonda": return "bg-pink-100 text-pink-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      weekday: 'long',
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
            Eventos
          </h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto mb-8">
            Participe de nossos workshops, palestras e minicursos para aprimorar seus conhecimentos em Estatística
          </p>
          <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
            <Bell className="mr-2 h-5 w-5" />
            Receber Notificações de Eventos
          </Button>
          <Link to="/admin/eventos">
            <Button size="lg" variant="secondary" className="ml-4">
              Área de Eventos
            </Button>
          </Link>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">Próximos Eventos</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="group hover:scale-105 transition-all duration-300 shadow-soft hover:shadow-medium">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getTypeColor(event.type)}>
                      {event.type}
                    </Badge>
                    <Badge variant="outline" className={getStatusColor(event.status)}>
                      {event.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {event.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-2" />
                      {formatDate(event.date)}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-2" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-2" />
                      {event.location}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="h-4 w-4 mr-2" />
                      {event.registered}/{event.capacity} inscritos
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {event.description}
                  </p>

                  <div className="mb-4">
                    <p className="text-sm font-medium text-foreground">
                      Ministrante: {event.instructor}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="w-full bg-secondary rounded-full h-2 mr-3">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                      ></div>
                    </div>
                    <Button 
                      size="sm" 
                      disabled={event.status === "Lotado"}
                      className="group-hover:scale-105 transition-transform"
                    >
                      {event.status === "Lotado" ? "Lotado" : "Inscrever-se"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-12 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">Eventos Realizados</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEvents.map((event) => (
              <Card key={event.id} className="hover:scale-105 transition-all duration-300 shadow-soft hover:shadow-medium">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getTypeColor(event.type)}>
                      {event.type}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {formatDate(event.date)}
                    </span>
                  </div>
                  <CardTitle className="text-lg">
                    {event.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {event.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="h-4 w-4 mr-2" />
                      {event.participants} participantes
                    </div>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Materiais
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Event Calendar CTA */}
      <section className="py-16 bg-gradient-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Não perca nenhum evento!
          </h2>
          <p className="text-lg opacity-90 mb-8">
            Adicione nossos eventos ao seu calendário e receba lembretes automáticos
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <Calendar className="mr-2 h-5 w-5" />
              Sincronizar Calendário
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <Bell className="mr-2 h-5 w-5" />
              Ativar Notificações
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Eventos;