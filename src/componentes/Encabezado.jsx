import { useState, useEffect } from "react";

// Encabezado fijo. Empieza transparente encima de la foto y se pone
// sólido cuando el usuario baja. El menú completo se abre a pantalla
// completa desde el botón de la derecha.

const enlaces = [
  { id: "paquetes", texto: "Paquetes" },
  { id: "catalogo", texto: "Catálogo" },
  { id: "galeria", texto: "Galería" },
  { id: "nosotros", texto: "Nosotros" },
  { id: "contacto", texto: "Contacto" },
];

function Encabezado() {
  const [solido, setSolido] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const [tipo, setTipo] = useState("social");

  useEffect(() => {
    const alScroll = () => setSolido(window.scrollY > 60);
    window.addEventListener("scroll", alScroll);
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  // Cuando el menú está abierto se bloquea el scroll del fondo
  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [abierto]);

  const irA = (evento, id) => {
    evento.preventDefault();
    setAbierto(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className={solido ? "encabezado solido" : "encabezado"}>
        <div className="contenedor">
          <a href="#inicio" className="logo" onClick={(e) => irA(e, "inicio")}>
            RESOUND
          </a>

          <nav>
            <ul className="menu">
              {enlaces.map((enlace) => (
                <li key={enlace.id}>
                  <a href={`#${enlace.id}`} onClick={(e) => irA(e, enlace.id)}>
                    {enlace.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="encabezado-derecha">
            <div className="pildora">
              <button
                className={tipo === "social" ? "activo" : ""}
                onClick={() => setTipo("social")}
              >
                Social
              </button>
              <button
                className={tipo === "corporativo" ? "activo" : ""}
                onClick={() => setTipo("corporativo")}
              >
                Corporativo
              </button>
            </div>

            <a href="#cotizar" className="btn btn-blanco" onClick={(e) => irA(e, "cotizar")}>
              Cotizar
            </a>

            <button
              className={abierto ? "hamburguesa abierta" : "hamburguesa"}
              onClick={() => setAbierto(!abierto)}
              aria-label="Abrir menú"
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      <div className={abierto ? "panel visible" : "panel"}>
        <nav>
          <a href="#inicio" onClick={(e) => irA(e, "inicio")}>Inicio</a>
          {enlaces.map((enlace) => (
            <a key={enlace.id} href={`#${enlace.id}`} onClick={(e) => irA(e, enlace.id)}>
              {enlace.texto}
            </a>
          ))}
          <a href="#cotizar" onClick={(e) => irA(e, "cotizar")}>Cotizar</a>
        </nav>
      </div>
    </>
  );
}

export default Encabezado;
