import { useState, useEffect } from "react";
import { paquetes, categorias } from "../datos/paquetes";

// Encabezado fijo. Empieza transparente encima de la foto y se pone
// sólido cuando el usuario baja.
//
// El elemento "Paquetes" del menú despliega un submenú cuando el puntero
// se posa encima (evento onMouseEnter) y lo esconde cuando el puntero sale
// (onMouseLeave). Desde ahí se puede entrar directo a cualquier paquete.

const enlaces = [
  { id: "catalogo", texto: "Catálogo" },
  { id: "galeria", texto: "Galería" },
  { id: "nosotros", texto: "Nosotros" },
  { id: "contacto", texto: "Contacto" },
];

function Encabezado() {
  const [solido, setSolido] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const [desplegado, setDesplegado] = useState(false);
  const [tipo, setTipo] = useState("social");

  useEffect(() => {
    const alScroll = () => setSolido(window.scrollY > 60);
    window.addEventListener("scroll", alScroll);
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [abierto]);

  const irA = (evento, id) => {
    evento.preventDefault();
    setAbierto(false);
    setDesplegado(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Al elegir un paquete del submenú se avisa a la sección de paquetes
  // para que cambie a la pestaña correcta antes de bajar.
  const irAPaquete = (evento, paquete) => {
    evento.preventDefault();
    setDesplegado(false);
    setAbierto(false);
    window.dispatchEvent(
      new CustomEvent("paquete-elegido", { detail: paquete })
    );
    document.getElementById("paquetes")?.scrollIntoView({ behavior: "smooth" });
  };

  // El selector de arriba a la derecha también cambia la pestaña
  const cambiarTipo = (id) => {
    setTipo(id);
    window.dispatchEvent(
      new CustomEvent("paquete-elegido", { detail: { categoria: id } })
    );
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
              <li
                className="menu-desplegable"
                onMouseEnter={() => setDesplegado(true)}
                onMouseLeave={() => setDesplegado(false)}
              >
                <a href="#paquetes" onClick={(e) => irA(e, "paquetes")}>
                  Paquetes
                  <svg
                    className={desplegado ? "flecha girada" : "flecha"}
                    width="10" height="10" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2.5"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </a>

                <div className={desplegado ? "submenu visible" : "submenu"}>
                  <div className="submenu-caja">
                    {categorias.map((cat) => (
                      <div className="submenu-grupo" key={cat.id}>
                        <span className="etiqueta">{cat.nombre}</span>
                        {paquetes
                          .filter((p) => p.categoria === cat.id)
                          .map((p) => (
                            <a
                              key={p.id}
                              href="#paquetes"
                              onClick={(e) => irAPaquete(e, p)}
                            >
                              <strong>{p.nombre}</strong>
                              <span>Hasta {p.capacidad} {p.unidad}</span>
                            </a>
                          ))}
                      </div>
                    ))}
                  </div>
                </div>
              </li>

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
              {categorias.map((cat) => (
                <button
                  key={cat.id}
                  className={tipo === cat.id ? "activo" : ""}
                  onClick={() => cambiarTipo(cat.id)}
                >
                  {cat.id === "social" ? "Social" : "Corporativo"}
                </button>
              ))}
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
          <a href="#paquetes" onClick={(e) => irA(e, "paquetes")}>Paquetes</a>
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
