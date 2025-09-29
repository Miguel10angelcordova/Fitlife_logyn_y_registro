// componentes/ProtectedRouter.tsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";

const ProtectedRouter = () => {
  const { token } = useAuth();

  if (!token) {
    // Redirige al login si no hay token
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRouter;
