// ARQUIVO: frontend/src/pages/Noticias.tsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface INoticia {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  coverImage?: string;
}

const Noticias = () => {
  const [noticias, setNoticias] = useState<INoticia[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNoticias = async () => {
      try {
        const response = await api.get("/noticias");
        setNoticias(response.data);
      } catch (error) {
        console.error("Erro ao buscar notícias:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNoticias();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit", month: "long", year: "numeric"
    });
  };

  if (loading) {
    return (
      <div className="container mx-auto py-20 px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => <Skeleton key={i} className="h-96 w-full rounded-xl" />)}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <section className="py-20 bg-gradient-hero text-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog & Notícias</h1>
        <p className="text-xl opacity-80 max-w-2xl mx-auto">
          Fique por dentro das novidades, artigos e atividades do PET Estatística.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        {noticias.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <p>Nenhuma notícia publicada ainda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {noticias.map((news) => (
              <Card key={news.id} className="flex flex-col hover:shadow-lg transition-all overflow-hidden group border-border/60">
                {/* Imagem de Capa */}
                <div className="h-48 overflow-hidden bg-gray-100 relative">
                  {news.coverImage ? (
                    <img 
                      src={news.coverImage} 
                      alt={news.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-secondary/30 text-muted-foreground">
                      Sem imagem
                    </div>
                  )}
                  <Badge className="absolute top-3 right-3 bg-primary/90 hover:bg-primary">
                    {news.category}
                  </Badge>
                </div>

                <CardHeader>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {formatDate(news.date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" /> {news.author}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-bold leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                    {news.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-1">
                  <p className="text-muted-foreground text-sm line-clamp-3">
                    {news.excerpt}
                  </p>
                </CardContent>

                <CardFooter className="border-t pt-4">
                  <Button asChild variant="ghost" className="w-full justify-between hover:bg-primary hover:text-white group/btn">
                    <Link to={`/noticias/${news.id}`}>
                      Ler Artigo Completo
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Noticias;