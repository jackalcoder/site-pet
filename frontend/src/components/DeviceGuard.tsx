// ARQUIVO: frontend/src/components/DeviceGuard.tsx
import { Navigate, Outlet } from "react-router-dom";

const DeviceGuard = () => {
  // Verifica se a chave existe no LocalStorage
  const isTrusted = localStorage.getItem("device-trusted") === "true";

  // Se for confiável, mostra o Login (Outlet)
  // Se não for, manda para a Home (Index) fingindo que a página não existe
  return isTrusted ? <Outlet /> : <Navigate to="/" replace />;
};

export default DeviceGuard;