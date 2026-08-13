const express = require("express");
const session = require("express-session");
const SQLiteStore = require("better-sqlite3-session-store")(session);
const Database = require("better-sqlite3");
const bcrypt = require("bcryptjs");
const path = require("path");
const { consultas } = require("./base");

const baseSesiones = new Database(path.join(__dirname, "sesiones.db"));

const app = express();

const PUERTO = process.env.PORT || 4000;
const EN_PRODUCCION = process.env.NODE_ENV === "production";

// el hosting mete un proxy adelante; sin esto no sale la cookie segura
app.set("trust proxy", 1);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "vistas"));
app.use(express.urlencoded({ extended: true }));
app.use("/publico", express.static(path.join(__dirname, "publico")));

app.use(
  session({
    store: new SQLiteStore({
      client: baseSesiones,
      expired: { clear: true, intervalMs: 900000 },
    }),
    name: "resound.sid",
    // la clave real va en variable de entorno, el repo es público
    secret: process.env.SESSION_SECRET || "solo-para-desarrollo-local",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: EN_PRODUCCION,
      sameSite: "lax",
      maxAge: 1000 * 60 * 30,
    },
  })
);

const ahora = () => new Date().toISOString().slice(0, 19).replace("T", " ");

function pideSesion(req, res, siguiente) {
  if (!req.session.usuario) {
    return res.redirect("/acceso?motivo=sesion");
  }
  siguiente();
}

function pidePermiso(clave) {
  return (req, res, siguiente) => {
    if (!req.session.usuario) {
      return res.redirect("/acceso?motivo=sesion");
    }
    if (!req.session.usuario.permisos.includes(clave)) {
      return res.status(403).render("prohibido", {
        usuario: req.session.usuario,
        permiso: clave,
      });
    }
    siguiente();
  };
}

app.use((req, res, siguiente) => {
  res.locals.usuario = req.session.usuario || null;
  siguiente();
});

app.get("/", (req, res) => res.redirect("/panel"));

app.get("/acceso", (req, res) => {
  if (req.session.usuario) return res.redirect("/panel");
  const motivos = {
    sesion: "Tienes que iniciar sesión para entrar ahí.",
    salio: "Cerraste sesión correctamente.",
    registrado: "Tu cuenta quedó creada. Ya puedes entrar.",
  };
  res.render("acceso", { error: motivos[req.query.motivo] || null, correo: "" });
});

app.post("/acceso", (req, res) => {
  const correo = (req.body.correo || "").trim().toLowerCase();
  const clave = req.body.contrasena || "";

  const fallo = (mensaje) =>
    res.status(401).render("acceso", { error: mensaje, correo });

  if (!correo || !clave) {
    return fallo("Escribe tu correo y tu contraseña.");
  }

  const usuario = consultas.porCorreo.get(correo);

  // mismo mensaje en los dos casos para no revelar qué correos existen
  if (!usuario) {
    return fallo("Correo o contraseña incorrectos.");
  }

  if (!bcrypt.compareSync(clave, usuario.contrasena)) {
    return fallo("Correo o contraseña incorrectos.");
  }

  if (!usuario.habilitado) {
    return fallo("Esta cuenta está deshabilitada. Habla con el administrador.");
  }

  const roles = consultas.rolesDe.all(usuario.id).map((r) => r.nombre);
  const permisos = consultas.permisosDe.all(usuario.id).map((p) => p.clave);

  consultas.marcarAcceso.run(ahora(), usuario.id);

  // id nuevo de sesión al entrar, para que no valga el anterior
  req.session.regenerate((err) => {
    if (err) return fallo("No se pudo abrir la sesión, intenta de nuevo.");
    req.session.usuario = {
      id: usuario.id,
      nombre: usuario.nombre,
      correo: usuario.correo,
      roles,
      permisos,
    };
    res.redirect("/panel");
  });
});

app.get("/registro", (req, res) => {
  res.render("registro", { error: null, datos: {} });
});

app.post("/registro", (req, res) => {
  const nombre = (req.body.nombre || "").trim();
  const correo = (req.body.correo || "").trim().toLowerCase();
  const clave = req.body.contrasena || "";
  const repite = req.body.repite || "";
  const datos = { nombre, correo };

  const fallo = (mensaje) =>
    res.status(400).render("registro", { error: mensaje, datos });

  if (nombre.length < 3) return fallo("Escribe tu nombre completo.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return fallo("El correo no tiene un formato válido.");
  if (clave.length < 8) return fallo("La contraseña debe tener al menos 8 caracteres.");
  if (!/[A-Za-z]/.test(clave) || !/[0-9]/.test(clave)) return fallo("La contraseña debe llevar letras y números.");
  if (clave !== repite) return fallo("Las dos contraseñas no son iguales.");
  if (consultas.porCorreo.get(correo)) return fallo("Ese correo ya está registrado.");

  const hash = bcrypt.hashSync(clave, 10);
  const nuevo = consultas.crear.run(nombre, correo, hash, ahora());

  // el rol se fija aquí, no se toma del formulario
  consultas.ligarRol.run(nuevo.lastInsertRowid, "Usuario");

  res.redirect("/acceso?motivo=registrado");
});

app.post("/salir", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("resound.sid");
    res.redirect("/acceso?motivo=salio");
  });
});

app.get("/panel", pideSesion, (req, res) => {
  res.render("panel", { permisosPorRol: consultas.permisosPorRol.all() });
});

app.get("/panel/cotizaciones", pidePermiso("ver_cotizaciones"), (req, res) => {
  const u = req.session.usuario;
  const puedeVerTodas =
    u.permisos.includes("gestionar_usuarios") || u.permisos.includes("editar_catalogo");
  const lista = puedeVerTodas
    ? consultas.cotizaciones.all()
    : consultas.cotizacionesDe.all(u.id);
  res.render("cotizaciones", { lista, puedeVerTodas });
});

app.get("/panel/catalogo", pidePermiso("editar_catalogo"), (req, res) => {
  res.render("catalogo");
});

app.get("/panel/usuarios", pidePermiso("gestionar_usuarios"), (req, res) => {
  res.render("usuarios", { lista: consultas.todos.all() });
});

app.post("/panel/usuarios/:id/estado", pidePermiso("gestionar_usuarios"), (req, res) => {
  const id = Number(req.params.id);
  const usuario = consultas.porId.get(id);
  if (usuario) {
    // no se borra, solo se deshabilita
    consultas.cambiarEstado.run(usuario.habilitado ? 0 : 1, id);
  }
  res.redirect("/panel/usuarios");
});

app.get("/panel/reportes", pidePermiso("ver_reportes"), (req, res) => {
  const cot = consultas.cotizaciones.all();
  const total = cot.reduce((s, c) => s + c.total, 0);
  res.render("reportes", { cantidad: cot.length, total });
});

app.use((req, res) => {
  res.status(404).render("prohibido", {
    usuario: req.session.usuario || null,
    permiso: null,
  });
});

app.listen(PUERTO, "0.0.0.0", () => {
  console.log(`Panel de RESOUND escuchando en el puerto ${PUERTO}`);
});
