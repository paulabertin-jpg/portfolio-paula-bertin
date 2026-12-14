/* ==========================================================
   INICIO.JS — al hacer scroll hacia abajo, la fila de
   proyectos se desplaza hacia la izquierda.
   La sección se alarga lo justo para que la fila llegue
   hasta el final, y mientras tanto queda fija en pantalla.
   ========================================================== */

const portada = document.querySelector('.portada');
const pista = document.querySelector('.carril-pista');
const escritorio = window.matchMedia('(min-width: 769px)');

let recorrido = 0;   // cuántos px tiene que moverse la fila

function medir() {
    if (!escritorio.matches) {
        // en celular la fila se desliza con el dedo
        portada.style.height = '';
        pista.style.transform = '';
        return;
    }
    recorrido = Math.max(pista.scrollWidth - window.innerWidth, 0);
    // alto = una pantalla + lo que la fila tiene que recorrer
    portada.style.height = (window.innerHeight + recorrido) + 'px';
    mover();
}

function mover() {
    if (!escritorio.matches) return;
    // cuánto avanzamos dentro de la sección (de 0 a 1)
    const inicio = portada.offsetTop;
    const avance = Math.min(Math.max((window.scrollY - inicio) / recorrido, 0), 1) || 0;
    pista.style.transform = `translateX(${-avance * recorrido}px)`;
}

if (portada && pista) {
    window.addEventListener('scroll', () => requestAnimationFrame(mover), { passive: true });
    window.addEventListener('resize', medir);
    escritorio.addEventListener('change', medir);
    // espera a que carguen las fotos para medir bien el ancho
    window.addEventListener('load', medir);
    medir();
}

