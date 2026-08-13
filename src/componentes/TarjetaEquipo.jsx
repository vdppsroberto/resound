function TarjetaEquipo({ equipo }) {
  return (
    <article
      className="equipo"
      style={{ backgroundImage: `url(${equipo.imagen})` }}
    >
      <div className="equipo-texto">
        <span className="etiqueta">{equipo.categoria}</span>
        <h3>{equipo.nombre}</h3>
        <p>{equipo.descripcion}</p>
        <div className="equipo-ficha">{equipo.ficha}</div>
      </div>
    </article>
  );
}

export default TarjetaEquipo;
