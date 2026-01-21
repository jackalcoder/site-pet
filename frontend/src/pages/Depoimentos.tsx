import { Quote, Star, ChevronLeft, ChevronRight, Linkedin, Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

const Depoimentos = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Ana Beatriz Silva",
      role: "Ex-Petiana (2019-2023)",
      currentPosition: "Analista de Dados - Google",
      photo: "/api/placeholder/150/150",
      content: "O PET Estatística foi fundamental na minha formação. As atividades de pesquisa e extensão me prepararam não só tecnicamente, mas também me deram confiança para enfrentar desafios complexos. Hoje, trabalhando no Google, posso ver como os projetos que desenvolvi no PET me diferenciaram no mercado de trabalho.",
      rating: 5,
      year: "Formada em 2023",
      skills: ["Machine Learning", "Python", "R", "Big Data"],
    },
    {
      id: 2,
      name: "Carlos Eduardo Santos",
      role: "Petiano Atual",
      currentPosition: "Graduando em Estatística - 6º semestre",
      photo: "/api/placeholder/150/150",
      content: "Estar no PET tem sido uma experiência transformadora. A troca de conhecimentos com colegas e professores, somada às oportunidades de apresentar trabalhos em congressos, tem acelerado muito meu desenvolvimento acadêmico. Recomendo a todos que tenham interesse em pesquisa e extensão.",
      rating: 5,
      year: "Membro desde 2022",
      skills: ["Estatística Inferencial", "R", "Pesquisa", "Ensino"],
    },
    {
      id: 3,
      name: "Maria Fernanda Costa",
      role: "Ex-Petiana (2017-2021)",
      currentPosition: "Doutoranda em Estatística - USP",
      photo: "/api/placeholder/150/150",
      content: "O PET me proporcionou uma base sólida para seguir na carreira acadêmica. Os projetos de pesquisa que desenvolvi me abriram portas para o mestrado e doutorado. Além disso, as habilidades de comunicação que desenvolvi nas atividades de extensão são essenciais na minha vida acadêmica hoje.",
      rating: 5,
      year: "Formada em 2021",
      skills: ["Pesquisa Acadêmica", "Séries Temporais", "Econometria"],
    },
    {
      id: 4,
      name: "João Pedro Almeida",
      role: "Ex-Petiano (2018-2022)",
      currentPosition: "Estatístico - Banco Central do Brasil",
      photo: "/api/placeholder/150/150",
      content: "A experiência no PET foi decisiva para minha aprovação no concurso do Banco Central. Os projetos multidisciplinares me deram uma visão ampla da aplicação da estatística em diferentes áreas. A metodologia de trabalho em equipe e a disciplina adquirida foram fundamentais.",
      rating: 5,
      year: "Formado em 2022",
      skills: ["Econometria", "Análise de Risco", "SAS", "SQL"],
    },
    {
      id: 5,
      name: "Juliana Rocha Lima",
      role: "Petiana Atual",
      currentPosition: "Graduanda em Estatística - 4º semestre",
      photo: "/api/placeholder/150/150",
      content: "Como petiana, tenho a oportunidade de participar de projetos que vão muito além da sala de aula. O contato direto com a comunidade através dos projetos de extensão me mostrou o impacto social que a estatística pode ter. Cada dia no PET é uma nova oportunidade de aprender.",
      rating: 5,
      year: "Membro desde 2023",
      skills: ["Estatística Social", "Extensão", "Python"],
    },
    {
      id: 6,
      name: "Roberto Silva Moura",
      role: "Ex-Petiano (2015-2019)",
      currentPosition: "Data Scientist - iFood",
      photo: "/api/placeholder/150/150",
      content: "O PET me ensinou a pensar de forma crítica e a resolver problemas complexos. As apresentações constantes desenvolveram minha comunicação, habilidade essencial para um cientista de dados. Hoje, lidero uma equipe no iFood e posso ver como a formação no PET foi crucial para isso.",
      rating: 5,
      year: "Formado em 2019",
      skills: ["Data Science", "Machine Learning", "Liderança"],
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const stats = [
    { label: "Ex-Petianos Formados", value: "150+" },
    { label: "Taxa de Empregabilidade", value: "98%" },
    { label: "Aprovações em Pós-Graduação", value: "75%" },
    { label: "Média de Satisfação", value: "4.9/5" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Depoimentos
          </h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Conheça as experiências e conquistas de petianos e ex-petianos do PET Estatística UFC
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial Carousel */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Histórias de Sucesso
            </h2>
            <p className="text-lg text-muted-foreground">
              Veja como o PET transformou a trajetória dos nossos membros
            </p>
          </div>

          <div className="relative">
            <Card className="shadow-large">
              <CardContent className="p-8 md:p-12">
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  {/* Photo */}
                  <div className="flex-shrink-0">
                    <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-primary rounded-full flex items-center justify-center text-white text-4xl font-bold">
                      {testimonials[currentTestimonial].name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 text-center lg:text-left">
                    <Quote className="h-8 w-8 text-primary mb-4 mx-auto lg:mx-0" />
                    <p className="text-lg md:text-xl text-foreground leading-relaxed mb-6 italic">
                      "{testimonials[currentTestimonial].content}"
                    </p>
                    
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-foreground">
                        {testimonials[currentTestimonial].name}
                      </h3>
                      <p className="text-muted-foreground">
                        {testimonials[currentTestimonial].currentPosition}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {testimonials[currentTestimonial].year}
                      </p>
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-4">
                      {testimonials[currentTestimonial].skills.map((skill, index) => (
                        <Badge key={index} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {/* Rating */}
                    <div className="flex justify-center lg:justify-start">
                      {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12">
              <Button
                variant="outline"
                size="icon"
                className="rounded-full shadow-medium hover:scale-110 transition-transform"
                onClick={prevTestimonial}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12">
              <Button
                variant="outline"
                size="icon"
                className="rounded-full shadow-medium hover:scale-110 transition-transform"
                onClick={nextTestimonial}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-primary' : 'bg-border'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            Todos os Depoimentos
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="group hover:scale-105 transition-all duration-300 shadow-soft hover:shadow-medium">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold mr-3">
                      {testimonial.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    "{testimonial.content.substring(0, 150)}..."
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <Button variant="ghost" size="sm">
                      Ler Mais
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Faça Parte Desta História
          </h2>
          <p className="text-lg opacity-90 mb-8">
            Interessado em participar do PET Estatística? Entre em contato e saiba mais sobre o processo seletivo
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20" asChild>
              <a href="/contato">
                <Mail className="mr-2 h-5 w-5" />
                Fale Conosco
              </a>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <Linkedin className="mr-2 h-5 w-5" />
              Conectar no LinkedIn
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Depoimentos;