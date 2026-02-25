import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const EditarEvento = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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
    status: ""
  });

  useEffect(() => {
    const fetchEvento = async () => {
      try {
        const response = await api.get(`/eventos/${id}`);
        const data = response.data;
        const formattedDate = data.data ? new Date(data.data).toISOString().split('T')[0] : "";

        setEvento({
          titulo: data.nome,
          data: formattedDate,
          hora: data.horario,
          local: data.local,
          tipo: data.tipo,
          capacidade: data.vagasTotais.toString(),
          ministrante: data.ministrante || "",
          descricao: data.descricao,
          status: data.status
        });
      } catch (error) {
        console.error("Erro ao carregar evento:", error);
        toast.error("Erro ao buscar dados do evento.");
        navigate("/admin/eventos");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchEvento();
  }, [id, navigate]);

  const handleChange = (field: string, value: string) => {
    setEvento({ ...evento, [field]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    if (evento.data < today) {
        toast.error("A data do evento não pode ser no passado.");
        setSaving(false);
        return;
    }

    try {
      await api.put(`/eventos/${id}`, evento);
      toast.success("Evento atualizado com sucesso!");
      navigate("/admin/eventos");
    } catch (error) {
      console.error("Erro ao atualizar:", error);
      toast.error("Erro ao salvar alterações.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-10">Carregando dados...</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Editar Evento</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <Label>Título</Label>
              <Input value={evento.titulo} onChange={(e) => handleChange("titulo", e.target.value)} required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Data</Label>
                {/* ADICIONADO MIN={today} */}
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

            {/*Continuação*/}
            <div>
              <Label>Local</Label>
              <Input value={evento.local} onChange={(e) => handleChange("local", e.target.value)} required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label>Tipo</Label>
                    <Select value={evento.tipo} onValueChange={(value) => handleChange("tipo", value)}>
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
                    <Select value={evento.status} onValueChange={(value) => handleChange("status", value)}>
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
                    <Input value={evento.ministrante} onChange={(e) => handleChange("ministrante", e.target.value)} />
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
              />
            </div>

            <div className="flex gap-3 justify-end">
              <Button type="button" variant="outline" onClick={() => navigate("/admin/eventos")}>
                Cancelar
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "Salvando..." : "Salvar Alterações"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default EditarEvento;