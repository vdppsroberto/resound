import { useState, useEffect } from "react";
import { galeria } from "../datos/galeria";

// Galería de eventos. Al hacer clic en una foto se abre en grande
// y se cierra con la tecla Escape, con la X o haciendo clic afuera.

function Galeria() {
  const [abierta, setAbierta] = useState(null);

  useEffect(() => {
    const alTeclado = (e) => {
      if (e.key === "Escape") setAbierta(null);
    };
    window.addEventListener("keydown", alTeclado);
    return () => window.removeEventListener("keydown", alTeclado);
  }, []);

  useEffect(() => {
    document.body.style.overflow = abierta ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [abierta]);

  return (
    <section className="seccion seccion-negra" id="galeria">
      <div className="contenedor">
        <div className="cabecera-seccion centrada">
          <span className="etiqueta">Galería</span>
          <h2 className="titulo-medio">Eventos que ya sonaron</h2>
          <p>Haz clic en cualquier foto para verla en grande.</p>
        </div>

        <div className="rejilla-galeria">
          {galeria.map((foto) => (
            <div
              key={foto.id}
              className="foto"
              style={{ backgroundImage: `url(${foto.imagen})` }}
              onClick={() => setAbierta(foto)}
            >
              <div className="foto-degradado">
                <span className="foto-titulo">{foto.titulo}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {abierta && (
        <div className="visor" onClick={() => setAbierta(null)}>
          <button className="visor-cerrar" aria-label="Cerrar">×</button>
          <div
            className="visor-caja"
            style={{ backgroundImage: `url(${abierta.imagen})` }}
            onClick={(e) => e.stopPropagation()}
          >
            <span>{abierta.titulo}</span>
          </div>
        </div>
      )}
    </section>
  );
}

export default Galeria;
