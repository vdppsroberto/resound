import { useState } from "react";
import BannerTemporada from "../componentes/BannerTemporada";
import SeccionPaquetes from "../componentes/SeccionPaquetes";
import TarjetaEquipo from "../componentes/TarjetaEquipo";
import FranjaImagen from "../componentes/FranjaImagen";
import Galeria from "../componentes/Galeria";
import FormularioCotizacion from "../componentes/FormularioCotizacion";
import { equipos } from "../datos/equipos";

const razones = [
  {
    titulo: "Nosotros lo instalamos y lo operamos",
    texto:
      "No prestamos el equipo solo. Siempre va nuestro personal a montarlo y a quedarse durante todo el evento, porque de eso depende que suene bien y que el equipo regrese completo.",
  },
  {
    titulo: "Sonido parejo en todo el lugar",
    texto:
      "Ajustamos la posición y el nivel de cada bocina según el salón. La idea es que se escuche igual en la mesa de hasta atrás que junto a la pista.",
  },
  {
    titulo: "Luz que cambia con el momento",
    texto:
      "La iluminación no se queda fija toda la noche. Va cambiando entre la recepción, la cena, el vals y el baile, para que cada parte se sienta distinta.",
  },
  {
    titulo: "Llegamos con tiempo",
    texto:
      "El montaje se hace horas antes de que llegue el primer invitado y se prueba todo antes de empezar. Nunca instalamos con la gente adentro.",
  },
  {
    titulo: "Cubrimos haciendas y jardines",
    texto:
      "Trabajamos en Querétaro capital y hasta 80 kilómetros a la redonda, incluyendo haciendas por Mompaní y eventos cerca del límite con Guanajuato.",
  },
];

function Inicio() {
  const [paqueteElegido, setPaqueteElegido] = useState("");

  // Cuando alguien da clic en "Cotizar este paquete", se guarda cuál eligió
  // y la página baja sola al formulario con el dato ya puesto.
  const cotizarPaquete = (nombre) => {
    setPaqueteElegido(nombre);
    document.getElementById("cotizar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <BannerTemporada />

      <SeccionPaquetes alCotizar={cotizarPaquete} />

      <FranjaImagen
        id="operacion"
        imagen="/img/operacion.jpg"
        etiqueta="Cómo trabajamos"
        titulo="El equipo nunca va solo"
        texto="Cada evento lo monta y lo opera nuestro personal. Llegamos horas antes, probamos todo y nos quedamos hasta que termina. Si algo falla, hay alguien ahí para resolverlo en el momento, no una llamada a la que nadie contesta."
        enlace={{ destino: "#catalogo", texto: "Ver el equipo que llevamos" }}
      />

      <section className="seccion seccion-negra" id="catalogo">
        <div className="contenedor">
          <div className="cabecera-seccion centrada">
            <span className="etiqueta">Catálogo</span>
            <h2 className="titulo-medio">El equipo que llevamos</h2>
            <p>Pasa el puntero sobre cualquiera para ver su ficha técnica.</p>
          </div>

          <div className="rejilla-equipos">
            {equipos.map((equipo) => (
              <TarjetaEquipo key={equipo.id} equipo={equipo} />
            ))}
          </div>
        </div>
      </section>

      <Galeria />

      <section className="seccion seccion-carbon" id="nosotros">
        <div className="contenedor">
          <div className="cabecera-seccion">
            <span className="etiqueta">Nosotros</span>
            <h2 className="titulo-medio">Por qué contratarnos</h2>
          </div>

          <div className="lista-caracteristicas">
            {razones.map((razon, i) => (
              <div className="caracteristica" key={i}>
                <span className="num">0{i + 1}</span>
                <div>
                  <h3>{razon.titulo}</h3>
                  <p>{razon.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FormularioCotizacion paqueteElegido={paqueteElegido} />

      <section className="cierre">
        <div className="cierre-fondo" style={{ backgroundImage: "url(/img/cierre.jpg)" }}></div>
        <div className="cierre-velo"></div>
        <div className="contenedor">
          <span className="etiqueta">Apartar fecha</span>
          <h2 className="titulo-medio">Las fechas buenas se van temprano</h2>
          <p>
            Diciembre y los sábados de primavera se llenan con meses de
            anticipación. Si ya tienes fecha, mejor apártala.
          </p>
          <a href="https://wa.me/524421234567" className="btn btn-blanco" target="_blank" rel="noreferrer">
            Escribir por WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}

export default Inicio;
