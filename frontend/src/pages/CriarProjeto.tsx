// frontend/src/pages/CriarProjeto.tsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const CriarProjeto = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [fotoUrl, setFotoUrl] = useState('');
  const [category, setCategory] = useState('');
  const [year, setYear] = useState('');
  const [type, setType] = useState('');
  const [status, setStatus] = useState('');
  const [participants, setParticipants] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const participantsArray = participants.split(',').map(p => p.trim()).filter(p => p);
    const tagsArray = tags.split(',').map(t => t.trim()).filter(t => t);

    const novoProjeto = {
      title,
      description,
      fotoUrl,
      category,
      year,
      type: type || null,
      status: status || null,
      participants: participantsArray,
      tags: tagsArray,
    };

    try {
      await axios.post('http://localhost:3333/api/projetos', novoProjeto);
      alert(`Projeto "${novoProjeto.title}" criado com sucesso!`);
      navigate('/projetos');
    } catch (error) {
      console.error("Erro ao criar o projeto:", error);
      alert("Houve um erro ao criar o projeto. Verifique o console.");
    }
  };

  return (
    <div className="flex justify-center py-10">
      <Card className="w-full max-w-4xl shadow-xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Cadastrar Novo Projeto</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Coluna 1 */}
            <div className="flex flex-col gap-4">
              <div>
                <label htmlFor="title" className="block mb-1 font-medium">Título do Projeto</label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>
              <div>
                <label htmlFor="description" className="block mb-1 font-medium">Descrição</label>
                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={5} required />
              </div>
              <div>
                <label htmlFor="category" className="block mb-1 font-medium">Categoria</label>
                <Input id="category" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Ex: IA, Bioestatística" />
              </div>
              <div>
                <label htmlFor="year" className="block mb-1 font-medium">Ano</label>
                <Input id="year" value={year} onChange={(e) => setYear(e.target.value)} />
              </div>
            </div>

            {/* Coluna 2 */}
            <div className="flex flex-col gap-4">
              <div>
                <label htmlFor="type" className="block mb-1 font-medium">Tipo de Projeto</label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger><SelectValue placeholder="Selecione um tipo" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pesquisa">Pesquisa</SelectItem>
                    <SelectItem value="Ensino">Ensino</SelectItem>
                    <SelectItem value="Extensao">Extensão</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label htmlFor="status" className="block mb-1 font-medium">Status do Projeto</label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger><SelectValue placeholder="Selecione um status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Planejado">Planejado</SelectItem>
                    <SelectItem value="Ativo">Ativo</SelectItem>
                    <SelectItem value="Em_Andamento">Em Andamento</SelectItem>
                    <SelectItem value="Concluido">Concluído</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label htmlFor="participants" className="block mb-1 font-medium">Participantes</label>
                <Input id="participants" value={participants} onChange={(e) => setParticipants(e.target.value)} placeholder="Separe por vírgulas" />
              </div>
              <div>
                <label htmlFor="tags" className="block mb-1 font-medium">Tags</label>
                <Input id="tags" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Separe por vírgulas" />
              </div>
              <div>
                <label htmlFor="fotoUrl" className="block mb-1 font-medium">URL da Imagem</label>
                <Input id="fotoUrl" value={fotoUrl} onChange={(e) => setFotoUrl(e.target.value)} />
              </div>
            </div>

            <Button type="submit" className="col-span-1 md:col-span-2 mt-4">Salvar Projeto</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CriarProjeto;
