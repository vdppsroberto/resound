// Paquetes de RESOUND, separados en dos categorías.
// En lugar de precio se muestra la capacidad, porque las cotizaciones
// dependen del lugar, la distancia y la duración del evento.

export const categorias = [
  { id: "social", nombre: "Bodas y XV" },
  { id: "corporativo", nombre: "Catering y corporativo" },
];

export const paquetes = [
  {
    id: 1,
    categoria: "social",
    nombre: "Esencial",
    imagen: "/img/paquete-esencial.jpg",
    descripcion:
      "Para salones chicos y eventos íntimos donde lo importante es que se escuche parejo en todas las mesas.",
    incluye: [
      "2 bocinas Yamaha DBR15",
      "1 subwoofer DXS18 mkII",
      "Iluminación ambiental básica",
      "Técnico durante todo el evento",
    ],
    capacidad: "100",
    unidad: "personas",
  },
  {
    id: 2,
    categoria: "social",
    nombre: "Completo",
    imagen: "/img/paquete-completo.jpg",
    descripcion:
      "El más pedido para bodas y XV. Audio, luces y efectos coordinados para cada momento de la noche.",
    incluye: [
      "4 bocinas Yamaha DBR15",
      "2 subwoofers DXS18 mkII",
      "6 cabezas Centurion 300 Plus",
      "Chispas frías y máquina de humo",
      "Pantalla QLED 4K",
    ],
    capacidad: "250",
    unidad: "personas",
  },
  {
    id: 3,
    categoria: "social",
    nombre: "Hacienda",
    imagen: "/img/paquete-hacienda.jpg",
    descripcion:
      "Para jardines y haciendas donde el sonido tiene que cubrir espacios abiertos sin perder claridad.",
    incluye: [
      "6 bocinas Yamaha DBR15",
      "4 subwoofers DXS18 mkII",
      "12 cabezas Centurion 300 Plus",
      "Chispas frías y humo en dos puntos",
      "2 pantallas QLED 4K",
      "Planta de luz de respaldo",
    ],
    capacidad: "500",
    unidad: "personas",
  },
  // Los paquetes corporativos reutilizan fotos que ya existen, para no
  // tener que generar una imagen distinta para cada uno.
  {
    id: 4,
    categoria: "corporativo",
    nombre: "Conferencia",
    imagen: "/img/equipo-qled.jpg",
    descripcion:
      "Para juntas, presentaciones y capacitaciones donde lo que importa es que la voz se entienda desde el fondo.",
    incluye: [
      "2 bocinas Yamaha DBR15",
      "2 micrófonos inalámbricos",
      "Pantalla QLED 4K",
      "Técnico durante todo el evento",
    ],
    capacidad: "120",
    unidad: "asistentes",
  },
  {
    id: 5,
    categoria: "corporativo",
    nombre: "Catering",
    imagen: "/img/operacion.jpg",
    descripcion:
      "Música de fondo bien balanceada y luz cálida para que la gente pueda platicar sin levantar la voz.",
    incluye: [
      "2 bocinas Yamaha DBR15",
      "1 subwoofer DXS18 mkII",
      "Iluminación ambiental cálida",
      "Playlist coordinada con el cliente",
    ],
    capacidad: "200",
    unidad: "asistentes",
  },
  {
    id: 6,
    categoria: "corporativo",
    nombre: "Evento masivo",
    imagen: "/img/cierre.jpg",
    descripcion:
      "Para posadas de empresa, ferias y eventos al aire libre que necesitan cobertura amplia.",
    incluye: [
      "6 bocinas Yamaha DBR15",
      "4 subwoofers DXS18 mkII",
      "12 cabezas Centurion 300 Plus",
      "2 pantallas QLED 4K",
      "Planta de luz de respaldo",
    ],
    capacidad: "800",
    unidad: "asistentes",
  },
];
