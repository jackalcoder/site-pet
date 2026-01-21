import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Evento {
  id: number;
  titulo: string;
  data: string;
  tipo: string;
  local: string;
  status: string;
}

const AdminEventos = () => {
  const navigate = useNavigate();

  // Mock inicial — você pode integrar com backend futuramente
  const [eventos, setEventos] = useState<Evento[]>([
    { id: 1, titulo: "Workshop de Análise Multivariada", data: "2024-03-15", tipo: "Workshop", local: "Bloco 910", status: "Inscrições Abertas" },
    { id: 2, titulo: "Palestra: Estatística na Era dos Big Data", data: "2024-03-20", tipo: "Palestra", local: "Auditório Central", status: "Inscrições Abertas" },
    { id: 3, titulo: "Minicurso de Visualização de Dados", data: "2024-03-25", tipo: "Minicurso", local: "Sala de Aula - Bloco 910", status: "Lotado" },
  ]);

  const handleDelete = (id: number) => {
    setEventos(eventos.filter((evento) => evento.id !== id));
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <Card className="shadow-soft">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-2xl font-bold">Gerenciar Eventos</CardTitle>
          <Button onClick={() => navigate("/admin/criar-evento")}>
            <Plus className="mr-2 h-4 w-4" />
            Novo Evento
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Título</TableHead>
                <TableHead>Data</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Local</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {eventos.map((evento) => (
                <TableRow key={evento.id}>
                  <TableCell>{evento.titulo}</TableCell>
                  <TableCell>{evento.data}</TableCell>
                  <TableCell>{evento.tipo}</TableCell>
                  <TableCell>{evento.local}</TableCell>
                  <TableCell>{evento.status}</TableCell>
                  <TableCell className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(`/admin/editar-evento/${evento.id}`)}
                    >
                      <Pencil className="h-4 w-4" />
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
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminEventos;
