let lastFocusedElement;

function abrirModal() {
  lastFocusedElement = document.activeElement;
  const modal = document.getElementById("fixtureModal");
  modal.style.display = "block";
  modal.setAttribute('tabindex', '-1');
  
  const focusTarget = modal.querySelector('.close') || modal;
  focusTarget.focus();

  document.getElementById("fixtureBtn").setAttribute("aria-expanded", "true");
}

function cerrarModal() {
  const modal = document.getElementById("fixtureModal");
  modal.style.display = "none";
  document.getElementById("fixtureBtn").setAttribute("aria-expanded", "false");
  if (lastFocusedElement) lastFocusedElement.focus();
}

function abrirImagen(img) {
  lastFocusedElement = document.activeElement;
  const modal = document.getElementById('modalImagen');
  const imagenGrande = document.getElementById('imagenGrande');
  imagenGrande.src = img.src;
  imagenGrande.alt = img.alt || 'Imagen ampliada';
  modal.style.display = 'flex';
  modal.setAttribute('tabindex', '-1');
  modal.focus();
}

function cerrarImagen(event) {
  const modal = document.getElementById('modalImagen');
  if (event.target.id === 'modalImagen') {
    modal.style.display = 'none';
    if (lastFocusedElement) lastFocusedElement.focus();
  }
}

window.onclick = function(event) {
  if (event.target.id === 'fixtureModal') {
    cerrarModal();
  } else if (event.target.id === 'modalImagen') {
    cerrarImagen(event);
  }
};

window.addEventListener('keydown', (event) => {
  if (event.key === "Escape") {
    cerrarModal();
    const modalImagen = document.getElementById('modalImagen');
    if (modalImagen.style.display === 'flex') {
      modalImagen.style.display = 'none';
      if (lastFocusedElement) lastFocusedElement.focus();
    }
  }
});

