"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Landing() {
  const navigate = useNavigate()
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [permissionsAccepted, setPermissionsAccepted] = useState(false)

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "#1E2029",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflowY: "auto",
      }}
    >
      {/* Imagenes grandes */}
      <div>
        <img
          src="/Group 5.png"
          alt="Group 5"
          style={{
            transform: "translateX(350px) translateY(-290px)",
            width: "200px",
            height: "auto",
          }}
        />
      </div>
      <div>
        <img
          src="/Group 12.png"
          alt="Group 12"
          style={{
            transform: "translateX(370px) translateY(-290px)",
            width: "300px",
            height: "auto",
          }}
        />
      </div>

      {/* Iconos con títulos */}
      <div
        className="flex justify-center items-center gap-8 mt-10"
        style={{ transform: "translateX(-550px)" }}
      >
        <div className="flex flex-col items-center">
          <img
            src="/Group 13.png"
            alt="Metas"
            className="cursor-pointer hover:scale-110 transition-transform"
            onClick={() => navigate("/seccion1")}
            style={{ transform: "translateX(-50%)", width: "220px", height: "170px" }}
          />
          <h1
            className="text-white text-4xl font-bold translate-x-[-65%]"
            style={{ fontFamily: "KoHo, sans-serif", marginTop: "8px" }}
          >
            Metas
          </h1>
        </div>

        <div className="flex flex-col items-center">
          <img
            src="/Group 14.png"
            alt="Ejercicio"
            className="cursor-pointer hover:scale-110 transition-transform"
            onClick={() => navigate("/seccion2")}
            style={{ transform: "translateX(105%)", width: "290px", height: "190px" }}
          />
          <h1
            className="text-white text-4xl font-bold translate-x-[200%]"
            style={{ fontFamily: "KoHo, sans-serif", marginTop: "8px" }}
          >
            Ejercicio
          </h1>
        </div>

        <div className="flex flex-col items-center">
          <img
            src="/Group 15.png"
            alt="Notificaciones"
            className="cursor-pointer hover:scale-110 transition-transform"
            onClick={() => navigate("/seccion3")}
            style={{ transform: "translateX(270%)", width: "220px", height: "190px" }}
          />
          <h1
            className="text-white text-4xl font-bold translate-x-[240%]"
            style={{ fontFamily: "KoHo, sans-serif", marginTop: "8px" }}
          >
            Notificaciones
          </h1>
        </div>
      </div>

      {/* Contenedor para imágenes con texto al lado + checkboxes + botón */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "80%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: "40px",
          alignItems: "flex-start",
        }}
      >
        {/* Grupo 1 */}
        <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
          <img
            src="/Group 16.png"
            alt="Group 16"
            style={{ width: "400px", height: "auto" }}
          />
          <p
            style={{
              color: "white",
              fontFamily: "KoHo, sans-serif",
              fontSize: "18px",
              margin: 0,
              maxWidth: "500px",
              wordWrap: "break-word",
            }}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* Grupo 2 */}
        <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
          <img
            src="/comida fit.png"
            alt="Group 17"
            style={{ width: "400px", height: "auto" }}
          />
          <p
            style={{
              color: "white",
              fontFamily: "KoHo, sans-serif",
              fontSize: "18px",
              margin: 0,
              maxWidth: "500px",
              wordWrap: "break-word",
            }}
          >
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.
          </p>
        </div>

        {/* Grupo 3 */}
        <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
          <img
            src="/comida fit 2.png"
            alt="Group 18"
            style={{ width: "400px", height: "auto" }}
          />
          <p
            style={{
              color: "white",
              fontFamily: "KoHo, sans-serif",
              fontSize: "18px",
              margin: 0,
              maxWidth: "500px",
              wordWrap: "break-word",
            }}
          >
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>

        {/* Checkboxes */}
        <div style={{ display: "flex", transform: "translatex(130%)", flexDirection: "column", gap: "20px", marginTop: "20px" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "10px", color: "white", fontFamily: "KoHo, sans-serif", fontSize: "18px", cursor: "pointer" }}>
            <input type="checkbox" checked={termsAccepted} onChange={() => setTermsAccepted(!termsAccepted)} />
            Acepto términos y condiciones
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "10px", color: "white", fontFamily: "KoHo, sans-serif", fontSize: "18px", cursor: "pointer" }}>
            <input type="checkbox" checked={permissionsAccepted} onChange={() => setPermissionsAccepted(!permissionsAccepted)} />
            Acepto permisos del dispositivo
          </label>
        </div>

        {/* Botón verde */}
        <button className="translate-x-[120%] w-130px h-50px"
          onClick={() => navigate("/otra-seccion")}
          style={{
            marginTop: "20px",
            padding: "40px 120px",
            backgroundColor: "#4CAF50",
            color: "black",
            fontFamily: "KoHo",
            fontSize: "18px",
            fontWeight: "bold",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            transition: "background-color 0.3s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#45a049")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4CAF50")}
        >
          Iniciar
        </button><br />
      </div>
    </div>
  )
}
