import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { Calendar, User, ArrowLeft, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface INoticia {
  id: string;
  title: string;
  content: string;
  author: string;
  category: string;
  coverImage?: string;
  date: string;
}

const DetalhesNoticia = () => {
  const { id } = useParams();
  const [news, setNews] = useState<INoticia | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/noticias/${id}`)
      .then((res) => setNews(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: 'numeric', month: 'long', year: 'numeric'
    });
  };

  if (loading) return <div className="p-10 text-center">Carregando notícia...</div>;
  if (!news) return <div className="p-10 text-center">Notícia não encontrada.</div>;

  return (
    <div className="min-h-screen bg-background pb-20">
      
      {/* Cabeçalho com imagem de capa */}
      <div className="relative w-full h-[400px] bg-gray-900">
        {news.coverImage && (
            <img src={news.coverImage} alt={news.title} className="w-full h-full object-cover opacity-60" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 max-w-5xl mx-auto">
            <Button variant="outline" size="sm" asChild className="mb-4 bg-black/20 border-white/20 text-white hover:bg-white/20">
                <Link to="/noticias"><ArrowLeft className="mr-2 h-4 w-4"/> Voltar</Link>
            </Button>
            <div className="flex gap-2 mb-4">
                <Badge className="bg-primary hover:bg-primary text-white">{news.category}</Badge>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight shadow-black drop-shadow-lg">
                {news.title}
            </h1>
            <div className="flex items-center gap-6 text-gray-200 text-sm md:text-base">
                <div className="flex items-center gap-2">
                    <User className="h-4 w-4" /> {news.author}
                </div>
                <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" /> {formatDate(news.date)}
                </div>
            </div>
        </div>
      </div>

      {/* Conteúdo da Notícia */}
      <article className="max-w-4xl mx-auto px-6 py-12">
        <div 
            className="prose prose-lg dark:prose-invert max-w-none 
                       prose-img:rounded-xl prose-img:shadow-lg prose-img:mx-auto
                       prose-headings:text-primary prose-a:text-blue-500"
            dangerouslySetInnerHTML={{ __html: news.content }} 
        />
      </article>

    </div>
  );
};

export default DetalhesNoticia;