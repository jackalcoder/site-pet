import React, { useState } from 'react';
import { api } from '@/lib/api';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { ImagePlus, X } from "lucide-react";

const CriarProjeto = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    year: new Date().getFullYear().toString(),
    type: '',
    status: '',
    participants: '',
    tags: ''
  });

  const [images, setImages] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSelectChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImages(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);

    const participantsArray = formData.participants.split(',').map(p => p.trim()).filter(p => p);
    const tagsArray = formData.tags.split(',').map(t => t.trim()).filter(t => t);

    const novoProjeto = {
      ...formData,
      participants: participantsArray,
      tags: tagsArray,
      type: formData.type || null, 
      status: formData.status || null,
      images: images
    };

    try {
      await api.post('/projetos', novoProjeto);
      toast.success("Projeto criado com sucesso!");
      navigate('/projetos');
    } catch (error) {
      console.error("Erro:", error);
      toast.error("Erro ao criar projeto. As imagens podem ser muito grandes.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center py-10 px-4">
      <Card className="w-full max-w-4xl shadow-xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Cadastrar Novo Projeto</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <div>
                        <label htmlFor="title" className="block mb-1 font-medium text-sm">Título do Projeto *</label>
                        <Input id="title" value={formData.title} onChange={handleChange} required placeholder="Ex: Análise de Dados da UFC" />
                    </div>
                    <div>
                        <label htmlFor="category" className="block mb-1 font-medium text-sm">Categoria</label>
                        <Input id="category" value={formData.category} onChange={handleChange} placeholder="Ex: IA, Bioestatística" />
                    </div>
                    <div>
                        <label htmlFor="year" className="block mb-1 font-medium text-sm">Ano</label>
                        <Input id="year" value={formData.year} onChange={handleChange} />
                    </div>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block mb-1 font-medium text-sm">Tipo de Projeto</label>
                        <Select value={formData.type} onValueChange={(val) => handleSelectChange('type', val)}>
                        <SelectTrigger><SelectValue placeholder="Selecione um tipo" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="pesquisa">Pesquisa</SelectItem>
                            <SelectItem value="ensino">Ensino</SelectItem>
                            <SelectItem value="extensao">Extensão</SelectItem>
                        </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <label className="block mb-1 font-medium text-sm">Status</label>
                        <Select value={formData.status} onValueChange={(val) => handleSelectChange('status', val)}>
                        <SelectTrigger><SelectValue placeholder="Selecione o status" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Planejado">Planejado</SelectItem>
                            <SelectItem value="Ativo">Ativo</SelectItem>
                            <SelectItem value="Em_Andamento">Em Andamento</SelectItem>
                            <SelectItem value="Concluido">Concluído</SelectItem>
                        </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>

            <div className="space-y-4 border-t pt-4">
                <h3 className="font-semibold text-lg">Conteúdo do Projeto</h3>
                
                <div>
                    <label htmlFor="description" className="block mb-1 font-medium text-sm">Descrição Detalhada</label>
                    <span className="sr-only">Descrição</span>
                    <Textarea 
                        id="description" 
                        value={formData.description} 
                        onChange={handleChange} 
                        rows={8} 
                        placeholder="Descreva o projeto, objetivos e resultados..." 
                        className="bg-secondary/10"
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium text-sm">Galeria de Imagens</label>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        {images.map((img, index) => (
                            <div key={index} className="relative group aspect-square rounded-lg overflow-hidden border bg-gray-100">
                                <img src={img} alt={`Preview ${index}`} className="w-full h-full object-cover" />
                                <button
                                    type="button"
                                    onClick={() => removeImage(index)}
                                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        ))}
                        
                        <label className="flex flex-col items-center justify-center aspect-square border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-secondary/20 transition-colors">
                            <ImagePlus className="h-8 w-8 text-gray-400" />
                            <span className="text-xs text-gray-500 mt-2">Adicionar Foto</span>
                            <input 
                                type="file" 
                                accept="image/*" 
                                multiple 
                                className="hidden" 
                                onChange={handleImageUpload} 
                            />
                        </label>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        Dica: A primeira imagem será usada como capa na lista de projetos.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-4">
                <div>
                    <label htmlFor="participants" className="block mb-1 font-medium text-sm">Participantes</label>
                    <Input id="participants" value={formData.participants} onChange={handleChange} placeholder="Separe por vírgulas" />
                </div>
                <div>
                    <label htmlFor="tags" className="block mb-1 font-medium text-sm">Tags</label>
                    <Input id="tags" value={formData.tags} onChange={handleChange} placeholder="Ex: Python, R, Dados" />
                </div>
            </div>

            <Button type="submit" className="w-full mt-6" size="lg" disabled={loading}>
              {loading ? "Salvando Projeto..." : "Publicar Projeto"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CriarProjeto;