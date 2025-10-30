document.addEventListener('DOMContentLoaded', function () {
  // año en footer (previene error si no existe)
  const anioEl = document.getElementById('anio');
  if (anioEl) anioEl.textContent = new Date().getFullYear();

  // activar estado de nav según scroll usando IntersectionObserver (evita errores y es eficiente)
  initNavObserver();
});

// ------------------ FUNCIONES que usan `this` y eventos ------------------

// Hover sobre elemento (ejemplo para imagenes/logos)
function hoverThis(el) {
  if (!el) return;
  el.style.transform = 'scale(1.06)';
  el.style.boxShadow = '0 14px 40px rgba(0,0,0,0.12)';
}
function unhoverThis(el) {
  if (!el) return;
  el.style.transform = '';
  el.style.boxShadow = '';
}

// Resaltar list-item (onmouseover/onmouseout con this)
function resaltarItem(el) {
  if (!el) return;
  el.dataset.bg = el.style.backgroundColor || '';
  el.style.backgroundColor = '#eef6ff';
}
function restaurarItem(el) {
  if (!el) return;
  el.style.backgroundColor = el.dataset.bg || '';
}

// Mostrar más información servicio (onclick con this)
function mostrarServicio(btn) {
  // btn es el botón; buscamos el título en la card
  const card = btn.closest('.card');
  const titulo = card ? card.querySelector('.card-title')?.textContent : 'Servicio';
  alert('Más info sobre: ' + titulo + '\n(En producción pondrías un modal o una ruta con detalles.)');
}

// Filtrar skills (onchange con this)
function filtrarSkills(select) {
  const val = select.value;
  const items = document.querySelectorAll('#skills .list-group-item');
  if (val === 'remove-first') {
    if (items[0]) items[0].remove(); // uso de this indirecto: select actúa sobre la lista
  } else if (val === 'reset') {
    // recargar o reconstruir la lista; aquí recargamos la página para demo (evita estados inconsistentes)
    window.location.reload();
  }
  select.value = '';
}

// Remover elemento desde botón (this)
function removerElemento(btn) {
  const tarjeta = btn.closest('.card');
  if (!tarjeta) return;
  // Confirmación simple
  if (confirm('¿Remover esta tarjeta? (demo)')) tarjeta.remove();
}

// Hover en carta con JS (ejemplo)
function cardHover(card) {
  if (!card) return;
  card.style.transform = 'translateY(-6px)';
  card.style.boxShadow = '0 12px 28px rgba(0,0,0,0.10)';
}
function cardUnhover(card) {
  if (!card) return;
  card.style.transform = '';
  card.style.boxShadow = '';
}

// Portfolio: mostrar detalle al hacer click (onclick con this)
function mostrarDetalleProyecto(card) {
  const titulo = card.querySelector('.card-title')?.textContent || 'Proyecto';
  // Ejemplo sencillo: alert. En producción mostrar modal con más datos.
  alert('Abriste: ' + titulo + '\nRevisa el repositorio vinculado en la tarjeta.');
}

// Filtrar portfolio (onchange con this)
function filtrarPortfolio(select) {
  const tipo = select.value;
  const grid = document.getElementById('portfolio-grid');
  if (!grid) return;
  const tarjetas = grid.querySelectorAll('.col-md-4');
  tarjetas.forEach((t, i) => {
    // ejemplo: si tipo vacío => mostrar todos; si 'ui' ocultar pares (demo)
    if (!tipo) t.style.display = '';
    else if (tipo === 'web') t.style.display = '';
    else t.style.display = (i % 2 === 0) ? '' : 'none';
  });
}

// Envío de formulario (demo sin backend; usa mailto)
function enviarFormulario(ev) {
  ev.preventDefault();
  const nombre = document.getElementById('nombre')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const mensaje = document.getElementById('mensaje')?.value.trim();
  if (!nombre || !email || !mensaje) {
    alert('Por favor completa todos los campos.');
    return;
  }
  const asunto = encodeURIComponent('Contacto desde portafolio: ' + (document.getElementById('asunto')?.value || 'Sin asunto'));
  const body = encodeURIComponent(mensaje + '\n\nContacto: ' + nombre + ' — ' + email);
  // Cambia el email destino en producción
  window.location.href = `mailto:tu.email@ejemplo.com?subject=${asunto}&body=${body}`;
}

// ------------------ Helpers ------------------

// IntersectionObserver para marcar nav activo (estado activo + scroll suave)
function initNavObserver() {
  const secciones = document.querySelectorAll('section, header');
  const opciones = { root: null, rootMargin: '0px', threshold: 0.6 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const navLink = document.querySelector(`#nav-lista .nav-link[data-enlace="#${id}"]`);
      if (navLink) {
        if (entry.isIntersecting) {
          // remover active de otros
          document.querySelectorAll('#nav-lista .nav-link').forEach(a => a.classList.remove('active'));
          navLink.classList.add('active');
        }
      }
    });
  }, opciones);
  secciones.forEach(sec => observer.observe(sec));
}

// Mostrar más información servicio (onclick con this)
function mostrarServicio(btn) {
  const card = btn.closest('.card');
  const titulo = card ? card.querySelector('.card-title')?.textContent.trim() : 'Servicio';

  // Descripciones personalizadas según el servicio
  const descripciones = {
    "Desarrollo Frontend":
      "Creo interfaces modernas y adaptables con HTML, CSS y JavaScript, aplicando buenas prácticas y diseño responsivo.",
    "Diseño UI / UX":
      "Diseño experiencias de usuario claras y agradables, con enfoque en accesibilidad y coherencia visual.",
    "Revisión de código":
      "Analizo código existente para mejorar su legibilidad, rendimiento y cumplimiento de estándares web."
  };

  // Obtener descripción correspondiente
  const descripcion = descripciones[titulo] || "Servicio en desarrollo. Próximamente más detalles.";

  // Insertar contenido en el modal
  document.getElementById('modalServicioLabel').textContent = titulo;
  document.getElementById('modalServicioTexto').textContent = descripcion;

  // Mostrar modal con Bootstrap
  const modal = new bootstrap.Modal(document.getElementById('modalServicio'));
  modal.show();
}
