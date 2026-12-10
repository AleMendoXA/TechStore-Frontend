// TECHSTORE - Frontend conectado al backend con sesiones Bearer
<<<<<<< HEAD
// Para probar en el PC con el backend local encendido:
const API = "http://localhost:3000/api";
// Para publicar en Render, cambiar la línea anterior por:
// const API = "https://techstore-backend-b8qh.onrender.com/api";
=======
const API = "https://techstore-backend-b8qh.onrender.com/api";
>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
const IMAGENES = "https://techstore-visual.onrender.com/";
const $ = (id) => document.getElementById(id);

const login = $("login"), registro = $("registro"), tienda = $("tienda");
const infoUsuario = $("info-usuario"), usuarioInput = $("usuario"), claveInput = $("clave");
const mostrarClave = $("mostrar-clave"), btnLogin = $("btn-login"), errorLogin = $("error-login");
<<<<<<< HEAD
=======
const nuevoCorreoInput = $("nuevo-correo");
>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
const nuevoUsuarioInput = $("nuevo-usuario"), nuevaClaveInput = $("nueva-clave"), errorRegistro = $("error-registro");
const buscador = $("buscador"), productosDiv = $("productos"), sinResultados = $("sin-resultados");
const carritoLista = $("carrito-lista"), carritoVacio = $("carrito-vacio"), contador = $("contador");
const totalSpan = $("total"), bienvenida = $("bienvenida"), btnPagar = $("btn-pagar"), mensajePago = $("mensaje-pago");

let carrito = [], productos = [], usuarioActual = "", rolActual = "", tokenSesion = "";
<<<<<<< HEAD
=======

// Elementos del formulario de recuperación (se crean en crearRecuperacion)
let recuperar, recUsuario, recClave, recConfirmar, errorRec, btnRec;
>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379

function formatoPrecio(valor) {
  return "$" + Number(valor).toLocaleString("es-CO", { maximumFractionDigits: 0 });
}
<<<<<<< HEAD
=======

>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
function mostrarMensaje(el, texto, tipo = "") {
  if (!el) return;
  el.textContent = texto;
  el.className = `mensaje ${tipo}`.trim();
}
function authHeaders() {
  return { "Content-Type": "application/json", Authorization: `Bearer ${tokenSesion}` };
}
function crearPaneles() {
  const cambio = document.createElement("section");
  cambio.id = "panel-cambio";
  cambio.className = "panel-extra oculto";
  cambio.innerHTML = `
    <h2>Cambiar contraseña</h2>
    <p class="texto-suave" id="texto-cambio">Actualiza tu contraseña para continuar.</p>
    <label class="campo">Contraseña actual<input id="clave-actual" type="password" autocomplete="current-password"></label>
    <label class="campo">Nueva contraseña<input id="clave-nueva" type="password" autocomplete="new-password"></label>
    <label class="campo">Confirmar nueva contraseña<input id="clave-confirmar" type="password" autocomplete="new-password"></label>
    <p id="error-cambio" class="mensaje"></p>
    <button id="btn-cambiar" class="boton-principal">Actualizar contraseña</button>`;
  document.body.appendChild(cambio);

<<<<<<< HEAD
  const admin = document.createElement("section");
  admin.id = "panel-admin";
  admin.className = "panel-extra oculto";
  admin.innerHTML = `
    <div class="panel-titulo"><div><h2>Administración de usuarios</h2>
    <p class="texto-suave">Verifica la identidad del usuario antes de restablecer su acceso.</p></div>
    <button id="btn-actualizar-usuarios" class="boton-secundario boton-auto">Actualizar lista</button></div>
    <p id="mensaje-admin" class="mensaje"></p>
    <div class="tabla-contenedor"><table class="tabla-usuarios">
    <thead><tr><th>Usuario</th><th>Rol</th><th>Estado</th><th>Acción</th></tr></thead>
    <tbody id="lista-usuarios"><tr><td colspan="4">Pulsa «Actualizar lista».</td></tr></tbody>
    </table></div><div id="resultado-temporal" class="resultado-temporal oculto"></div>`;
  document.body.appendChild(admin);

  const cuenta = document.createElement("section");
  cuenta.id = "panel-cuenta";
  cuenta.className = "panel-extra oculto";
  cuenta.innerHTML = `
    <h2>Desactivar mi cuenta</h2>
    <p class="texto-suave">Se desactivará el acceso a tu cuenta. Tu historial de pedidos se conservará.</p>
    <label class="campo">Confirma tu contraseña<input id="clave-eliminar" type="password" autocomplete="current-password"></label>
    <p id="mensaje-cuenta" class="mensaje"></p>
    <button id="btn-eliminar-cuenta" class="boton-peligro">Desactivar mi cuenta</button>`;
  document.body.appendChild(cuenta);

  const controles = document.createElement("div");
  controles.id = "controles-cuenta";
  controles.className = "controles-cuenta";
  controles.innerHTML = `
    <button id="btn-mi-clave" class="boton-secundario boton-auto">Cambiar contraseña</button>
    <button id="btn-mi-cuenta" class="boton-secundario boton-auto">Mi cuenta</button>
    <button id="btn-admin" class="boton-secundario boton-auto oculto">Administrar usuarios</button>`;
  infoUsuario.appendChild(controles);

  $("btn-cambiar").addEventListener("click", cambiarPassword);
  $("btn-actualizar-usuarios").addEventListener("click", cargarUsuarios);
  $("btn-eliminar-cuenta").addEventListener("click", desactivarCuenta);
  $("btn-mi-clave").addEventListener("click", () => mostrarPanel("panel-cambio"));
  $("btn-mi-cuenta").addEventListener("click", () => mostrarPanel("panel-cuenta"));
  $("btn-admin").addEventListener("click", () => { mostrarPanel("panel-admin"); cargarUsuarios(); });
}
function ocultarPaneles() {
  ["panel-cambio", "panel-admin", "panel-cuenta"].forEach(id => $(id).classList.add("oculto"));
}
function mostrarPanel(id) {
  ocultarPaneles();
  $(id).classList.remove("oculto");
  $(id).scrollIntoView({ behavior: "smooth", block: "start" });
}
function mostrarLogin() {
  registro.classList.add("oculto");
  login.classList.remove("oculto");
  mostrarMensaje(errorLogin, "");
  usuarioInput.focus();
}
function mostrarRegistro() {
  login.classList.add("oculto");
  registro.classList.remove("oculto");
  mostrarMensaje(errorRegistro, "");
  nuevoUsuarioInput.focus();
}
function abrirTienda(nombre, rol) {
  usuarioActual = nombre;
  rolActual = rol;
  bienvenida.textContent = `Sesión: ${nombre} (${rol})`;
  infoUsuario.classList.remove("oculto");
  login.classList.add("oculto");
  registro.classList.add("oculto");
  tienda.classList.remove("oculto");
  $("btn-admin").classList.toggle("oculto", rol !== "ADMINISTRADOR");
  ocultarPaneles();
  cargarProductos();
}
function cerrarInterfaz() {
  carrito = [];
  productos = [];
  usuarioActual = "";
  rolActual = "";
  tokenSesion = "";
  claveInput.value = "";
  claveInput.type = "password";
  mostrarClave.checked = false;
  mostrarCarrito();
  mostrarMensaje(mensajePago, "");
  tienda.classList.add("oculto");
  infoUsuario.classList.add("oculto");
  ocultarPaneles();
  $("btn-admin").classList.add("oculto");
  mostrarLogin();
}
async function iniciarSesion() {
  const username = usuarioInput.value.trim();
=======
function authHeaders() {
  return { "Content-Type": "application/json", Authorization: `Bearer ${tokenSesion}` };
}

// =====================================================
// FORMULARIO DE RECUPERACIÓN (sin correo)
// =====================================================

function crearRecuperacion() {
  recuperar = document.createElement("main");
  recuperar.id = "recuperar";
  recuperar.className = "tarjeta-login oculto";
  recuperar.innerHTML = `
    <div class="icono-login">🔑</div>
    <h2>Recuperar contraseña</h2>
    <p class="texto-suave centrado">Escribe tu usuario y tu nueva contraseña</p>

    <label class="campo">
      Usuario
      <input id="recuperar-usuario" type="text" placeholder="Escribe tu usuario" autocomplete="username">
    </label>

    <label class="campo">
      Nueva contraseña
      <input id="recuperar-clave" type="password" placeholder="Mínimo 8 caracteres" autocomplete="new-password">
    </label>

    <label class="campo">
      Confirmar nueva contraseña
      <input id="recuperar-confirmar" type="password" placeholder="Repite la nueva contraseña" autocomplete="new-password">
    </label>

    <p id="error-recuperar" class="mensaje"></p>

    <button id="btn-recuperar" class="boton-principal">Guardar nueva contraseña</button>

    <button id="btn-volver-recuperar" class="boton-secundario">Volver a iniciar sesión</button>`;

  login.after(recuperar);

  recUsuario = $("recuperar-usuario");
  recClave = $("recuperar-clave");
  recConfirmar = $("recuperar-confirmar");
  errorRec = $("error-recuperar");
  btnRec = $("btn-recuperar");

  btnRec.addEventListener("click", recuperarContrasena);
  $("btn-volver-recuperar").addEventListener("click", mostrarLogin);
}

function abrirRecuperacion() {
  login.classList.add("oculto");
  registro.classList.add("oculto");
  recuperar.classList.remove("oculto");

  recUsuario.value = "";
  recClave.value = "";
  recConfirmar.value = "";
  mostrarMensaje(errorRec, "");
  mostrarMensaje(errorLogin, "");
  recUsuario.focus();
}

async function recuperarContrasena() {
  const username = recUsuario.value.trim();
  const newPassword = recClave.value;
  const confirmar = recConfirmar.value;

  if (!username || !newPassword || !confirmar) {
    mostrarMensaje(errorRec, "Completa todos los campos.", "error");
    return;
  }

  if (newPassword !== confirmar) {
    mostrarMensaje(errorRec, "Las contraseñas nuevas no coinciden.", "error");
    return;
  }

  if (newPassword.length < 8) {
    mostrarMensaje(errorRec, "La nueva contraseña debe tener al menos 8 caracteres.", "error");
    return;
  }

  btnRec.disabled = true;
  btnRec.textContent = "Guardando...";
  mostrarMensaje(errorRec, "");

  try {
    const r = await fetch(`${API}/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, newPassword })
    });

    const d = await r.json().catch(() => ({}));

    if (!r.ok) {
      mostrarMensaje(errorRec, d.mensaje || "No se pudo cambiar la contraseña.", "error");
      return;
    }

    recUsuario.value = "";
    recClave.value = "";
    recConfirmar.value = "";

    mostrarLogin();
    usuarioInput.value = username;
    mostrarMensaje(errorLogin, d.mensaje || "Contraseña actualizada. Ya puedes iniciar sesión.", "exito");

  } catch {
    mostrarMensaje(errorRec, "No hay conexión con el servidor.", "error");
  } finally {
    btnRec.disabled = false;
    btnRec.textContent = "Guardar nueva contraseña";
  }
}

// =====================================================
// PANELES DE LA SESIÓN
// =====================================================

function crearPaneles() {
  const cambio = document.createElement("section");
  cambio.id = "panel-cambio";
  cambio.className = "panel-extra oculto";
  cambio.innerHTML = `
    <h2>Cambiar contraseña</h2>
    <p class="texto-suave" id="texto-cambio">Actualiza tu contraseña para continuar.</p>
    <label class="campo">Contraseña actual<input id="clave-actual" type="password" autocomplete="current-password"></label>
    <label class="campo">Nueva contraseña<input id="clave-nueva" type="password" autocomplete="new-password"></label>
    <label class="campo">Confirmar nueva contraseña<input id="clave-confirmar" type="password" autocomplete="new-password"></label>
    <p id="error-cambio" class="mensaje"></p>
    <button id="btn-cambiar" class="boton-principal">Actualizar contraseña</button>`;
  document.body.appendChild(cambio);

  const admin = document.createElement("section");
  admin.id = "panel-admin";
  admin.className = "panel-extra oculto";
  admin.innerHTML = `
    <div class="panel-titulo"><div><h2>Administración de usuarios</h2>
    <p class="texto-suave">Verifica la identidad del usuario antes de restablecer su acceso.</p></div>
    <button id="btn-actualizar-usuarios" class="boton-secundario boton-auto">Actualizar lista</button></div>
    <p id="mensaje-admin" class="mensaje"></p>
    <div class="tabla-contenedor"><table class="tabla-usuarios">
    <thead><tr><th>Usuario</th><th>Rol</th><th>Estado</th><th>Acción</th></tr></thead>
    <tbody id="lista-usuarios"><tr><td colspan="4">Pulsa «Actualizar lista».</td></tr></tbody>
    </table></div><div id="resultado-temporal" class="resultado-temporal oculto"></div>`;
  document.body.appendChild(admin);

  const cuenta = document.createElement("section");
  cuenta.id = "panel-cuenta";
  cuenta.className = "panel-extra oculto";
  cuenta.innerHTML = `
    <h2>Desactivar mi cuenta</h2>
    <p class="texto-suave">Se desactivará el acceso a tu cuenta. Tu historial de pedidos se conservará.</p>
    <label class="campo">Confirma tu contraseña<input id="clave-eliminar" type="password" autocomplete="current-password"></label>
    <p id="mensaje-cuenta" class="mensaje"></p>
    <button id="btn-eliminar-cuenta" class="boton-peligro">Desactivar mi cuenta</button>`;
  document.body.appendChild(cuenta);

  const controles = document.createElement("div");
  controles.id = "controles-cuenta";
  controles.className = "controles-cuenta";
  controles.innerHTML = `
    <button id="btn-mi-clave" class="boton-secundario boton-auto">Cambiar contraseña</button>
    <button id="btn-mi-cuenta" class="boton-secundario boton-auto">Mi cuenta</button>
    <button id="btn-admin" class="boton-secundario boton-auto oculto">Administrar usuarios</button>`;
  infoUsuario.appendChild(controles);

  $("btn-cambiar").addEventListener("click", cambiarPassword);
  $("btn-actualizar-usuarios").addEventListener("click", cargarUsuarios);
  $("btn-eliminar-cuenta").addEventListener("click", desactivarCuenta);
  $("btn-mi-clave").addEventListener("click", () => mostrarPanel("panel-cambio"));
  $("btn-mi-cuenta").addEventListener("click", () => mostrarPanel("panel-cuenta"));
  $("btn-admin").addEventListener("click", () => {
    mostrarPanel("panel-admin");
    cargarUsuarios();
  });
}

function ocultarPaneles() {
  ["panel-cambio", "panel-admin", "panel-cuenta"].forEach(id => $(id).classList.add("oculto"));
}

function mostrarPanel(id) {
  ocultarPaneles();
  $(id).classList.remove("oculto");
  $(id).scrollIntoView({ behavior: "smooth", block: "start" });
}

function mostrarLogin() {
  registro.classList.add("oculto");
  if (recuperar) recuperar.classList.add("oculto");
  login.classList.remove("oculto");
  mostrarMensaje(errorLogin, "");
  usuarioInput.focus();
}

function mostrarRegistro() {
  login.classList.add("oculto");
  if (recuperar) recuperar.classList.add("oculto");
  registro.classList.remove("oculto");
  mostrarMensaje(errorRegistro, "");
  nuevoUsuarioInput.focus();
}

function abrirTienda(nombre, rol) {
  usuarioActual = nombre;
  rolActual = rol;
  bienvenida.textContent = `Sesión: ${nombre} (${rol})`;
  infoUsuario.classList.remove("oculto");
  login.classList.add("oculto");
  registro.classList.add("oculto");
  if (recuperar) recuperar.classList.add("oculto");
  tienda.classList.remove("oculto");
  $("btn-admin").classList.toggle("oculto", rol !== "ADMINISTRADOR");
  ocultarPaneles();
  cargarProductos();
}

function cerrarInterfaz() {
  carrito = [];
  productos = [];
  usuarioActual = "";
  rolActual = "";
  tokenSesion = "";
  claveInput.value = "";
  claveInput.type = "password";
  mostrarClave.checked = false;
  mostrarCarrito();
  mostrarMensaje(mensajePago, "");
  tienda.classList.add("oculto");
  infoUsuario.classList.add("oculto");
  ocultarPaneles();
  $("btn-admin").classList.add("oculto");
  mostrarLogin();
}

async function iniciarSesion() {
  const username = usuarioInput.value.trim();

>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
  if (!username || !claveInput.value) {
    mostrarMensaje(errorLogin, "Escribe usuario y contraseña.", "error");
    return;
  }
<<<<<<< HEAD
  btnLogin.disabled = true;
  btnLogin.textContent = "Entrando...";
  mostrarMensaje(errorLogin, "");
  try {
    const r = await fetch(`${API}/login`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password: claveInput.value })
    });
    const d = await r.json().catch(() => ({}));
=======

  btnLogin.disabled = true;
  btnLogin.textContent = "Entrando...";
  mostrarMensaje(errorLogin, "");

  try {
    const r = await fetch(`${API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password: claveInput.value })
    });

    const d = await r.json().catch(() => ({}));

>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
    if (!r.ok) {
      mostrarMensaje(errorLogin, d.mensaje || "Usuario o contraseña incorrectos.", "error");
      return;
    }
<<<<<<< HEAD
=======

>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
    if (!d.token) {
      mostrarMensaje(errorLogin, "El servidor no devolvió el token de sesión.", "error");
      return;
    }
<<<<<<< HEAD
    tokenSesion = d.token;
    usuarioActual = d.username || username;
    rolActual = d.rol || "USUARIO";
=======

    tokenSesion = d.token;
    usuarioActual = d.username || username;
    rolActual = d.rol || "USUARIO";

>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
    if (d.debeCambiarPassword) {
      $("texto-cambio").textContent = "Tu contraseña es temporal. Debes cambiarla antes de entrar a la tienda.";
      $("clave-actual").value = claveInput.value;
      $("clave-nueva").value = "";
      $("clave-confirmar").value = "";
      login.classList.add("oculto");
      registro.classList.add("oculto");
<<<<<<< HEAD
=======
      if (recuperar) recuperar.classList.add("oculto");
>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
      infoUsuario.classList.add("oculto");
      mostrarPanel("panel-cambio");
    } else {
      abrirTienda(usuarioActual, rolActual);
      claveInput.value = "";
    }
<<<<<<< HEAD
  } catch {
    mostrarMensaje(errorLogin, "No hay conexión. Comprueba que el backend local esté encendido.", "error");
=======

  } catch {
    mostrarMensaje(errorLogin, "No hay conexión. Comprueba que el backend esté encendido.", "error");
>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
  } finally {
    btnLogin.disabled = false;
    btnLogin.textContent = "Entrar";
  }
}
<<<<<<< HEAD
async function cambiarPassword() {
  const currentPassword = $("clave-actual").value;
  const newPassword = $("clave-nueva").value;
  if (!currentPassword || !newPassword || !$("clave-confirmar").value) {
    mostrarMensaje($("error-cambio"), "Completa todos los campos.", "error"); return;
  }
  if (newPassword !== $("clave-confirmar").value) {
    mostrarMensaje($("error-cambio"), "Las contraseñas nuevas no coinciden.", "error"); return;
  }
  if (newPassword.length < 8) {
    mostrarMensaje($("error-cambio"), "La nueva contraseña debe tener al menos 8 caracteres.", "error"); return;
  }
  const b = $("btn-cambiar");
  b.disabled = true; b.textContent = "Actualizando...";
  try {
    const r = await fetch(`${API}/change-password`, {
      method: "POST", headers: authHeaders(),
      body: JSON.stringify({ currentPassword, newPassword })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { mostrarMensaje($("error-cambio"), d.mensaje || "No se pudo cambiar la contraseña.", "error"); return; }
=======

async function cambiarPassword() {
  const currentPassword = $("clave-actual").value;
  const newPassword = $("clave-nueva").value;

  if (!currentPassword || !newPassword || !$("clave-confirmar").value) {
    mostrarMensaje($("error-cambio"), "Completa todos los campos.", "error");
    return;
  }

  if (newPassword !== $("clave-confirmar").value) {
    mostrarMensaje($("error-cambio"), "Las contraseñas nuevas no coinciden.", "error");
    return;
  }

  if (newPassword.length < 8) {
    mostrarMensaje($("error-cambio"), "La nueva contraseña debe tener al menos 8 caracteres.", "error");
    return;
  }

  const b = $("btn-cambiar");
  b.disabled = true;
  b.textContent = "Actualizando...";

  try {
    const r = await fetch(`${API}/change-password`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ currentPassword, newPassword })
    });

    const d = await r.json().catch(() => ({}));

    if (!r.ok) {
      mostrarMensaje($("error-cambio"), d.mensaje || "No se pudo cambiar la contraseña.", "error");
      return;
    }

>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
    $("clave-actual").value = $("clave-nueva").value = $("clave-confirmar").value = "";
    claveInput.value = "";
    abrirTienda(usuarioActual, rolActual);
    mostrarMensaje(mensajePago, d.mensaje || "Contraseña actualizada.", "exito");
<<<<<<< HEAD
  } catch {
    mostrarMensaje($("error-cambio"), "No hay conexión con el servidor.", "error");
  } finally { b.disabled = false; b.textContent = "Actualizar contraseña"; }
}
async function registrarse() {
  const username = nuevoUsuarioInput.value.trim(), password = nuevaClaveInput.value;
  if (!username || !password) { mostrarMensaje(errorRegistro, "Escribe usuario y contraseña.", "error"); return; }
  try {
    const r = await fetch(`${API}/register`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { mostrarMensaje(errorRegistro, d.mensaje || "No se pudo crear la cuenta.", "error"); return; }
    nuevoUsuarioInput.value = ""; nuevaClaveInput.value = "";
    mostrarLogin(); usuarioInput.value = username;
    mostrarMensaje(errorLogin, d.mensaje || "Cuenta creada. Ya puedes iniciar sesión.", "exito");
  } catch { mostrarMensaje(errorRegistro, "No hay conexión con el servidor.", "error"); }
=======

  } catch {
    mostrarMensaje($("error-cambio"), "No hay conexión con el servidor.", "error");
  } finally {
    b.disabled = false;
    b.textContent = "Actualizar contraseña";
  }
}

// REGISTRO
async function registrarse() {
  const email = nuevoCorreoInput.value.trim().toLowerCase();
  const username = nuevoUsuarioInput.value.trim();
  const password = nuevaClaveInput.value;

  if (!email || !username || !password) {
    mostrarMensaje(errorRegistro, "Completa todos los campos.", "error");
    return;
  }

  if (!nuevoCorreoInput.validity.valid) {
    mostrarMensaje(errorRegistro, "Escribe un correo electrónico válido.", "error");
    return;
  }

  if (password.length < 6) {
    mostrarMensaje(errorRegistro, "La contraseña debe tener mínimo 6 caracteres.", "error");
    return;
  }

  try {
    const r = await fetch(`${API}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, email })
    });

    const d = await r.json().catch(() => ({}));

    if (!r.ok) {
      mostrarMensaje(errorRegistro, d.mensaje || "No se pudo crear la cuenta.", "error");
      return;
    }

    nuevoCorreoInput.value = "";
    nuevoUsuarioInput.value = "";
    nuevaClaveInput.value = "";

    mostrarLogin();
    usuarioInput.value = username;

    mostrarMensaje(errorLogin, d.mensaje || "Cuenta creada. Ya puedes iniciar sesión.", "exito");

  } catch {
    mostrarMensaje(errorRegistro, "No hay conexión con el servidor.", "error");
  }
>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
}
async function cargarProductos() {
  productosDiv.textContent = "Cargando productos...";

  try {
    const r = await fetch(`${API}/products`);
    if (!r.ok) throw new Error("No se pudieron cargar los productos.");
<<<<<<< HEAD
    productos = await r.json();
    mostrarProductos();
  } catch (e) { productosDiv.textContent = `Error al cargar productos: ${e.message}`; }
}
function crearImagen(p) {
  const box = document.createElement("div");
  box.className = "imagen-producto";
  if (!p.image_url) { box.textContent = "📦"; box.classList.add("sin-imagen"); return box; }
  const img = document.createElement("img");
  const ruta = String(p.image_url).trim();
  img.src = ruta.startsWith("http") ? ruta : IMAGENES + ruta.replace(/^\/+/, "");
  img.alt = p.name || "Imagen del producto";
  img.loading = "lazy";
  img.onerror = () => { img.remove(); box.textContent = "📦"; box.classList.add("sin-imagen"); };
  box.appendChild(img);
  return box;
}
function mostrarProductos() {
  const q = buscador.value.trim().toLowerCase();
  const filtrados = productos.filter(p =>
    (p.name || "").toLowerCase().includes(q) || (p.description || "").toLowerCase().includes(q));
  productosDiv.innerHTML = "";
  sinResultados.classList.toggle("oculto", filtrados.length > 0);
  filtrados.forEach(p => {
    const stock = Number(p.stock);
    const card = document.createElement("article"); card.className = "tarjeta-producto";
    const h = document.createElement("h3"); h.textContent = p.name;
    const desc = document.createElement("p"); desc.className = "descripcion"; desc.textContent = p.description || "";
    const price = document.createElement("p"); price.className = "precio"; price.textContent = formatoPrecio(p.price);
    const qty = document.createElement("p"); qty.className = stock <= 5 ? "stock stock-bajo" : "stock";
    qty.textContent = stock <= 5 ? `Últimas ${stock} unidades` : `Stock disponible: ${stock}`;
    const add = document.createElement("button"); add.className = "boton-agregar";
    add.textContent = "Agregar al carrito"; add.disabled = stock <= 0; add.addEventListener("click", () => agregar(p));
    card.append(crearImagen(p), h, desc, price, qty, add); productosDiv.appendChild(card);
  });
}
function agregar(p) {
  mostrarMensaje(mensajePago, "");
  const found = carrito.find(x => x.id === p.id);
  if (found && found.cantidad >= Number(p.stock)) {
    mostrarMensaje(mensajePago, "No hay más unidades disponibles.", "error"); return;
  }
  if (found) found.cantidad++;
  else carrito.push({ id: p.id, nombre: p.name, precio: Number(p.price), cantidad: 1 });
=======

    productos = await r.json();
    mostrarProductos();

  } catch (e) {
    productosDiv.textContent = `Error al cargar productos: ${e.message}`;
  }
}

function crearImagen(p) {
  const box = document.createElement("div");
  box.className = "imagen-producto";

  if (!p.image_url) {
    box.textContent = "📦";
    box.classList.add("sin-imagen");
    return box;
  }

  const img = document.createElement("img");
  const ruta = String(p.image_url).trim();
  img.src = ruta.startsWith("http") ? ruta : IMAGENES + ruta.replace(/^\/+/, "");
  img.alt = p.name || "Imagen del producto";
  img.loading = "lazy";

  img.onerror = () => {
    img.remove();
    box.textContent = "📦";
    box.classList.add("sin-imagen");
  };

  box.appendChild(img);
  return box;
}

function mostrarProductos() {
  const q = buscador.value.trim().toLowerCase();

  const filtrados = productos.filter(p =>
    (p.name || "").toLowerCase().includes(q) ||
    (p.description || "").toLowerCase().includes(q)
  );

  productosDiv.innerHTML = "";
  sinResultados.classList.toggle("oculto", filtrados.length > 0);

  filtrados.forEach(p => {
    const stock = Number(p.stock);
    const card = document.createElement("article");
    card.className = "tarjeta-producto";

    const h = document.createElement("h3");
    h.textContent = p.name;

    const desc = document.createElement("p");
    desc.className = "descripcion";
    desc.textContent = p.description || "";

    const price = document.createElement("p");
    price.className = "precio";
    price.textContent = formatoPrecio(p.price);

    const qty = document.createElement("p");
    qty.className = stock <= 5 ? "stock stock-bajo" : "stock";
    qty.textContent = stock <= 5 ? `Últimas ${stock} unidades` : `Stock disponible: ${stock}`;

    const add = document.createElement("button");
    add.className = "boton-agregar";
    add.textContent = "Agregar al carrito";
    add.disabled = stock <= 0;
    add.addEventListener("click", () => agregar(p));

    card.append(crearImagen(p), h, desc, price, qty, add);
    productosDiv.appendChild(card);
  });
}

function agregar(p) {
  mostrarMensaje(mensajePago, "");

  const found = carrito.find(x => x.id === p.id);

  if (found && found.cantidad >= Number(p.stock)) {
    mostrarMensaje(mensajePago, "No hay más unidades disponibles.", "error");
    return;
  }

  if (found) found.cantidad++;
  else carrito.push({ id: p.id, nombre: p.name, precio: Number(p.price), cantidad: 1 });

>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
  mostrarCarrito();
}
function sumarUno(id) {
<<<<<<< HEAD
  const item = carrito.find(x => x.id === id), p = productos.find(x => x.id === id);
  if (!item || !p) return;
  if (item.cantidad >= Number(p.stock)) { mostrarMensaje(mensajePago, "No hay más unidades disponibles.", "error"); return; }
  item.cantidad++; mostrarCarrito();
=======
  const item = carrito.find(x => x.id === id);
  const p = productos.find(x => x.id === id);

  if (!item || !p) return;

  if (item.cantidad >= Number(p.stock)) {
    mostrarMensaje(mensajePago, "No hay más unidades disponibles.", "error");
    return;
  }

  item.cantidad++;
  mostrarCarrito();
>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
}
function quitarUno(id) {
<<<<<<< HEAD
  const item = carrito.find(x => x.id === id); if (!item) return;
  item.cantidad--; if (item.cantidad <= 0) eliminar(id); else mostrarCarrito();
}
function eliminar(id) { carrito = carrito.filter(x => x.id !== id); mostrarCarrito(); }
function mostrarCarrito() {
  carritoLista.innerHTML = "";
  carritoVacio.classList.toggle("oculto", carrito.length > 0);
  let total = 0, unidades = 0;
  carrito.forEach(item => {
    total += item.precio * item.cantidad; unidades += item.cantidad;
    const li = document.createElement("li"); li.className = "item-carrito";
    const info = document.createElement("div"); info.className = "info-item";
    const strong = document.createElement("strong"); strong.textContent = item.nombre;
    const detail = document.createElement("span"); detail.className = "texto-suave";
    detail.textContent = `${item.cantidad} x ${formatoPrecio(item.precio)} = ${formatoPrecio(item.precio * item.cantidad)}`;
    info.append(strong, detail);
    const controls = document.createElement("div"); controls.className = "controles";
    const less = document.createElement("button"); less.className = "control"; less.textContent = "−"; less.addEventListener("click", () => quitarUno(item.id));
    const more = document.createElement("button"); more.className = "control"; more.textContent = "+"; more.addEventListener("click", () => sumarUno(item.id));
    const del = document.createElement("button"); del.className = "boton-eliminar"; del.textContent = "Eliminar"; del.addEventListener("click", () => eliminar(item.id));
    controls.append(less, more, del); li.append(info, controls); carritoLista.appendChild(li);
=======
  const item = carrito.find(x => x.id === id);
  if (!item) return;

  item.cantidad--;
  if (item.cantidad <= 0) eliminar(id);
  else mostrarCarrito();
}

function eliminar(id) {
  carrito = carrito.filter(x => x.id !== id);
  mostrarCarrito();
}

function mostrarCarrito() {
  carritoLista.innerHTML = "";
  carritoVacio.classList.toggle("oculto", carrito.length > 0);

  let total = 0;
  let unidades = 0;

  carrito.forEach(item => {
    total += item.precio * item.cantidad;
    unidades += item.cantidad;

    const li = document.createElement("li");
    li.className = "item-carrito";

    const info = document.createElement("div");
    info.className = "info-item";

    const strong = document.createElement("strong");
    strong.textContent = item.nombre;

    const detail = document.createElement("span");
    detail.className = "texto-suave";
    detail.textContent = `${item.cantidad} x ${formatoPrecio(item.precio)} = ${formatoPrecio(item.precio * item.cantidad)}`;

    info.append(strong, detail);

    const controls = document.createElement("div");
    controls.className = "controles";

    const less = document.createElement("button");
    less.className = "control";
    less.textContent = "−";
    less.addEventListener("click", () => quitarUno(item.id));

    const more = document.createElement("button");
    more.className = "control";
    more.textContent = "+";
    more.addEventListener("click", () => sumarUno(item.id));

    const del = document.createElement("button");
    del.className = "boton-eliminar";
    del.textContent = "Eliminar";
    del.addEventListener("click", () => eliminar(item.id));

    controls.append(less, more, del);
    li.append(info, controls);
    carritoLista.appendChild(li);
>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
  });
  totalSpan.textContent = formatoPrecio(total); contador.textContent = unidades; btnPagar.disabled = carrito.length === 0;
}
async function pagar() {
  if (!carrito.length || !tokenSesion) return;
<<<<<<< HEAD
  btnPagar.disabled = true; btnPagar.textContent = "Procesando...";
  mostrarMensaje(mensajePago, "");
  try {
    const r = await fetch(`${API}/orders`, {
      method: "POST", headers: authHeaders(),
      body: JSON.stringify({ items: carrito.map(x => ({ id: x.id, cantidad: x.cantidad })) })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) {
      mostrarMensaje(mensajePago, d.mensaje || "No se pudo registrar el pedido.", "error");
      if (r.status === 401) { await cerrarSesion(); mostrarMensaje(errorLogin, "La sesión expiró. Inicia sesión otra vez.", "error"); }
      return;
    }
    carrito = []; mostrarCarrito();
    mostrarMensaje(mensajePago, `Pedido #${d.pedido} registrado por ${formatoPrecio(d.total)}.`, "exito");
    await cargarProductos();
  } catch { mostrarMensaje(mensajePago, "No hay conexión con el servidor.", "error"); }
  finally { btnPagar.textContent = "Pagar"; btnPagar.disabled = carrito.length === 0; }
}
async function cargarUsuarios() {
  const tbody = $("lista-usuarios"), msg = $("mensaje-admin");
  tbody.innerHTML = "<tr><td colspan='4'>Cargando...</td></tr>";
  try {
    const r = await fetch(`${API}/admin/users`, { headers: authHeaders() });
    const users = await r.json().catch(() => ({}));
    if (!r.ok || !Array.isArray(users)) {
      tbody.innerHTML = "<tr><td colspan='4'>No se pudo cargar la lista.</td></tr>";
      mostrarMensaje(msg, users.mensaje || "Acceso denegado.", "error"); return;
    }
    tbody.innerHTML = "";
    users.forEach(u => {
      const tr = document.createElement("tr");
      const name = document.createElement("td"); name.textContent = u.username;
      const role = document.createElement("td"); role.textContent = u.rol;
      const state = document.createElement("td");
      state.textContent = !u.activo ? "Desactivado" : (u.debe_cambiar_password ? "Debe cambiar contraseña" : "Activo");
      const action = document.createElement("td");
      if (u.activo && u.rol !== "ADMINISTRADOR" && u.username !== usuarioActual) {
        const b = document.createElement("button"); b.className = "boton-secundario boton-tabla";
        b.textContent = "Restablecer contraseña"; b.addEventListener("click", () => resetPassword(u.username)); action.appendChild(b);
      } else action.textContent = "—";
      tr.append(name, role, state, action); tbody.appendChild(tr);
    });
    mostrarMensaje(msg, `${users.length} cuentas encontradas.`, "exito");
  } catch { tbody.innerHTML = "<tr><td colspan='4'>Error de conexión.</td></tr>"; mostrarMensaje(msg, "No hay conexión con el servidor.", "error"); }
}
async function resetPassword(username) {
  if (!confirm(`Confirma que verificaste la identidad de ${username} antes de restablecer su contraseña.`)) return;
  const result = $("resultado-temporal"); result.classList.add("oculto"); result.innerHTML = "";
  try {
    const r = await fetch(`${API}/admin/reset-password`, {
      method: "POST", headers: authHeaders(), body: JSON.stringify({ username })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { mostrarMensaje($("mensaje-admin"), d.mensaje || "No se pudo restablecer.", "error"); return; }
    const title = document.createElement("strong"); title.textContent = `Contraseña temporal de ${d.username}:`;
    const code = document.createElement("code"); code.textContent = d.temporaryPassword;
    const note = document.createElement("p"); note.textContent = "Entrégala directamente al usuario. Deberá cambiarla al iniciar sesión.";
    const copy = document.createElement("button"); copy.className = "boton-secundario boton-auto"; copy.textContent = "Copiar";
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(d.temporaryPassword); copy.textContent = "Copiada"; }
      catch { mostrarMensaje($("mensaje-admin"), "Selecciona y copia la contraseña manualmente.", "error"); }
    });
    result.append(title, code, note, copy); result.classList.remove("oculto");
    mostrarMensaje($("mensaje-admin"), "Contraseña temporal generada; las sesiones anteriores fueron revocadas.", "exito");
    await cargarUsuarios();
  } catch { mostrarMensaje($("mensaje-admin"), "No hay conexión con el servidor.", "error"); }
}
async function desactivarCuenta() {
  const password = $("clave-eliminar").value;
  if (!password) { mostrarMensaje($("mensaje-cuenta"), "Escribe tu contraseña.", "error"); return; }
  if (!confirm("¿Desactivar tu cuenta? El historial de pedidos se conservará.")) return;
  const b = $("btn-eliminar-cuenta"); b.disabled = true;
  try {
    const r = await fetch(`${API}/account/delete`, {
      method: "POST", headers: authHeaders(), body: JSON.stringify({ password })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { mostrarMensaje($("mensaje-cuenta"), d.mensaje || "No se pudo desactivar.", "error"); return; }
    cerrarInterfaz(); mostrarMensaje(errorLogin, d.mensaje || "Cuenta desactivada.", "exito");
  } catch { mostrarMensaje($("mensaje-cuenta"), "No hay conexión con el servidor.", "error"); }
  finally { b.disabled = false; }
}
async function cerrarSesion() {
  const token = tokenSesion;
  if (token) {
    try { await fetch(`${API}/logout`, { method: "POST", headers: { Authorization: `Bearer ${token}` } }); }
    catch { /* Se limpia la sesión local aunque falle la petición. */ }
=======

  btnPagar.disabled = true;
  btnPagar.textContent = "Procesando...";
  mostrarMensaje(mensajePago, "");

  try {
    const r = await fetch(`${API}/orders`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({
        items: carrito.map(x => ({ id: x.id, cantidad: x.cantidad }))
      })
    });

    const d = await r.json().catch(() => ({}));

    if (!r.ok) {
      mostrarMensaje(mensajePago, d.mensaje || "No se pudo registrar el pedido.", "error");

      if (r.status === 401) {
        await cerrarSesion();
        mostrarMensaje(errorLogin, "La sesión expiró. Inicia sesión otra vez.", "error");
      }
      return;
    }

    carrito = [];
    mostrarCarrito();
    mostrarMensaje(mensajePago, `Pedido #${d.pedido} registrado por ${formatoPrecio(d.total)}.`, "exito");
    await cargarProductos();

  } catch {
    mostrarMensaje(mensajePago, "No hay conexión con el servidor.", "error");
  } finally {
    btnPagar.textContent = "Pagar";
    btnPagar.disabled = carrito.length === 0;
>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
  }
  cerrarInterfaz();
}

<<<<<<< HEAD
$("btn-login").addEventListener("click", iniciarSesion);
=======
async function cargarUsuarios() {
  const tbody = $("lista-usuarios");
  const msg = $("mensaje-admin");

  tbody.innerHTML = "<tr><td colspan='4'>Cargando...</td></tr>";

  try {
    const r = await fetch(`${API}/admin/users`, { headers: authHeaders() });
    const users = await r.json().catch(() => ({}));

    if (!r.ok || !Array.isArray(users)) {
      tbody.innerHTML = "<tr><td colspan='4'>No se pudo cargar la lista.</td></tr>";
      mostrarMensaje(msg, users.mensaje || "Acceso denegado.", "error");
      return;
    }

    tbody.innerHTML = "";

    users.forEach(u => {
      const tr = document.createElement("tr");

      const name = document.createElement("td");
      name.textContent = u.username;

      const role = document.createElement("td");
      role.textContent = u.rol;

      const state = document.createElement("td");
      state.textContent = !u.activo ? "Desactivado" : (u.debe_cambiar_password ? "Debe cambiar contraseña" : "Activo");

      const action = document.createElement("td");

      if (u.activo && u.rol !== "ADMINISTRADOR" && u.username !== usuarioActual) {
        const b = document.createElement("button");
        b.className = "boton-secundario boton-tabla";
        b.textContent = "Restablecer contraseña";
        b.addEventListener("click", () => resetPassword(u.username));
        action.appendChild(b);
      } else {
        action.textContent = "—";
      }

      tr.append(name, role, state, action);
      tbody.appendChild(tr);
    });

    mostrarMensaje(msg, `${users.length} cuentas encontradas.`, "exito");

  } catch {
    tbody.innerHTML = "<tr><td colspan='4'>Error de conexión.</td></tr>";
    mostrarMensaje(msg, "No hay conexión con el servidor.", "error");
  }
}

async function resetPassword(username) {
  if (!confirm(`Confirma que verificaste la identidad de ${username} antes de restablecer su contraseña.`)) return;

  const result = $("resultado-temporal");
  result.classList.add("oculto");
  result.innerHTML = "";

  try {
    const r = await fetch(`${API}/admin/reset-password`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ username })
    });

    const d = await r.json().catch(() => ({}));

    if (!r.ok) {
      mostrarMensaje($("mensaje-admin"), d.mensaje || "No se pudo restablecer.", "error");
      return;
    }

    const title = document.createElement("strong");
    title.textContent = `Contraseña temporal de ${d.username}:`;

    const code = document.createElement("code");
    code.textContent = d.temporaryPassword;

    const note = document.createElement("p");
    note.textContent = "Entrégala directamente al usuario. Deberá cambiarla al iniciar sesión.";

    const copy = document.createElement("button");
    copy.className = "boton-secundario boton-auto";
    copy.textContent = "Copiar";

    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(d.temporaryPassword);
        copy.textContent = "Copiada";
      } catch {
        mostrarMensaje($("mensaje-admin"), "Selecciona y copia la contraseña manualmente.", "error");
      }
    });

    result.append(title, code, note, copy);
    result.classList.remove("oculto");

    mostrarMensaje($("mensaje-admin"), "Contraseña temporal generada; las sesiones anteriores fueron revocadas.", "exito");
    await cargarUsuarios();

  } catch {
    mostrarMensaje($("mensaje-admin"), "No hay conexión con el servidor.", "error");
  }
}

async function desactivarCuenta() {
  const password = $("clave-eliminar").value;

  if (!password) {
    mostrarMensaje($("mensaje-cuenta"), "Escribe tu contraseña.", "error");
    return;
  }

  if (!confirm("¿Desactivar tu cuenta? El historial de pedidos se conservará.")) return;

  const b = $("btn-eliminar-cuenta");
  b.disabled = true;

  try {
    const r = await fetch(`${API}/account/delete`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ password })
    });

    const d = await r.json().catch(() => ({}));

    if (!r.ok) {
      mostrarMensaje($("mensaje-cuenta"), d.mensaje || "No se pudo desactivar.", "error");
      return;
    }

    cerrarInterfaz();
    mostrarMensaje(errorLogin, d.mensaje || "Cuenta desactivada.", "exito");

  } catch {
    mostrarMensaje($("mensaje-cuenta"), "No hay conexión con el servidor.", "error");
  } finally {
    b.disabled = false;
  }
}

async function cerrarSesion() {
  const token = tokenSesion;

  if (token) {
    try {
      await fetch(`${API}/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch {
      // Se limpia la sesión local aunque falle la petición.
    }
  }

  cerrarInterfaz();
}

// =====================================================
// EVENTOS
// =====================================================

$("btn-login").addEventListener("click", iniciarSesion);

// Abre el formulario de recuperación (usuario + nueva contraseña)
$("btn-olvide").addEventListener("click", abrirRecuperacion);

>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
$("btn-ir-registro").addEventListener("click", mostrarRegistro);
$("btn-registrar").addEventListener("click", registrarse);
$("btn-volver-login").addEventListener("click", mostrarLogin);
$("btn-salir").addEventListener("click", cerrarSesion);
btnPagar.addEventListener("click", pagar);
<<<<<<< HEAD
usuarioInput.addEventListener("keydown", e => { if (e.key === "Enter") claveInput.focus(); });
claveInput.addEventListener("keydown", e => { if (e.key === "Enter") iniciarSesion(); });
nuevaClaveInput.addEventListener("keydown", e => { if (e.key === "Enter") registrarse(); });
mostrarClave.addEventListener("change", () => { claveInput.type = mostrarClave.checked ? "text" : "password"; });
buscador.addEventListener("input", mostrarProductos);

crearPaneles();
mostrarCarrito();
=======

usuarioInput.addEventListener("keydown", e => {
  if (e.key === "Enter") claveInput.focus();
});

claveInput.addEventListener("keydown", e => {
  if (e.key === "Enter") iniciarSesion();
});

nuevaClaveInput.addEventListener("keydown", e => {
  if (e.key === "Enter") registrarse();
});

mostrarClave.addEventListener("change", () => {
  claveInput.type = mostrarClave.checked ? "text" : "password";
});

buscador.addEventListener("input", mostrarProductos);

crearRecuperacion();
crearPaneles();
mostrarCarrito();
>>>>>>> 111dc38e50f714430ea43c9fbf2f1bec3b49b379
