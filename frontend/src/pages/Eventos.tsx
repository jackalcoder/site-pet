import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Calendar, Clock, MapPin, Users, Bell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface EventoData {
  id: string;
  nome: string;
  descricao: string;
  data: string;
  horario: string;
  local: string;
  tipo: string;
  ministrante: string;
  vagasTotais: number;
  status: string;
}

const Eventos = () => {
  const [events, setEvents] = useState<EventoData[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedEvent, setSelectedEvent] = useState<EventoData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  
  const [formData, setFormData] = useState({ nome: "", email: "", tipo: "" });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await api.get("/eventos");
      setEvents(response.data);
    } catch (error) {
      console.error("Erro:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (event: EventoData) => {
    setSelectedEvent(event);
    setFormData({ nome: "", email: "", tipo: "" });
    setIsModalOpen(true);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) return;
    setFormLoading(true);

    try {
      await api.post("/inscricoes", {
        ...formData,
        eventoId: selectedEvent.id
      });
      
      toast.success(`Inscrição confirmada para ${selectedEvent.nome}!`);
      setIsModalOpen(false);
    } catch (error: any) {
      const msg = error.response?.data?.message || "Erro ao realizar inscrição.";
      toast.error(msg);
    } finally {
      setFormLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Inscrições Abertas": return "bg-green-100 text-green-800";
      case "Lotado": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) return <div className="text-center py-20">Carregando eventos...</div>;

  return (
    <div className="min-h-screen bg-background">
      {/* Header e Lista de Eventos */}
      <section className="py-20 bg-gradient-hero text-white text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Eventos</h1>
          <p className="mb-8 opacity-90">Inscreva-se em nossas atividades.</p>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {events.map((event) => (
                <Card key={event.id} className="hover:shadow-lg transition-all">
                    <CardHeader>
                        <div className="flex justify-between mb-2">
                            <Badge variant="secondary">{event.tipo}</Badge>
                            <Badge className={getStatusColor(event.status)} variant="outline">{event.status}</Badge>
                        </div>
                        <CardTitle>{event.nome}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2 text-sm text-muted-foreground mb-4">
                            <div className="flex items-center"><Calendar className="mr-2 h-4 w-4"/> {new Date(event.data).toLocaleDateString()}</div>
                            <div className="flex items-center"><MapPin className="mr-2 h-4 w-4"/> {event.local}</div>
                        </div>
                        <Button 
                            className="w-full" 
                            disabled={event.status === "Lotado" || event.status === "Encerrado"}
                            onClick={() => handleOpenModal(event)}
                        >
                            {event.status === "Lotado" ? "Esgotado" : "Inscrever-se"}
                        </Button>
                    </CardContent>
                </Card>
            ))}
          </div>
      </section>

      {/*MODAL DE INSCRIÇÃO*/}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Inscrição</DialogTitle>
            <DialogDescription>
              Você está se inscrevendo para: <strong>{selectedEvent?.nome}</strong>
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubscribe} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Nome Completo</Label>
              <Input 
                required 
                placeholder="Digite seu nome" 
                value={formData.nome}
                onChange={(e) => setFormData({...formData, nome: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>E-mail</Label>
              <Input 
                required 
                type="email" 
                placeholder="seu@email.com" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>Vínculo</Label>
              <Select required onValueChange={(val) => setFormData({...formData, tipo: val})}>
                <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                <SelectContent>
                    <SelectItem value="Estudante da UFC">Estudante UFC</SelectItem>
                    <SelectItem value="Estudante externo">Estudante Externo</SelectItem>
                    <SelectItem value="Professor">Professor</SelectItem>
                    <SelectItem value="Comunidade">Comunidade</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full" disabled={formLoading}>
                {formLoading ? "Enviando..." : "Confirmar Inscrição"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

    </div>
  );
};

export default Eventos;