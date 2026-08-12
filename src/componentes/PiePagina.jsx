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
              <a href="https://wa.me/524421234567">442 123 4567</a>
            </div>
            <div>
              <span className="etiqueta">Correo</span>
              <a href="mailto:contacto@resound.mx">contacto@resound.mx</a>
            </div>
            <div>
              <span className="etiqueta">Cobertura</span>
              <span>Querétaro y 80 km a la redonda</span>
            </div>
            <div>
              <span className="etiqueta">Redes</span>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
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
