// Franja a sangre completa con foto de fondo y texto encima.
// Se reutiliza cada vez que se quiere separar el contenido con una imagen.

function FranjaImagen({ id, imagen, etiqueta, titulo, texto, enlace }) {
  return (
    <section className="franja-imagen" id={id}>
      <div
        className="franja-fondo"
        style={imagen ? { backgroundImage: `url(${imagen})` } : undefined}
      ></div>
      <div className="franja-velo"></div>

      <div className="contenedor">
        <div className="franja-texto">
          <span className="etiqueta">{etiqueta}</span>
          <h2 className="titulo-medio">{titulo}</h2>
          <p>{texto}</p>
          {enlace && (
            <a href={enlace.destino} className="enlace-flecha">
              {enlace.texto}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export default FranjaImagen;
