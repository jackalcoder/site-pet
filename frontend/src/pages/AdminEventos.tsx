import { useEffect, useState } from "react";
import { api } from "@/lib/api"; 
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Pencil, Trash2, Download } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

interface Evento {
  id: string;
  nome: string;
  data: string;
  tipo: string;
  local: string;
  status: string;
  horario: string;
}

const AdminEventos = () => {
  const navigate = useNavigate();
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEventos = async () => {
    try {
      const response = await api.get("/eventos");
      setEventos(response.data);
    } catch (error) {
      console.error("Erro ao buscar eventos:", error);
      toast.error("Erro ao carregar lista de eventos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEventos();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este evento?")) return;

    try {
      await api.delete(`/eventos/${id}`);
      setEventos((prev) => prev.filter((evento) => evento.id !== id));
      toast.success("Evento excluído com sucesso!");
    } catch (error) {
      console.error("Erro ao deletar:", error);
      toast.error("Erro ao excluir evento.");
    }
  };

  const handleDownloadInscritos = async (eventoId: string, eventoNome: string) => {
    try {
      toast.info("Gerando planilha...");
      const response = await api.get(`/eventos/${eventoId}/inscritos`);
      const inscritos = response.data;

      if (inscritos.length === 0) {
        toast.warning("Ainda não há inscritos neste evento.");
        return;
      }

      const headers = ["Nome,Email,Tipo,Data Inscrição\n"];
      
      const rows = inscritos.map((i: any) => 
        `"${i.nome}","${i.email}","${i.tipo}","${new Date(i.createdAt).toLocaleDateString()}"`
      );
      
      const csvContent = headers.concat(rows).join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `inscritos_${eventoNome.replace(/\s+/g, '_')}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("Planilha baixada com sucesso!");
    } catch (error) {
      console.error("Erro no download:", error);
      toast.error("Erro ao baixar lista de inscritos.");
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR");
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <Card className="shadow-soft">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-2xl font-bold">Gerenciar Eventos</CardTitle>
          <Button onClick={() => navigate("/admin/criar-evento")}>
            <Plus className="mr-2 h-4 w-4" />
            Novo Evento
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-4">Carregando...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Título</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Hora</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Local</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {eventos.map((evento) => (
                  <TableRow key={evento.id}>
                    <TableCell className="font-medium">{evento.nome}</TableCell>
                    <TableCell>{formatDate(evento.data)}</TableCell>
                    <TableCell>{evento.horario}</TableCell>
                    <TableCell>{evento.tipo}</TableCell>
                    <TableCell>{evento.local}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{evento.status}</Badge>
                    </TableCell>
                    
                    <TableCell className="flex justify-end gap-2">
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        title="Baixar Lista de Presença"
                        onClick={() => handleDownloadInscritos(evento.id, evento.nome)}
                      >
                        <Download className="h-4 w-4" />
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                      >
                        <Link to={`/admin/editar-evento/${evento.id}`}>
                            <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>

                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(evento.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                
                {eventos.length === 0 && (
                    <TableRow>
                        <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                            Nenhum evento encontrado. Crie um novo para começar.
                        </TableCell>
                    </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminEventos;