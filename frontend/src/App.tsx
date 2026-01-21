import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import Projetos from "./pages/Projetos";
import Eventos from "./pages/Eventos";
import Materiais from "./pages/Materiais";
import Noticias from "./pages/Noticias";
import Depoimentos from "./pages/Depoimentos";
import Contato from "./pages/Contato";
import NotFound from "./pages/NotFound";
import CriarProjeto from "./pages/CriarProjeto";
import AdminProjetos from "./pages/AdminProjetos";
import AdminEventos from "@/pages/AdminEventos";
import CriarEvento from "@/pages/CriarEvento";
import EditarEvento from "@/pages/EditarEvento";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/projetos" element={<Projetos />} />
            {/* ROTA ADICIONADA ABAIXO */}
            <Route path="/admin/criar-projeto" element={<CriarProjeto />} />
            <Route path="/eventos" element={<Eventos />} />
            <Route path="/materiais" element={<Materiais />} />
            <Route path="/noticias" element={<Noticias />} />
            <Route path="/depoimentos" element={<Depoimentos />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/projetos" element={<Projetos />} />
            <Route path="/admin/criar-projeto" element={<CriarProjeto />} />
            <Route path="/admin/projetos" element={<AdminProjetos />} /> {/* <-- adicione esta rota */}
            {/* <Route path="/admin/editar-projeto/:id" element={<EditarProjeto />} /> */}
            <Route path="/admin/eventos" element={<AdminEventos />} />
            <Route path="/admin/criar-evento" element={<CriarEvento />} />
            <Route path="/admin/editar-evento/:id" element={<EditarEvento />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;