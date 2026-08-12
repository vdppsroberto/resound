import { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import { paquetes } from "../datos/paquetes";

// Formulario de cotización. Valida los datos y genera la precotización
// en PDF con el desglose antes y después de impuestos, sin recargar
// la página. Después el cliente cierra los detalles con un asesor.

// Precios base de referencia para armar la precotización.
const PRECIOS = {
  Esencial: 8500,
  Completo: 18000,
  Hacienda: 32000,
  Conferencia: 7500,
  Catering: 9500,
  "Evento masivo": 38000,
};

const TRASLADO_FORANEO = 1500;
const HORA_EXTRA = 1200;
const IVA = 0.16;

const vacio = {
  nombre: "",
  telefono: "",
  correo: "",
  tipoEvento: "",
  fecha: "",
  lugar: "",
  foraneo: "no",
  personas: "",
  paquete: "",
  horas: "6",
  mensaje: "",
};

function pesos(n) {
  return n.toLocaleString("es-MX", { style: "currency", currency: "MXN" });
}

function FormularioCotizacion({ paqueteElegido }) {
  const [datos, setDatos] = useState(vacio);
  const [errores, setErrores] = useState({});
  const [aviso, setAviso] = useState(null);

  // Si el usuario llegó desde el botón de un paquete, ya viene seleccionado
  useEffect(() => {
    if (paqueteElegido) {
      setDatos((d) => ({ ...d, paquete: paqueteElegido }));
    }
  }, [paqueteElegido]);

  const cambiar = (e) => {
    const { name, value } = e.target;
    setDatos((d) => ({ ...d, [name]: value }));
    setErrores((err) => ({ ...err, [name]: null }));
  };

  const validar = () => {
    const err = {};
    if (datos.nombre.trim().length < 3) err.nombre = "Escribe tu nombre completo";
    if (!/^\d{10}$/.test(datos.telefono.replace(/\s/g, "")))
      err.telefono = "El teléfono debe tener 10 dígitos";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo))
      err.correo = "Revisa tu correo";
    if (!datos.tipoEvento) err.tipoEvento = "Elige el tipo de evento";
    if (!datos.fecha) err.fecha = "Elige la fecha";
    else if (new Date(datos.fecha) < new Date().setHours(0, 0, 0, 0))
      err.fecha = "La fecha ya pasó";
    if (datos.lugar.trim().length < 3) err.lugar = "Escribe el lugar del evento";
    if (!datos.personas || Number(datos.personas) < 20)
      err.personas = "Mínimo 20 personas";
    if (!datos.paquete) err.paquete = "Elige un paquete";
    return err;
  };

  const calcular = () => {
    const base = PRECIOS[datos.paquete] || 0;
    const traslado = datos.foraneo === "si" ? TRASLADO_FORANEO : 0;
    const extras = Math.max(0, Number(datos.horas) - 6) * HORA_EXTRA;
    const subtotal = base + traslado + extras;
    const impuesto = subtotal * IVA;
    return { base, traslado, extras, subtotal, impuesto, total: subtotal + impuesto };
  };

  const generarPDF = (c) => {
    const doc = new jsPDF();
    let y = 22;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("RESOUND", 20, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Renta de audio, iluminacion y video para eventos", 20, y + 6);
    doc.text("Queretaro, Mexico  ·  442 123 4567", 20, y + 11);

    doc.setFontSize(13);
    doc.setFont("helvetica", "bold");
    doc.text("PRECOTIZACION", 190, y, { align: "right" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(new Date().toLocaleDateString("es-MX"), 190, y + 6, { align: "right" });

    y += 20;
    doc.setDrawColor(200);
    doc.line(20, y, 190, y);

    y += 10;
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("DATOS DEL EVENTO", 20, y);
    doc.setFont("helvetica", "normal");
    y += 7;

    const filas = [
      ["Cliente", datos.nombre],
      ["Telefono", datos.telefono],
      ["Correo", datos.correo],
      ["Tipo de evento", datos.tipoEvento],
      ["Fecha", datos.fecha],
      ["Lugar", datos.lugar],
      ["Asistentes", datos.personas],
      ["Duracion", `${datos.horas} horas`],
      ["Paquete", datos.paquete],
    ];

    filas.forEach(([etiqueta, valor]) => {
      doc.setTextColor(120);
      doc.text(`${etiqueta}:`, 20, y);
      doc.setTextColor(0);
      doc.text(String(valor), 62, y);
      y += 6;
    });

    y += 6;
    doc.line(20, y, 190, y);
    y += 10;
    doc.setFont("helvetica", "bold");
    doc.text("DESGLOSE", 20, y);
    doc.setFont("helvetica", "normal");
    y += 8;

    const paquete = paquetes.find((p) => p.nombre === datos.paquete);
    doc.setTextColor(0);
    doc.text(`Paquete ${datos.paquete}`, 20, y);
    doc.text(pesos(c.base), 190, y, { align: "right" });
    y += 6;

    if (paquete) {
      doc.setTextColor(130);
      doc.setFontSize(8);
      paquete.incluye.forEach((cosa) => {
        doc.text(`- ${cosa}`, 24, y);
        y += 4.5;
      });
      doc.setFontSize(10);
      doc.setTextColor(0);
      y += 3;
    }

    if (c.traslado > 0) {
      doc.text("Traslado foraneo", 20, y);
      doc.text(pesos(c.traslado), 190, y, { align: "right" });
      y += 6;
    }
    if (c.extras > 0) {
      doc.text(`Horas adicionales (${Number(datos.horas) - 6})`, 20, y);
      doc.text(pesos(c.extras), 190, y, { align: "right" });
      y += 6;
    }

    y += 4;
    doc.line(120, y, 190, y);
    y += 7;

    doc.text("Subtotal", 120, y);
    doc.text(pesos(c.subtotal), 190, y, { align: "right" });
    y += 6;
    doc.text("IVA 16%", 120, y);
    doc.text(pesos(c.impuesto), 190, y, { align: "right" });
    y += 8;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("TOTAL", 120, y);
    doc.text(pesos(c.total), 190, y, { align: "right" });

    y += 16;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(110);
    doc.text("Anticipo del 50% no reembolsable para apartar la fecha.", 20, y);
    doc.text("El resto se liquida al llegar e instalar el equipo.", 20, y + 4.5);
    doc.text("Esta precotizacion es informativa y tiene vigencia de 15 dias.", 20, y + 9);
    doc.text("Para cerrar detalles, escribenos por WhatsApp al 442 123 4567.", 20, y + 13.5);

    doc.save(`Precotizacion RESOUND - ${datos.nombre}.pdf`);
  };

  const enviar = (e) => {
    e.preventDefault();
    const err = validar();
    setErrores(err);

    if (Object.keys(err).length > 0) {
      setAviso({ tipo: "mal", texto: "Revisa los campos marcados antes de continuar." });
      return;
    }

    const calculo = calcular();
    generarPDF(calculo);
    setAviso({
      tipo: "ok",
      texto: `Listo ${datos.nombre.split(" ")[0]}, tu precotizacion se descargó. Un asesor te contacta por WhatsApp.`,
    });
  };

  const campo = (nombre) => (errores[nombre] ? "campo error" : "campo");

  return (
    <section className="seccion seccion-carbon" id="cotizar">
      <div className="contenedor">
        <div className="cabecera-seccion centrada">
          <span className="etiqueta">Cotizar</span>
          <h2 className="titulo-medio">Cuéntanos de tu evento</h2>
          <p>
            Llena los datos y descargas tu precotización al momento. Después un
            asesor te busca por WhatsApp para cerrar los detalles.
          </p>
        </div>

        <form className="caja-formulario" onSubmit={enviar} noValidate>
          {aviso && (
            <div className={aviso.tipo === "ok" ? "aviso aviso-ok" : "aviso aviso-mal"}>
              {aviso.texto}
            </div>
          )}

          <div className="campos">
            <div className={campo("nombre")}>
              <label htmlFor="nombre">Nombre completo</label>
              <input id="nombre" name="nombre" value={datos.nombre} onChange={cambiar} />
              {errores.nombre && <div className="mensaje-error">{errores.nombre}</div>}
            </div>

            <div className={campo("telefono")}>
              <label htmlFor="telefono">Teléfono</label>
              <input id="telefono" name="telefono" value={datos.telefono} onChange={cambiar} placeholder="4421234567" />
              {errores.telefono && <div className="mensaje-error">{errores.telefono}</div>}
            </div>

            <div className={campo("correo")}>
              <label htmlFor="correo">Correo</label>
              <input id="correo" name="correo" value={datos.correo} onChange={cambiar} />
              {errores.correo && <div className="mensaje-error">{errores.correo}</div>}
            </div>

            <div className={campo("tipoEvento")}>
              <label htmlFor="tipoEvento">Tipo de evento</label>
              <select id="tipoEvento" name="tipoEvento" value={datos.tipoEvento} onChange={cambiar}>
                <option value="">Elige una opción</option>
                <option>Boda</option>
                <option>XV años</option>
                <option>Graduación</option>
                <option>Catering</option>
                <option>Corporativo</option>
                <option>Otro</option>
              </select>
              {errores.tipoEvento && <div className="mensaje-error">{errores.tipoEvento}</div>}
            </div>

            <div className={campo("fecha")}>
              <label htmlFor="fecha">Fecha del evento</label>
              <input id="fecha" name="fecha" type="date" value={datos.fecha} onChange={cambiar} />
              {errores.fecha && <div className="mensaje-error">{errores.fecha}</div>}
            </div>

            <div className={campo("lugar")}>
              <label htmlFor="lugar">Lugar</label>
              <input id="lugar" name="lugar" value={datos.lugar} onChange={cambiar} placeholder="Salón, jardín o hacienda" />
              {errores.lugar && <div className="mensaje-error">{errores.lugar}</div>}
            </div>

            <div className={campo("personas")}>
              <label htmlFor="personas">Número de personas</label>
              <input id="personas" name="personas" type="number" value={datos.personas} onChange={cambiar} />
              {errores.personas && <div className="mensaje-error">{errores.personas}</div>}
            </div>

            <div className={campo("paquete")}>
              <label htmlFor="paquete">Paquete de interés</label>
              <select id="paquete" name="paquete" value={datos.paquete} onChange={cambiar}>
                <option value="">Elige un paquete</option>
                {paquetes.map((p) => (
                  <option key={p.id}>{p.nombre}</option>
                ))}
              </select>
              {errores.paquete && <div className="mensaje-error">{errores.paquete}</div>}
            </div>

            <div className="campo">
              <label htmlFor="horas">Duración</label>
              <select id="horas" name="horas" value={datos.horas} onChange={cambiar}>
                <option value="6">6 horas (incluidas)</option>
                <option value="7">7 horas</option>
                <option value="8">8 horas</option>
                <option value="10">10 horas</option>
              </select>
            </div>

            <div className="campo">
              <label htmlFor="foraneo">¿Es fuera de Querétaro capital?</label>
              <select id="foraneo" name="foraneo" value={datos.foraneo} onChange={cambiar}>
                <option value="no">No, es dentro de la ciudad</option>
                <option value="si">Sí, es foráneo</option>
              </select>
            </div>

            <div className="campo completo">
              <label htmlFor="mensaje">Algo más que debamos saber</label>
              <textarea id="mensaje" name="mensaje" value={datos.mensaje} onChange={cambiar} />
            </div>
          </div>

          <button type="submit" className="btn btn-blanco">
            Descargar precotización
          </button>

          <p className="nota-form">
            El anticipo es del 50% para apartar la fecha y el resto se liquida
            al instalar. La precotización es informativa y tiene vigencia de 15 días.
          </p>
        </form>
      </div>
    </section>
  );
}

export default FormularioCotizacion;
