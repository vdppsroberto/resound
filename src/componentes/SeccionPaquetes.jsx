import { useState, useEffect } from "react";
import TarjetaPaquete from "./TarjetaPaquete";
import { paquetes, categorias } from "../datos/paquetes";

// Sección de paquetes con pestañas. Al cambiar de pestaña se filtran
// los paquetes sin recargar la página.

function SeccionPaquetes({ alCotizar }) {
  const [categoria, setCategoria] = useState("social");
  const [resaltado, setResaltado] = useState(null);

  // El submenú del encabezado avisa por aquí cuál paquete eligió el usuario,
  // para cambiar a la pestaña correcta y resaltar la tarjeta un momento.
  useEffect(() => {
    const alElegir = (e) => {
      const elegido = e.detail;
      if (elegido?.categoria) setCategoria(elegido.categoria);
      if (elegido?.id) {
        setResaltado(elegido.id);
        setTimeout(() => setResaltado(null), 2200);
      }
    };
    window.addEventListener("paquete-elegido", alElegir);
    return () => window.removeEventListener("paquete-elegido", alElegir);
  }, []);

  const visibles = paquetes.filter((p) => p.categoria === categoria);

  return (
    <section className="seccion seccion-carbon" id="paquetes">
      <div className="contenedor">
        <div className="cabecera-seccion centrada">
          <span className="etiqueta">Paquetes</span>
          <h2 className="titulo-medio">Armados según el tamaño de tu evento</h2>
          <p>
            Cada paquete es un punto de partida. El precio final depende del
            lugar, la distancia y las horas, por eso lo cerramos contigo.
          </p>
        </div>

        <div className="pestanas">
          {categorias.map((cat) => (
            <button
              key={cat.id}
              className={categoria === cat.id ? "activo" : ""}
              onClick={() => setCategoria(cat.id)}
            >
              {cat.nombre}
            </button>
          ))}
        </div>

        <div className="rejilla-paquetes">
          {visibles.map((paquete) => (
            <TarjetaPaquete
              key={paquete.id}
              paquete={paquete}
              alCotizar={alCotizar}
              resaltado={resaltado === paquete.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default SeccionPaquetes;
