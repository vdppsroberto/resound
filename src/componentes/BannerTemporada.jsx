// Banner principal a pantalla completa.
// La etiqueta de arriba cambia sola según la fecha del sistema, para que
// en temporada de graduaciones no diga lo mismo que en temporada de bodas.

export function obtenerTemporada() {
  const mes = new Date().getMonth() + 1;

  if (mes === 1 || mes === 2)
    return { etiqueta: "Temporada de bodas de inicio de año", frase: "tu boda" };
  if (mes >= 3 && mes <= 5)
    return { etiqueta: "Temporada de XV años", frase: "tus XV" };
  if (mes === 6 || mes === 7)
    return { etiqueta: "Temporada de graduaciones", frase: "tu graduación" };
  if (mes === 8 || mes === 9)
    return { etiqueta: "Temporada de eventos de salón", frase: "tu evento" };
  if (mes === 10 || mes === 11)
    return { etiqueta: "Temporada de bodas de fin de año", frase: "tu boda" };
  return { etiqueta: "Temporada de posadas y fin de año", frase: "tu posada" };
}

function BannerTemporada() {
  const temporada = obtenerTemporada();

  const bajar = () =>
    document.getElementById("paquetes")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="hero" id="inicio">
      <div className="hero-fondo"></div>
      <div className="hero-foto"></div>
      <div className="hero-velo"></div>

      <div className="contenedor">
        <div className="hero-texto">
          <span className="etiqueta">{temporada.etiqueta}</span>

          <h1 className="titulo-grande">
            El sonido que sostiene
            <br />
            {temporada.frase}
          </h1>

          <p className="bajada">
            Audio, iluminación y video para eventos en Querétaro. Lo instala y
            lo opera nuestro propio equipo, de principio a fin.
          </p>

          <span className="etiqueta">Cobertura</span>
          <div className="dato-grande">
            80 km <small>a la redonda</small>
          </div>

          <div className="hero-acciones">
            <a href="#cotizar" className="btn btn-blanco">Solicitar cotización</a>
            <a href="#paquetes" className="btn btn-fantasma">Ver paquetes</a>
          </div>
        </div>
      </div>

      <button className="bajar" onClick={bajar} aria-label="Bajar a paquetes">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </button>
    </section>
  );
}

export default BannerTemporada;
