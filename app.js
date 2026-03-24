
let cuenta = 0;

const elementoContador = document.getElementById('contador');

function sumar() {
  cuenta = cuenta + 1;
  actualizarContador();
}

function restar() {
  cuenta = cuenta - 1;
  actualizarContador();
}


function actualizarContador() {

  elementoContador.textContent = cuenta;

  if (cuenta >= 10) {
    elementoContador.classList.add('en-diez');
  } else {
    elementoContador.classList.remove('en-diez');
  }
}
