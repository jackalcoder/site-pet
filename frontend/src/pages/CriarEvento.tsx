import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const CriarEvento = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const today = new Date().toISOString().split("T")[0];

  const [evento, setEvento] = useState({
    titulo: "",
    data: "",
    hora: "",
    local: "",
    tipo: "",
    capacidade: "",
    ministrante: "",
    descricao: "",
    status: "Inscrições Abertas"
  });

  const handleChange = (field: string, value: string) => {
    setEvento({ ...evento, [field]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (evento.data < today) {
        toast.error("A data do evento não pode ser no passado.");
        setLoading(false);
        return;
    }

    try {
      await api.post("/eventos", evento);
      toast.success("Evento criado com sucesso!");
      navigate("/admin/eventos");
    } catch (error) {
      console.error("Erro ao criar:", error);
      toast.error("Erro ao criar evento.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Criar Novo Evento</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <Label>Título</Label>
              <Input value={evento.titulo} onChange={(e) => handleChange("titulo", e.target.value)} required placeholder="Ex: Workshop de R" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Data</Label>
                <Input 
                    type="date" 
                    value={evento.data} 
                    min={today} 
                    onChange={(e) => handleChange("data", e.target.value)} 
                    required 
                />
              </div>
              <div>
                <Label>Hora</Label>
                <Input type="time" value={evento.hora} onChange={(e) => handleChange("hora", e.target.value)} required />
              </div>
            </div>

            <div>
              <Label>Local</Label>
              <Input value={evento.local} onChange={(e) => handleChange("local", e.target.value)} required placeholder="Ex: Auditório UFC" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                <Label>Tipo</Label>
                <Select onValueChange={(value) => handleChange("tipo", value)}>
                    <SelectTrigger>
                    <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                    <SelectItem value="Workshop">Workshop</SelectItem>
                    <SelectItem value="Palestra">Palestra</SelectItem>
                    <SelectItem value="Minicurso">Minicurso</SelectItem>
                    <SelectItem value="Curso">Curso</SelectItem>
                    <SelectItem value="Seminário">Seminário</SelectItem>
                    <SelectItem value="Mesa Redonda">Mesa Redonda</SelectItem>
                    </SelectContent>
                </Select>
                </div>
                <div>
                    <Label>Status</Label>
                    <Select defaultValue="Inscrições Abertas" onValueChange={(value) => handleChange("status", value)}>
                        <SelectTrigger>
                        <SelectValue placeholder="Selecione o status" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="Inscrições Abertas">Inscrições Abertas</SelectItem>
                        <SelectItem value="Em Breve">Em Breve</SelectItem>
                        <SelectItem value="Lotado">Lotado</SelectItem>
                        <SelectItem value="Encerrado">Encerrado</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label>Ministrante (Opcional)</Label>
                    <Input value={evento.ministrante} onChange={(e) => handleChange("ministrante", e.target.value)} placeholder="Ex: Prof. Dr. Silva" />
                </div>
                <div>
                    <Label>Capacidade (Vagas)</Label>
                    <Input
                        type="number"
                        value={evento.capacidade}
                        onChange={(e) => handleChange("capacidade", e.target.value)}
                        min="1"
                        required
                    />
                </div>
            </div>

            <div>
              <Label>Descrição</Label>
              <Textarea
                value={evento.descricao}
                onChange={(e) => handleChange("descricao", e.target.value)}
                rows={4}
                required
                placeholder="Detalhes sobre o evento..."
              />
            </div>

            <div className="flex gap-3 justify-end">
              <Button type="button" variant="outline" onClick={() => navigate("/admin/eventos")}>
                Cancelar
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Salvando..." : "Salvar Evento"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CriarEvento;