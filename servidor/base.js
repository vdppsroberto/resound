// Base de datos del panel de administración de RESOUND.
// Crea las cinco tablas que pide la práctica y las llena con los tres
// roles, los permisos y unos usuarios de ejemplo.

const Database = require("better-sqlite3");
const bcrypt = require("bcryptjs");
const path = require("path");

const base = new Database(path.join(__dirname, "resound.db"));
base.pragma("foreign_keys = ON");

base.exec(`
  CREATE TABLE IF NOT EXISTS usuarios (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre        TEXT    NOT NULL,
    correo        TEXT    NOT NULL UNIQUE,
    contrasena    TEXT    NOT NULL,
    habilitado    INTEGER NOT NULL DEFAULT 1,
    creado_en     TEXT    NOT NULL,
    ultimo_acceso TEXT
  );

  CREATE TABLE IF NOT EXISTS roles (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre      TEXT NOT NULL UNIQUE,
    descripcion TEXT
  );

  CREATE TABLE IF NOT EXISTS permisos (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    clave       TEXT NOT NULL UNIQUE,
    descripcion TEXT
  );

  CREATE TABLE IF NOT EXISTS usuario_rol (
    usuario_id INTEGER NOT NULL,
    rol_id     INTEGER NOT NULL,
    PRIMARY KEY (usuario_id, rol_id),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (rol_id)     REFERENCES roles(id)    ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS rol_permiso (
    rol_id     INTEGER NOT NULL,
    permiso_id INTEGER NOT NULL,
    PRIMARY KEY (rol_id, permiso_id),
    FOREIGN KEY (rol_id)     REFERENCES roles(id)    ON DELETE CASCADE,
    FOREIGN KEY (permiso_id) REFERENCES permisos(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS cotizaciones (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente     TEXT NOT NULL,
    evento      TEXT NOT NULL,
    fecha       TEXT NOT NULL,
    paquete     TEXT NOT NULL,
    total       REAL NOT NULL,
    usuario_id  INTEGER,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
  );
`);

// ---- Datos iniciales ----

const hay = base.prepare("SELECT COUNT(*) AS n FROM roles").get().n;

if (hay === 0) {
  const ahora = new Date().toISOString().slice(0, 19).replace("T", " ");

  const ponRol = base.prepare(
    "INSERT INTO roles (nombre, descripcion) VALUES (?, ?)"
  );
  ponRol.run("Administrador", "Control total del panel y de los usuarios");
  ponRol.run("Editor", "Puede editar el catálogo y atender cotizaciones");
  ponRol.run("Usuario", "Solo consulta sus propias cotizaciones");

  const ponPermiso = base.prepare(
    "INSERT INTO permisos (clave, descripcion) VALUES (?, ?)"
  );
  const permisos = [
    ["ver_panel", "Entrar al panel de administración"],
    ["ver_cotizaciones", "Ver las cotizaciones recibidas"],
    ["editar_catalogo", "Modificar el equipo del catálogo"],
    ["editar_galeria", "Subir y quitar fotos de la galería"],
    ["gestionar_usuarios", "Crear, habilitar y deshabilitar usuarios"],
    ["ver_reportes", "Consultar los reportes del negocio"],
  ];
  permisos.forEach((p) => ponPermiso.run(p[0], p[1]));

  // Qué permisos tiene cada rol
  const asignar = base.prepare(`
    INSERT INTO rol_permiso (rol_id, permiso_id)
    VALUES (
      (SELECT id FROM roles    WHERE nombre = ?),
      (SELECT id FROM permisos WHERE clave  = ?)
    )
  `);

  const mapa = {
    Administrador: [
      "ver_panel", "ver_cotizaciones", "editar_catalogo",
      "editar_galeria", "gestionar_usuarios", "ver_reportes",
    ],
    Editor: ["ver_panel", "ver_cotizaciones", "editar_catalogo", "editar_galeria"],
    Usuario: ["ver_panel", "ver_cotizaciones"],
  };

  Object.keys(mapa).forEach((rol) => {
    mapa[rol].forEach((permiso) => asignar.run(rol, permiso));
  });

  // Usuarios de ejemplo. La contraseña nunca se guarda tal cual:
  // se guarda el hash que devuelve bcrypt.
  const ponUsuario = base.prepare(`
    INSERT INTO usuarios (nombre, correo, contrasena, habilitado, creado_en)
    VALUES (?, ?, ?, ?, ?)
  `);
  const ligar = base.prepare(`
    INSERT INTO usuario_rol (usuario_id, rol_id)
    VALUES (?, (SELECT id FROM roles WHERE nombre = ?))
  `);

  const gente = [
    ["Roberto Vega", "admin@resound.mx", "Resound2026", "Administrador", 1],
    ["Karla Mendoza", "editor@resound.mx", "Resound2026", "Editor", 1],
    ["Mariana Ruiz", "cliente@resound.mx", "Resound2026", "Usuario", 1],
    ["Sergio Ibarra", "baja@resound.mx", "Resound2026", "Usuario", 0],
  ];

  gente.forEach(([nombre, correo, clave, rol, activo]) => {
    const hash = bcrypt.hashSync(clave, 10);
    const r = ponUsuario.run(nombre, correo, hash, activo, ahora);
    ligar.run(r.lastInsertRowid, rol);
  });

  // Unas cotizaciones para que el panel no salga vacío
  const ponCot = base.prepare(`
    INSERT INTO cotizaciones (cliente, evento, fecha, paquete, total, usuario_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  ponCot.run("Mariana Ruiz", "Boda", "2026-12-12", "Completo", 25404, 3);
  ponCot.run("Familia Cortés", "XV años", "2026-09-20", "Esencial", 11020, 3);
  ponCot.run("Grupo Terra", "Corporativo", "2026-10-04", "Conferencia", 8700, null);
}

// ---- Consultas que usa el servidor ----

const consultas = {
  porCorreo: base.prepare("SELECT * FROM usuarios WHERE correo = ?"),

  porId: base.prepare("SELECT * FROM usuarios WHERE id = ?"),

  // Un usuario puede tener varios roles, por eso se agrupan
  rolesDe: base.prepare(`
    SELECT r.nombre
    FROM roles r
    JOIN usuario_rol ur ON ur.rol_id = r.id
    WHERE ur.usuario_id = ?
  `),

  // Los permisos salen de cruzar las cinco tablas
  permisosDe: base.prepare(`
    SELECT DISTINCT p.clave
    FROM permisos p
    JOIN rol_permiso rp ON rp.permiso_id = p.id
    JOIN usuario_rol ur ON ur.rol_id = rp.rol_id
    WHERE ur.usuario_id = ?
  `),

  crear: base.prepare(`
    INSERT INTO usuarios (nombre, correo, contrasena, habilitado, creado_en)
    VALUES (?, ?, ?, 1, ?)
  `),

  ligarRol: base.prepare(`
    INSERT INTO usuario_rol (usuario_id, rol_id)
    VALUES (?, (SELECT id FROM roles WHERE nombre = ?))
  `),

  marcarAcceso: base.prepare("UPDATE usuarios SET ultimo_acceso = ? WHERE id = ?"),

  cambiarEstado: base.prepare("UPDATE usuarios SET habilitado = ? WHERE id = ?"),

  todos: base.prepare(`
    SELECT u.*, GROUP_CONCAT(r.nombre) AS roles
    FROM usuarios u
    LEFT JOIN usuario_rol ur ON ur.usuario_id = u.id
    LEFT JOIN roles r        ON r.id = ur.rol_id
    GROUP BY u.id
    ORDER BY u.id
  `),

  cotizaciones: base.prepare("SELECT * FROM cotizaciones ORDER BY fecha"),

  cotizacionesDe: base.prepare(
    "SELECT * FROM cotizaciones WHERE usuario_id = ? ORDER BY fecha"
  ),

  roles: base.prepare("SELECT * FROM roles ORDER BY id"),

  permisosPorRol: base.prepare(`
    SELECT r.nombre AS rol, GROUP_CONCAT(p.clave, ', ') AS permisos
    FROM roles r
    LEFT JOIN rol_permiso rp ON rp.rol_id = r.id
    LEFT JOIN permisos p     ON p.id = rp.permiso_id
    GROUP BY r.id
    ORDER BY r.id
  `),
};

module.exports = { base, consultas };
