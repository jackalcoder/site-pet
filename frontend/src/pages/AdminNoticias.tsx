import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

interface INoticia {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
}

const AdminNoticias = () => {
  const navigate = useNavigate();
  const [noticias, setNoticias] = useState<INoticia[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNoticias = async () => {
    try {
      const response = await api.get("/noticias");
      setNoticias(response.data);
    } catch (error) {
      toast.error("Erro ao carregar notícias.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNoticias();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir esta notícia?")) return;
    try {
      await api.delete(`/noticias/${id}`);
      setNoticias((prev) => prev.filter((n) => n.id !== id));
      toast.success("Notícia excluída.");
    } catch (error) {
      toast.error("Erro ao excluir.");
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-2xl font-bold">Gerenciar Notícias</CardTitle>
          <Button onClick={() => navigate("/admin/criar-noticia")}>
            <Plus className="mr-2 h-4 w-4" /> Nova Notícia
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
                  <TableHead>Categoria</TableHead>
                  <TableHead>Autor</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {noticias.map((news) => (
                  <TableRow key={news.id}>
                    <TableCell className="font-medium">{news.title}</TableCell>
                    <TableCell><Badge variant="outline">{news.category}</Badge></TableCell>
                    <TableCell>{news.author}</TableCell>
                    <TableCell>{new Date(news.date).toLocaleDateString()}</TableCell>
                    <TableCell className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link to={`/admin/editar-noticia/${news.id}`}>
                            <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => handleDelete(news.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminNoticias;