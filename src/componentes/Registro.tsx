"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

const API_URL = "http://localhost:3000"; // Cambia si es necesario

function Registro() {
  const [nombre, setNombre] = useState("")
  const [correo, setCorreo] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("") 
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden")
      return
    }

    setError("") 

    try {
      const response = await fetch(`${API_URL}/api/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nombre, correo, password }),
      })

      if (response.ok) {
        console.log("Usuario registrado correctamente")
        navigate("/")
      } else {
        setError("Algo salió mal, inténtalo nuevamente")
      }
    } catch (error) {
      console.error("Error al registrar el usuario:", error)
      setError("Error de conexión con el servidor")
    }
  }

  return (
    <>
      <div className="flex h-screen">
        <div className="w-3/4 h-screen relative">
          <img
            src="../public/portada pesas.png"
            className="w-full h-full object-cover translate-x-[-353px] -mt-15 translate-y-[-33px]"
          />

          <div className="absolute translate-x-[740px] translate-y-[-620px] w-80">
            <form onSubmit={handleRegister} className="flex flex-col space-y-4">
              <input
                type="text"
                placeholder="Nombre completo"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="border border-gray-300 rounded-lg px-5 py-5 w-[400px] focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              />
              <input
                type="email"
                placeholder="Correo electrónico"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                className="border border-gray-300 rounded-lg px-5 py-5 w-[400px] focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              />

              {/* Contraseña con ojo */}
              <div className="relative w-[400px]">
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

              {/* Confirmar contraseña con ojo */}
              <div className="relative w-[400px]">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirmar contraseña"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-5 py-5 pr-12 focus:outline-none focus:ring-2 focus:ring-green-400"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                >
                  {showConfirmPassword ? <AiFillEyeInvisible size={20} /> : <AiFillEye size={20} />}
                </button>
              </div>

              {error && (
                <p className="text-red-500 font-semibold text-sm text-center">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-5 px-5 w-[400px] rounded-lg transition-colors"
              >
                Registrarse
              </button>

              <p className="text-center text-gray-200 text-sm translate-x-[25px]">
                ¿Ya tienes cuenta?{" "}
                <span
                  onClick={() => navigate("/")}
                  className="text-green-400 font-semibold cursor-pointer hover:underline"
                >
                  Volver al login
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
    </>
  )
}

export default Registro
