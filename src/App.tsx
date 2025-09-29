"use client"
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "./auth/constants";
import { useAuth } from "./auth/AuthProvider";
import "./App.css";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

function App() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, password }),
      });

      if (!response.ok) throw new Error("Contraseña o correo inválido");

      const data = await response.json();
      login(data.body.user, data.body.accessToken);
      console.log("Usuario logueado:", data.body.user);
      navigate("/landing");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Error de conexión");
    }
  };

  return (
    <>
      <div className="flex h-screen">
        <div className="w-3/4 h-screen relative">
          <img
            src="../public/portada pesas.png"
            className="w-full h-full object-cover translate-x-[-353px] -mt-15 translate-y-[-33px]"
          />

          <h1 className="text-white font-Konkhmer translate-y-[-650px] translate-x-[405px] -mt-15 translate-y-8 ml-39">
            Bienvenido a
          </h1>

          <div className="absolute translate-x-[740px] translate-y-[-585px] w-80">
            <form onSubmit={handleLogin} className="flex flex-col space-y-4">
              <input
                type="email"
                placeholder="Correo electrónico"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-5 py-5 w-[400px] focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              />

              <div className="relative w-[320px]">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-5 py-5 pr-12 focus:outline-none focus:ring-2 focus:ring-green-400"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <AiFillEyeInvisible size={20} /> : <AiFillEye size={20} />}
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-5 px-5 w-[400px] rounded-lg transition-colors"
              >
                Iniciar sesión
              </button>

              {error && (
                <p className="text-red-500 text-center mt-2 font-semibold">
                  {error}
                </p>
              )}

              <p className="text-center text-gray-200 text-sm translate-x-[-2px]">
                ¿No tienes cuenta?{" "}
                <span
                  onClick={() => navigate("/registro")}
                  className="text-green-400 font-semibold cursor-pointer hover:underline"
                >
                  Crear una
                </span>
              </p>
            </form>
          </div>
        </div>

        <div>
          <img
            src="../public/Group 5.png"
            className="ml-[39px] scale-75 mt-17 -translate-y-10"
          />
        </div>

        <div className="w-1/4 flex items-center justify-center">
          <div className="card"></div>
        </div>
      </div>

      <div>
        <img
          src="../public/Group 6.png"
          className="translate-x-[-410px] translate-y-[-664px] ml-[1310px] w-1/4"
        />
      </div>
    </>
  );
}

export default App;
