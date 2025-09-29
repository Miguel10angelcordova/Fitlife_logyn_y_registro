import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Registro from "./componentes/Registro";
import Landing from "./componentes/Landing";
import App from "./App";
import ProtectedRouter from "./componentes/ProtectedRouter";
import { AuthProvider } from "./auth/AuthProvider";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/registro", element: <Registro /> },
  {
    path: "/",
    element: <ProtectedRouter />,
    children: [{ path: "/landing", element: <Landing /> }],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
