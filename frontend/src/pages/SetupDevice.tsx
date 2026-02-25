// ARQUIVO: frontend/src/pages/SetupDevice.tsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

// Defina aqui seu código secreto de ativação
const CODIGO_ATIVACAO_SECRETO = "pet-ufc-autorizado-2025";

const SetupDevice = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    // Simula um tempinho de processamento
    setTimeout(() => {
      if (token === CODIGO_ATIVACAO_SECRETO) {
        // GRAVA A CHAVE DE CONFIANÇA NO NAVEGADOR
        localStorage.setItem("device-trusted", "true");
        setStatus("success");
        
        // Redireciona para o login após 2 segundos
        setTimeout(() => navigate("/portal-interno"), 2000);
      } else {
        setStatus("error");
      }
    }, 1500);
  }, [token, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
      <Card className="w-full max-w-md bg-gray-800 border-gray-700 text-white">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Configuração de Dispositivo</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-8 space-y-4">
          
          {status === "loading" && (
            <>
              <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
              <p className="text-gray-400">Verificando credenciais do hardware...</p>
            </>
          )}

          {status === "success" && (
            <>
              <CheckCircle className="h-16 w-16 text-green-500" />
              <h2 className="text-xl font-bold text-green-400">Dispositivo Autorizado!</h2>
              <p className="text-sm text-gray-400 text-center">
                Este computador agora tem permissão de acesso administrativo.
                Redirecionando...
              </p>
            </>
          )}

          {status === "error" && (
            <>
              <XCircle className="h-16 w-16 text-red-500" />
              <h2 className="text-xl font-bold text-red-400">Acesso Negado</h2>
              <p className="text-sm text-gray-400 text-center">
                Código de ativação inválido.
              </p>
            </>
          )}

        </CardContent>
      </Card>
    </div>
  );
};

export default SetupDevice;