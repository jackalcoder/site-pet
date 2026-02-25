import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface IProject {
  id: string;
  title: string;
  description: string;
  year?: string;
  status?: string;
  type?: string;
}

const AdminProjetos = () => {
  const [projects, setProjects] = useState<IProject[]>([]);

  const fetchProjects = async () => {
    try {
      const response = await api.get("/projetos");
      setProjects(response.data);
    } catch (error) {
      console.error("Erro ao buscar projetos:", error);
      toast.error("Erro ao carregar projetos.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este projeto?")) return;
    
    try {
      await api.delete(`/projetos/${id}`);
      
      setProjects((prev) => prev.filter((p) => p.id !== id));
      toast.success("Projeto excluído com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir projeto:", error);
      toast.error("Erro ao excluir. Você tem permissão?");
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Gerenciar Projetos</h1>
        <Button asChild>
          <Link to="/admin/criar-projeto">+ Novo Projeto</Link>
        </Button>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden border">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipo</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ano</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {projects.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-medium">{p.title}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{p.type || "-"}</td>
                <td className="px-4 py-3">
                  <Badge variant="outline">{p.status || "-"}</Badge>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{p.year || "-"}</td>
                <td className="px-4 py-3 flex gap-2 justify-end">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(p.id)}
                  >
                    Excluir
                  </Button>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
                <tr>
                    <td colSpan={5} className="text-center py-8 text-muted-foreground">
                        Nenhum projeto encontrado.
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProjetos;