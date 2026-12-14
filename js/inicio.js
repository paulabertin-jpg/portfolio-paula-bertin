const portada = document.querySelector('.portada');
const pista = document.querySelector('.carril-pista');
const escritorio = window.matchMedia('(min-width: 769px)');

let recorrido = 0;

function medir() {
    if (!escritorio.matches) {
        portada.style.height = '';
        pista.style.transform = '';
        return;
    }
    recorrido = Math.max(pista.scrollWidth - window.innerWidth, 0);
    portada.style.height = (window.innerHeight + recorrido) + 'px';
    mover();
}

function mover() {
    if (!escritorio.matches) return;
    const inicio = portada.offsetTop;
    const avance = Math.min(Math.max((window.scrollY - inicio) / recorrido, 0), 1) || 0;
    pista.style.transform = `translateX(${-avance * recorrido}px)`;
}

if (portada && pista) {
    window.addEventListener('scroll', () => requestAnimationFrame(mover), { passive: true });
    window.addEventListener('resize', medir);
    escritorio.addEventListener('change', medir);
    window.addEventListener('load', medir);
    medir();
}
