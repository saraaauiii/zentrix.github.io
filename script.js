let carrito = [];
let total = 0;
let contador = 0;

/* ===================== CARRITO MEJORADO ===================== */
function agregarCarrito(producto, precio, boton) {
  let existente = carrito.find(p => p.nombre === producto);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({ nombre: producto, precio: precio, cantidad: 1 });
  }

  contador++;
  actualizarCarrito();
  actualizarContador();

  /* ANIMACIÓN BOTÓN */
  if (boton) {
    boton.textContent = "✔ Agregado";
    boton.classList.add("agregado");

    setTimeout(() => {
      boton.textContent = "Comprar";
      boton.classList.remove("agregado");
    }, 1500);
  }
}

function actualizarCarrito() {
  let lista = document.getElementById("listaCarrito");
  lista.innerHTML = "";
  total = 0;

  carrito.forEach((item, index) => {
    let li = document.createElement("li");
    li.textContent = `${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}`;

    let btn = document.createElement("button");
    btn.textContent = "❌";

    btn.onclick = () => {
      contador -= item.cantidad;
      carrito.splice(index, 1);
      actualizarCarrito();
      actualizarContador();
    };

    li.appendChild(btn);
    lista.appendChild(li);

    total += item.precio * item.cantidad;
  });

  document.getElementById("total").textContent = total;
}

function vaciarCarrito() {
  carrito = [];
  contador = 0;
  actualizarCarrito();
  actualizarContador();
}

/* CONTADOR */
function actualizarContador() {
  let contadorHTML = document.getElementById("contadorCarrito");
  if (contadorHTML) {
    contadorHTML.textContent = contador;
  }
}

/* ===================== FAVORITOS ❤️ ===================== */
function toggleFavorito(btn) {
  btn.classList.toggle("activo");
}

/* ===================== BUSCADOR 🔎 ===================== */
function filtrarProductos() {
  let input = document.getElementById("buscador").value.toLowerCase();
  let productos = document.querySelectorAll(".producto");

  productos.forEach(p => {
    let texto = p.innerText.toLowerCase();
    p.style.display = texto.includes(input) ? "block" : "none";
  });
}

/* ===================== OTROS ===================== */

function modoOscuro() {
  document.body.classList.toggle("dark");
}

function toggleInfo(element) {
  let info = element.querySelector(".info");
  if(info) {
    info.style.display = info.style.display === "block" ? "none" : "block";
  }
}

/* ===================== FORMULARIO ===================== */
function validarFormulario() {

  let nombre = document.getElementById("nombre");
  let email = document.getElementById("email");
  let mensaje = document.getElementById("mensaje");

  let valido = true;

  document.querySelectorAll(".error-text").forEach(e => e.textContent = "");
  document.querySelectorAll("input, textarea").forEach(e => e.classList.remove("error"));

  if (nombre.value.trim() === "") {
    document.getElementById("errorNombre").textContent = "Ingresa tu nombre";
    nombre.classList.add("error");
    valido = false;
  }

  if (email.value.trim() === "") {
    document.getElementById("errorEmail").textContent = "Ingresa tu correo";
    email.classList.add("error");
    valido = false;
  }

  if (mensaje.value.trim() === "") {
    document.getElementById("errorMensaje").textContent = "Escribe un mensaje";
    mensaje.classList.add("error");
    valido = false;
  }

  if (valido) {
    document.getElementById("mensajeExito").style.display = "block";
    document.querySelector("form").reset();
  }

  return false;
}

/* ===================== MATERIALES ===================== */
function mostrar(tipo) {
  document.getElementById("materiales").style.display = "none";

  ocultarMateriales();

  document.getElementById(tipo).style.display = "block";
}

function volver() {
  document.getElementById("materiales").style.display = "block";
  ocultarMateriales();
}

function ocultarMateriales() {
  document.getElementById("telas").style.display = "none";
  document.getElementById("cueros").style.display = "none";
  document.getElementById("madera").style.display = "none";
}

document.addEventListener("DOMContentLoaded", function () {
  ocultarMateriales();
});