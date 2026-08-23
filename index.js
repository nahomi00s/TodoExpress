/* =====================================================
   1. CAMBIO DE PÁGINAS (SPA)
===================================================== */
function mostrarPagina(idPagina) {
  const paginas = document.querySelectorAll('.pagina');
  paginas.forEach(pagina => {
    pagina.style.display = 'none';
  });

  const paginaObjetivo = document.getElementById(idPagina);
  if (paginaObjetivo) {
    paginaObjetivo.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/* =====================================================
   2. LÓGICA DEL CARRITO DE COMPRAS
===================================================== */
let carrito = [];

// Hacer la función global para que funcione el onclick del HTML
window.eliminarDelCarrito = function(index) {
  carrito.splice(index, 1);
  actualizarCarritoHTML();
};

function actualizarCarritoHTML() {
  const listaCarrito = document.getElementById('listaCarrito');
  const contadorCarrito = document.querySelector('.contador-carrito');
  const totalMonto = document.getElementById('totalMonto');

  if (!listaCarrito || !contadorCarrito || !totalMonto) return;

  listaCarrito.innerHTML = '';
  let total = 0;
  let contadorTotal = 0;

  if (carrito.length === 0) {
    listaCarrito.innerHTML = '<p>El carrito está vacío</p>';
  } else {
    carrito.forEach((producto, index) => {
      const subtotal = producto.precio * producto.cantidad;
      total += subtotal;
      contadorTotal += producto.cantidad;

      const item = document.createElement('div');
      item.classList.add('item-carrito');
      item.innerHTML = `
        <div>
          <h4>${producto.nombre}</h4>
          <p>L. ${producto.precio.toLocaleString()} x ${producto.cantidad}</p>
          <span>Subtotal: L. ${subtotal.toLocaleString()}</span>
        </div>
        <button onclick="eliminarDelCarrito(${index})">
          🗑️
        </button>
      `;
      listaCarrito.appendChild(item);
    });
  }

  contadorCarrito.textContent = contadorTotal;
  totalMonto.textContent = `L. ${total.toLocaleString()}`;
}

function agregarAlCarrito(nombre, precio) {
  const panelCarrito = document.getElementById('panelCarrito');
  const productoExistente = carrito.find(item => item.nombre === nombre);

  if (productoExistente) {
    productoExistente.cantidad++;
  } else {
    carrito.push({ nombre, precio, cantidad: 1 });
  }

  actualizarCarritoHTML();
  if (panelCarrito) panelCarrito.classList.add('mostrar');
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  const abrirCarritoBtn = document.getElementById('abrirCarrito');
  const cerrarCarritoBtn = document.getElementById('cerrarCarrito');
  const panelCarrito = document.getElementById('panelCarrito');

  // Abrir y Cerrar Carrito
  if (abrirCarritoBtn && panelCarrito) {
    abrirCarritoBtn.addEventListener('click', () => panelCarrito.classList.add('mostrar'));
  }

  if (cerrarCarritoBtn && panelCarrito) {
    cerrarCarritoBtn.addEventListener('click', () => panelCarrito.classList.remove('mostrar'));
  }

  // Detectar clics en "Agregar al carrito"
  document.addEventListener('click', (e) => {
    const boton = e.target.closest('.agregar-carrito');
    if (boton) {
      const nombre = boton.getAttribute('data-nombre');
      const precio = parseFloat(boton.getAttribute('data-precio'));

      if (nombre && !isNaN(precio)) {
        agregarAlCarrito(nombre, precio);
      }
    }
  });

  /* =====================================================
     3. CARRUSEL DE IMÁGENES
  ===================================================== */
  const slides = document.querySelectorAll('.slide');
  const puntos = document.querySelectorAll('.puntos span');
  const btnAnterior = document.querySelector('.anterior');
  const btnSiguiente = document.querySelector('.siguiente');
  let indexSlide = 0;

  if (slides.length > 0) {
    function mostrarSlide(n) {
      slides.forEach(slide => slide.classList.remove('activo'));
      puntos.forEach(punto => punto.classList.remove('activo'));

      indexSlide = (n + slides.length) % slides.length;

      slides[indexSlide].classList.add('activo');
      if (puntos[indexSlide]) puntos[indexSlide].classList.add('activo');
    }

    if (btnSiguiente) btnSiguiente.addEventListener('click', () => mostrarSlide(indexSlide + 1));
    if (btnAnterior) btnAnterior.addEventListener('click', () => mostrarSlide(indexSlide - 1));

    puntos.forEach((punto, i) => {
      punto.addEventListener('click', () => mostrarSlide(i));
    });

    setInterval(() => mostrarSlide(indexSlide + 1), 5000);
  }
});
