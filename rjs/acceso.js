const CLAVE_SESION = "gamestore_sesion";

function guardarSesion(valor) {
  if (!valor) return;
  try {
    localStorage.setItem(CLAVE_SESION, valor);
  } catch (err) {
    // por si falla localStorage en algun navegador
  }
}

function mostrarFormulario(tipo) {
  const esLogin = tipo === "login";
  const esRegistro = tipo === "registro";

  document.getElementById("vista-login").classList.toggle("activa", esLogin);
  document.getElementById("vista-registro").classList.toggle("activa", esRegistro);

  document.getElementById("btn-tab-login").classList.toggle("activo", esLogin);
  document.getElementById("btn-tab-registro").classList.toggle("activo", esRegistro);
}

function mostrarExito() {
  Swal.fire({
    icon: "success",
    title: "accion completa con exito",
    background: "#161616",
    color: "#e5e5e5",
    confirmButtonColor: "#ff6b00"
  });
}

// registro de cuenta
const formRegistro = document.getElementById("form-registro");
formRegistro.addEventListener("submit", function(evento) {
  evento.preventDefault();

  const usuario = document.getElementById("reg-usuario").value.trim();
  const correo = document.getElementById("reg-correo").value.trim();

  if (usuario !== "") {
    guardarSesion(usuario);
  } else if (correo !== "") {
    guardarSesion(correo);
  }

  mostrarExito();
});

// inicio de sesion
const formLogin = document.getElementById("form-login");
formLogin.addEventListener("submit", function(evento) {
  evento.preventDefault();

  const usuario = document.getElementById("login-usuario").value.trim();
  if (usuario !== "") {
    guardarSesion(usuario);
  }

  mostrarExito();
});