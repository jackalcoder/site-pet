import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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
      const response = await axios.get("http://localhost:3333/api/projetos");
      setProjects(response.data);
    } catch (error) {
      console.error("Erro ao buscar projetos:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este projeto?")) return;
    try {
      await axios.delete(`http://localhost:3333/api/projetos/${id}`);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      alert("Projeto excluído com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir projeto:", error);
      alert("Erro ao excluir projeto.");
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Área de Projetos</h1>
        <Button asChild>
          <Link to="/admin/criar-projeto">+ Novo Projeto</Link>
        </Button>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
                Título
              </th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
                Tipo
              </th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
                Status
              </th>
              <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
                Ano
              </th>
              <th className="px-4 py-2 text-right text-sm font-semibold text-gray-700">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {projects.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-4 py-2">{p.title}</td>
                <td className="px-4 py-2">{p.type || "-"}</td>
                <td className="px-4 py-2">
                  <Badge>{p.status || "-"}</Badge>
                </td>
                <td className="px-4 py-2">{p.year || "-"}</td>
                <td className="px-4 py-2 flex gap-2 justify-end">
                  <Button asChild variant="outline" size="sm">
                    <Link to={`/admin/editar-projeto/${p.id}`}>Editar</Link>
                  </Button>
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
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProjetos;
