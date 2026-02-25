import { useState } from "react";
import { api } from "@/lib/api";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { ImagePlus, X } from "lucide-react";

const CriarNoticia = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [description, setDescription] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  
  const [images, setImages] = useState<string[]>([]);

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
    setLoading(true);

    try {
      await api.post("/noticias", {
        title,
        excerpt,
        description,
        images,
        author,
        category,
        date
      });
      toast.success("Notícia publicada com sucesso!");
      navigate("/noticias"); 
    } catch (error) {
      console.error(error);
      toast.error("Erro ao publicar notícia. Verifique o tamanho das imagens.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Nova Notícia</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label>Título</Label>
                    <Input value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Manchete da notícia" />
                </div>
                <div>
                    <Label>Categoria</Label>
                    <Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Ex: Evento, Conquista" required />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <Label>Autor</Label>
                    <Input value={author} onChange={(e) => setAuthor(e.target.value)} required placeholder="Quem escreveu?" />
                </div>
                <div>
                    <Label>Data de Publicação</Label>
                    <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                </div>
            </div>

            <div>
                <Label>Resumo (Excerpt)</Label>
                <Textarea 
                    value={excerpt} 
                    onChange={(e) => setExcerpt(e.target.value)} 
                    maxLength={200}
                    placeholder="Breve descrição para aparecer no card (máx 200 caracteres)" 
                    className="h-20"
                />
            </div>

            <div>
                <Label>Conteúdo da Notícia</Label>
                <Textarea 
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)} 
                    rows={12}
                    placeholder="Escreva o texto completo da notícia aqui..." 
                    className="bg-secondary/10 font-sans text-base leading-relaxed"
                    required
                />
            </div>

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
                    A primeira imagem será usada como capa da notícia.
                </p>
            </div>

            <div className="flex justify-end pt-4">
                <Button type="submit" size="lg" disabled={loading}>
                    {loading ? "Publicando..." : "Publicar Notícia"}
                </Button>
            </div>

          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CriarNoticia;