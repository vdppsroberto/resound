// Tarjeta de un paquete. Se programa una vez y se reutiliza para los seis.

function TarjetaPaquete({ paquete, alCotizar, resaltado }) {
  return (
    <article className={resaltado ? "paquete resaltado" : "paquete"}>
      <div
        className="paquete-foto"
        style={{ backgroundImage: `url(${paquete.imagen})` }}
      ></div>

      <div className="paquete-cuerpo">
        <h3>{paquete.nombre}</h3>
        <p className="desc">{paquete.descripcion}</p>

        <ul className="incluye">
          {paquete.incluye.map((cosa, i) => (
            <li key={i}>{cosa}</li>
          ))}
        </ul>

        <div className="paquete-pie">
          <span className="etiqueta">Hasta</span>
          <div className="dato-grande">
            {paquete.capacidad} <small>{paquete.unidad}</small>
          </div>
          <button className="btn btn-borde" onClick={() => alCotizar(paquete.nombre)}>
            Cotizar este paquete
          </button>
        </div>
      </div>
    </article>
  );
}

export default TarjetaPaquete;
