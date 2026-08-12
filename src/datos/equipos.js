// Catálogo de equipo de RESOUND.
// Alimenta al componente TarjetaEquipo, que se programa una sola vez
// y se reutiliza para mostrar todos los equipos.
// El campo imagen apunta a la carpeta public/img.

export const equipos = [
  {
    id: 1,
    nombre: "Yamaha DBR15",
    categoria: "Audio",
    imagen: "/img/equipo-dbr15.jpg",
    descripcion:
      "Bocinas activas de 15 pulgadas. Son el corazón del sistema y las que dan la claridad de voz y música durante todo el evento.",
    ficha: "1000 W · 132 dB · Cobertura 90° x 60°",
  },
  {
    id: 2,
    nombre: "Yamaha DXS18 mkII",
    categoria: "Audio",
    imagen: "/img/equipo-dxs18.jpg",
    descripcion:
      "Subwoofer de 18 pulgadas para los graves. Es lo que hace que la pista se sienta, no nada más que se escuche.",
    ficha: "1020 W · 32 Hz – 160 Hz · Cardioide",
  },
  {
    id: 3,
    nombre: "Pantallas QLED 4K",
    categoria: "Video",
    imagen: "/img/equipo-qled.jpg",
    descripcion:
      "Para transmitir en vivo los momentos importantes del evento o proyectar el video de recuerdo de los novios.",
    ficha: "3840 x 2160 · HDR · Montaje en pedestal",
  },
  {
    id: 4,
    nombre: "Centurion 300 Plus",
    categoria: "Iluminación",
    imagen: "/img/equipo-centurion.jpg",
    descripcion:
      "Cabezas móviles para ambientar el salón. Cambian el tono del lugar según el momento, de la cena al baile.",
    ficha: "LED RGBW · 14 canales DMX · Movimiento 540°",
  },
  {
    id: 5,
    nombre: "Chispas frías",
    categoria: "Efectos",
    imagen: "/img/equipo-chispas.jpg",
    descripcion:
      "Efecto de chispa sin calor ni riesgo. Se usa en la entrada, el vals o el brindis, y es de lo que más se acuerdan los invitados.",
    ficha: "Altura 1 a 5 m · Sin flama · Uso en interior",
  },
  {
    id: 6,
    nombre: "Máquinas de humo",
    categoria: "Efectos",
    imagen: "/img/equipo-humo.jpg",
    descripcion:
      "Dan cuerpo a la iluminación. Sin humo las luces no se ven en el aire, y con humo el salón cambia por completo.",
    ficha: "1500 W · Líquido base agua · Control remoto",
  },
];
