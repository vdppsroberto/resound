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

      {/* Páginas complementarias. En México el aviso de privacidad es
          obligatorio si el formulario pide datos personales. */}
      <section className="seccion seccion-negra" id="aviso-privacidad">
        <div className="contenedor">
          <div className="cabecera-seccion">
            <span className="etiqueta">Aviso de privacidad</span>
            <h2 className="titulo-medio">Qué hacemos con tus datos</h2>
          </div>
          <div className="texto-legal">
            <p>
              RESOUND, con domicilio en Querétaro, Querétaro, es responsable
              del tratamiento de los datos personales que nos proporcionas.
            </p>
            <p>
              Los datos que recabamos por el formulario de cotización son tu
              nombre, teléfono, correo electrónico y los datos de tu evento.
              Los usamos únicamente para elaborar tu precotización, contactarte
              y dar seguimiento a la contratación del servicio.
            </p>
            <p>
              No vendemos, rentamos ni compartimos tus datos con terceros. Solo
              tiene acceso a ellos el personal de RESOUND que atiende tu evento.
            </p>
            <p>
              Puedes solicitar el acceso, la rectificación, la cancelación de
              tus datos o la oposición a su uso escribiendo al correo de
              contacto que aparece al pie de esta página. Atendemos tu solicitud
              en un plazo máximo de veinte días hábiles.
            </p>
          </div>
        </div>
      </section>

      <section className="seccion seccion-carbon" id="terminos">
        <div className="contenedor">
          <div className="cabecera-seccion">
            <span className="etiqueta">Términos de uso</span>
            <h2 className="titulo-medio">Cómo trabajamos</h2>
          </div>
          <div className="texto-legal">
            <p>
              La precotización que genera este sitio es informativa y no
              constituye un contrato. Tiene una vigencia de quince días
              naturales y el precio final se confirma con un asesor, porque
              depende del lugar, la distancia y la duración del evento.
            </p>
            <p>
              Para apartar una fecha se requiere un anticipo del cincuenta por
              ciento, que no es reembolsable. El resto se liquida el día del
              evento, al llegar e instalar el equipo.
            </p>
            <p>
              El equipo siempre lo instala y lo opera personal de RESOUND. No
              se renta el equipo por separado ni se entrega para que lo maneje
              el cliente.
            </p>
            <p>
              El cliente es responsable de garantizar el suministro de energía
              eléctrica y el acceso al lugar del evento a la hora acordada para
              el montaje. Las imágenes de este sitio son ilustrativas.
            </p>
          </div>
        </div>
      </section>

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
          <a href="https://wa.me/524421163608" className="btn btn-blanco" target="_blank" rel="noreferrer">
            Escribir por WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}

export default Inicio;
