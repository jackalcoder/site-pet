import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Calendar, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const Contato = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "petestatisticaufc@gmail.com",
      description: "Resposta em até 24 horas",
    },
    {
      icon: Phone,
      title: "Telefone",
      content: "(85) 4002-8922",
      description: "Segunda a sexta, 8h às 17h",
    },
    {
      icon: MapPin,
      title: "Endereço",
      content: "Campus do Pici, Bloco 910",
      description: "Fortaleza - CE, 60440-900",
    },
    {
      icon: Clock,
      title: "Horários",
      content: "Segunda a sexta: 8h às 15h",
      description: "",
    },
  ];

  const socialLinks = [
    { name: "Instagram", url: "#", color: "bg-pink-500" },
    { name: "Facebook", url: "#", color: "bg-blue-600" },
    { name: "LinkedIn", url: "#", color: "bg-blue-700" },
    { name: "Twitter", url: "#", color: "bg-blue-400" },
  ];

  const team = [
    {
      name: "Prof. Dr. Ronald Targino",
      role: "Tutor do PET",
      email: "rtargino@ufc.br",
      photo: "/api/placeholder/100/100",
    },
    {
      name: "Luís Miguel Frazão de Sousa",
      role: "PETiano",
      email: "luis.miguel@alu.ufc.br",
      photo: "/api/placeholder/100/100",
    },
    {
      name: "Ingryd França Sena de Melo",
      role: "PETiana",
      email: "ingryd.franca@alu.ufc.br",
      photo: "/api/placeholder/100/100",
    },
    {
      name: "Kevin Evanilson de Oliveira Lima",
      role: "PETiano",
      email: "kevin.evanilson@alu.ufc.br",
      photo: "/api/placeholder/100/100",
    },
    {
      name: "Sara Martins de Oliveira",
      role: "PETiana",
      email: "sara.martins@alu.ufc.br",
      photo: "/api/placeholder/100/100",
    },
    {
      name: "Nayla Moraes Ferreira",
      role: "PETiana",
      email: "nayla.moraes@alu.ufc.br",
      photo: "/api/placeholder/100/100",
    },
    {
      name: "Antônia Millene Mota da Cunha Martins",
      role: "PETiana",
      email: "antonia.millene@alu.ufc.br",
      photo: "/api/placeholder/100/100",
    },
    {
      name: "Eduardo Pontes de Vasconcelos",
      role: "PETiano",
      email: "eduardo.pontes@alu.ufc.br",
      photo: "/api/placeholder/100/100",
    },
    {
      name: "Guilherme Ferreira Santos",
      role: "PETiano",
      email: "guilherme.ferreira@alu.ufc.br",
      photo: "/api/placeholder/100/100",
    },
    {
      name: "Clayton Coelho Brito",
      role: "PETiano",
      email: "clayton.coelho@alu.ufc.br",
      photo: "/api/placeholder/100/100",
    },
    {
      name: "Victor Madeiro de Souza",
      role: "PETiano",
      email: "victor.madeiro@alu.ufc.br",
      photo: "/api/placeholder/100/100",
    },
    {
      name: "Lucas Gomes Ferreira",
      role: "PETiano",
      email: "lucas.gomes@alu.ufc.br",
      photo: "/api/placeholder/100/100",
    },
    {
      name: "Andre Angelo de Souza Brasileiro",
      role: "PETiano",
      email: "andre.angelo@alu.ufc.br",
      photo: "/api/placeholder/100/100",
    },
    {
      name: "Gualberto Segundo Agamez Montalvo",
      role: "Tutor",
      email: "gsagamez@dema.ufc.br",
      photo: "/api/placeholder/100/100",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="py-20 bg-gradient-hero text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Entre em Contato
          </h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Estamos sempre prontos para esclarecer dúvidas, receber sugestões e estabelecer parcerias
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <Card className="shadow-medium h-full flex flex-col">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <MessageCircle className="h-6 w-6 mr-2 text-primary" />
                  Envie sua mensagem
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 flex-1 flex flex-col">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Nome completo</Label>
                    <Input id="name" placeholder="Seu nome" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="seu@email.com" className="mt-1" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Telefone (opcional)</Label>
                    <Input id="phone" placeholder="(85) 99999-9999" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="subject">Assunto</Label>
                    <Input id="subject" placeholder="Assunto da mensagem" className="mt-1" />
                  </div>
                </div>

                <div className="flex-1">
                  <Label htmlFor="message">Mensagem</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Escreva sua mensagem aqui..." 
                    className="mt-1 min-h-32 h-full"
                  />
                </div>
                <p></p>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="newsletter" className="rounded" />
                  <Label htmlFor="newsletter" className="text-sm">
                    Desejo receber notificações sobre eventos e atividades do PET
                  </Label>
                </div>

                <Button size="lg" className="w-full md:w-auto mt-auto">
                  <Send className="h-4 w-4 mr-2" />
                  Enviar Mensagem
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6 flex flex-col h-full">
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle>Informações de Contato</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{info.title}</h3>
                        <p className="text-foreground">{info.content}</p>
                        <p className="text-sm text-muted-foreground">{info.description}</p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="shadow-medium flex-1 flex flex-col justify-center">
              <CardHeader>
                <CardTitle>Redes Sociais</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((social, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="justify-start hover:scale-105 transition-transform"
                      asChild
                    >
                      <a href={social.url} target="_blank" rel="noopener noreferrer">
                        <div className={`w-4 h-4 rounded-full ${social.color} mr-2`}></div>
                        {social.name}
                      </a>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
            Nossa Equipe
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:scale-105 transition-all duration-300 shadow-soft hover:shadow-medium">
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                    {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-muted-foreground mb-3">
                    {member.role}
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <a href={`mailto:${member.email}`}>
                      <Mail className="h-3 w-3 mr-1" />
                      Contatar
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="text-center">Como Chegar</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-secondary rounded-lg h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Campus do Pici - UFC
                  </h3>
                  <p className="text-muted-foreground">
                    Bloco 910 - Departamento de Estatística
                  </p>
                  <Button variant="outline" className="mt-4">
                    Ver no Google Maps
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Contato;