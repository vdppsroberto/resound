// Pie de página. Se repite igual en todo el sitio.

function PiePagina() {
  return (
    <footer className="pie" id="contacto">
      <div className="contenedor">
        <div className="pie-arriba">
          <div className="logo">RESOUND</div>

          <div className="pie-contacto">
            <div>
              <span className="etiqueta">WhatsApp</span>
              <a href="https://wa.me/524421163608">442 116 3608</a>
            </div>
            <div>
              <span className="etiqueta">Correo</span>
              <a href="mailto:vdppsroberto091116@gmail.com">vdppsroberto091116@gmail.com</a>
            </div>
            <div>
              <span className="etiqueta">Cobertura</span>
              <span>Querétaro y 80 km a la redonda</span>
            </div>
            <div>
              <span className="etiqueta">Redes</span>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            </div>
            <div className="pie-mapa">
              <span className="etiqueta">Ubicación</span>
              <iframe
                title="Mapa de ubicación de RESOUND en Querétaro"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-100.4600%2C20.5300%2C-100.3200%2C20.6500&layer=mapnik&marker=20.5888%2C-100.3899"
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="pie-abajo">
          <span>RESOUND © 2026</span>
          <div className="pie-enlaces">
            <a href="#paquetes">Paquetes</a>
            <a href="#catalogo">Catálogo</a>
            <a href="#galeria">Galería</a>
            <a href="#aviso-privacidad">Aviso de privacidad</a>
            <a href="#terminos">Términos de uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default PiePagina;
