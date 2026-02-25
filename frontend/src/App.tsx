import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

import DeviceGuard from "./components/DeviceGuard";

import Layout from "./components/Layout";
import Index from "./pages/Index";
import Materiais from "./pages/Materiais";
import Depoimentos from "./pages/Depoimentos";
import Contato from "./pages/Contato";
import NotFound from "./pages/NotFound";

import Projetos from "./pages/Projetos";
import DetalhesProjeto from "./pages/DetalhesProjeto";

import Eventos from "./pages/Eventos";

import Noticias from "./pages/Noticias";
import DetalhesNoticia from "./pages/DetalhesNoticia";

import Login from "./pages/Login";
import SetupDevice from "./pages/SetupDevice";

import CriarProjeto from "./pages/CriarProjeto";
import AdminProjetos from "./pages/AdminProjetos";

import AdminEventos from "@/pages/AdminEventos";
import CriarEvento from "@/pages/CriarEvento";
import EditarEvento from "@/pages/EditarEvento";

import AdminNoticias from "./pages/AdminNoticias";
import EditarNoticia from "./pages/EditarNoticia";
import CriarNoticia from "./pages/CriarNoticia";

const queryClient = new QueryClient();

const PrivateRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="flex h-screen items-center justify-center">Carregando...</div>;
  }
  
  return isAuthenticated ? <Outlet /> : <Navigate to="/portal-interno" replace />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Layout>
            <Routes>
              
              <Route path="/" element={<Index />} />
              
              <Route path="/projetos" element={<Projetos />} />
              <Route path="/projetos/:id" element={<DetalhesProjeto />} />
              
              <Route path="/eventos" element={<Eventos />} />
              
              <Route path="/noticias" element={<Noticias />} />
              <Route path="/noticias/:id" element={<DetalhesNoticia />} />

              <Route path="/materiais" element={<Materiais />} />
              <Route path="/depoimentos" element={<Depoimentos />} />
              <Route path="/contato" element={<Contato />} />

              <Route path="/setup-device/:token" element={<SetupDevice />} />

              <Route element={<DeviceGuard />}>
                 <Route path="/portal-interno" element={<Login />} />
              </Route>

              <Route path="/admin/projetos" element={<AdminProjetos />} />
              <Route path="/admin/criar-projeto" element={<CriarProjeto />} />
                
              <Route path="/admin/eventos" element={<AdminEventos />} />
              <Route path="/admin/criar-evento" element={<CriarEvento />} />
              <Route path="/admin/editar-evento/:id" element={<EditarEvento />} />

              <Route path="/admin/noticias" element={<AdminNoticias />} />
              <Route path="/admin/criar-noticia" element={<CriarNoticia />} />
              <Route path="/admin/editar-noticia/:id" element={<EditarNoticia />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;