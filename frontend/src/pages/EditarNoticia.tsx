import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import { useNavigate, useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { ImagePlus, X } from "lucide-react";

const EditarNoticia = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: "", 
    excerpt: "", 
    description: "",
    author: "", 
    category: "", 
    date: ""
  });

  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    const fetchNoticia = async () => {
      try {
        const res = await api.get(`/noticias/${id}`);
        const data = res.data;
        
        const formattedDate = data.date ? new Date(data.date).toISOString().split('T')[0] : "";
        
        setFormData({
            title: data.title,
            excerpt: data.excerpt,
            description: data.description,
            author: data.author,
            category: data.category,
            date: formattedDate
        });
        
        if (data.images) setImages(data.images);

      } catch (error) {
        toast.error("Erro ao carregar notícia.");
        navigate("/admin/noticias");
      } finally {
        setLoading(false);
      }
    };
    fetchNoticia();
  }, [id, navigate]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          if (reader.result) {
             setImages(prev => [...prev, reader.result as string]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put(`/noticias/${id}`, {
        ...formData,
        images: images
      });
      toast.success("Notícia atualizada!");
      navigate("/admin/noticias");
    } catch (error) {
      toast.error("Erro ao salvar.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-10">Carregando...</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Card>
        <CardHeader><CardTitle>Editar Notícia</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid md:grid-cols-2 gap-4">
               <div>
                 <Label>Título</Label>
                 <Input value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
               </div>
               <div>
                 <Label>Categoria</Label>
                 <Input value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} required />
               </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
               <div>
                 <Label>Autor</Label>
                 <Input value={formData.author} onChange={(e) => setFormData({...formData, author: e.target.value})} required />
               </div>
               <div>
                 <Label>Data</Label>
                 <Input type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} required />
               </div>
            </div>

            <div>
                <Label>Resumo (Excerpt)</Label>
                <Textarea value={formData.excerpt} onChange={(e) => setFormData({...formData, excerpt: e.target.value})} maxLength={200} className="h-20" />
            </div>

            <div>
                <Label>Conteúdo da Notícia</Label>
                <Textarea 
                    value={formData.description} 
                    onChange={(e) => setFormData({...formData, description: e.target.value})} 
                    rows={10} 
                    className="bg-secondary/10"
                    required
                />
            </div>

            {/* Galeria de Imagens */}
            <div>
                <Label className="block mb-2">Galeria de Fotos</Label>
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
                        <input type="file" accept="image/*" multiple className="hidden" onChange={handleImageUpload} />
                    </label>
                </div>
            </div>

            <div className="flex justify-end pt-4 gap-2">
                <Button variant="outline" type="button" onClick={() => navigate("/admin/noticias")}>Cancelar</Button>
                <Button type="submit" disabled={saving}>{saving ? "Salvando..." : "Salvar Alterações"}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default EditarNoticia;