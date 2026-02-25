// ARQUIVO: frontend/src/contexts/AuthContext.tsx
import { createContext, ReactNode, useState, useEffect, useContext } from "react";
import { api } from "@/lib/api";
import { useNavigate } from "react-router-dom";

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  signIn: (data: any) => Promise<void>;
  signOut: () => void;
  loading: boolean;
}

export const AuthContext = createContext({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true); // Começa carregando para verificar token
  const navigate = useNavigate();

  useEffect(() => {
    // Ao abrir o site, verifica se já tem usuário salvo no localStorage
    const recoveredUser = localStorage.getItem('pet-user');
    const recoveredToken = localStorage.getItem('pet-token');

    if (recoveredUser && recoveredToken) {
      setUser(JSON.parse(recoveredUser));
    }
    
    setLoading(false);
  }, []);

  async function signIn({ email, password }: any) {
    try {
      const response = await api.post('/session', { email, password });
      const { token, user } = response.data;

      localStorage.setItem('pet-token', token);
      localStorage.setItem('pet-user', JSON.stringify(user));

      setUser(user);
      navigate('/admin/projetos'); // Redireciona para o painel após login
    } catch (error) {
      console.error("Erro ao logar", error);
      throw error; // Lança o erro para a página de login tratar (exibir mensagem)
    }
  }

  function signOut() {
    localStorage.removeItem('pet-token');
    localStorage.removeItem('pet-user');
    setUser(null);
    navigate('/'); // Manda para a HOME (Pública) para "esconder" que ele estava na admin
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, signIn, signOut, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personalizado para facilitar o uso
export const useAuth = () => useContext(AuthContext);