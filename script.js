const escenario = document.getElementById('escenario');
const pollito = document.getElementById('pollito');
const marcador = document.getElementById('marcador');

let pollitoY = window.innerHeight / 2;
let velocidadY = 0;
let gravedad = 0.5;
let puntos = 0;
let juegoActivo = true;

// Función de salto
function saltar() {
    if (!juegoActivo) return;
    velocidadY = -8;
}

// Escuchar click o tecla espacio
window.addEventListener('mousedown', saltar);
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') saltar();
});

// Bucle principal
function loop() {
    if (!juegoActivo) return;

    // Aplicar gravedad al pollito
    velocidadY += gravedad;
    pollitoY += velocidadY;
    pollito.style.top = pollitoY + "px";

    // Detectar colisión con suelo o techo
    if (pollitoY > window.innerHeight - 40 || pollitoY < 0) {
        finalizarJuego();
    }

    requestAnimationFrame(loop);
}

// Crear tubos
function crearTubos() {
    if (!juegoActivo) return;

    const gap = 170; // Espacio para pasar
    const alturaSuperior = Math.floor(Math.random() * (window.innerHeight - gap - 100)) + 50;
    
    const tSup = document.createElement('div');
    const tInf = document.createElement('div');
    
    tSup.className = 'tubo';
    tInf.className = 'tubo';
    
    tSup.style.height = alturaSuperior + "px";
    tSup.style.top = "0";
    
    tInf.style.height = (window.innerHeight - alturaSuperior - gap) + "px";
    tInf.style.bottom = "0";

    let posX = window.innerWidth;
    tSup.style.left = posX + "px";
    tInf.style.left = posX + "px";

    escenario.appendChild(tSup);
    escenario.appendChild(tInf);

    let pasado = false;

    function mover() {
        if (!juegoActivo) return;

        posX -= 4; // Velocidad de los tubos
        tSup.style.left = posX + "px";
        tInf.style.left = posX + "px";

        // Lógica de colisión
        if (posX < 145 && posX > 55) {
            if (pollitoY < alturaSuperior || pollitoY > (alturaSuperior + gap - 40)) {
                finalizarJuego();
            }
        }

        // Puntos
        if (!pasado && posX < 100) {
            pasado = true;
            puntos++;
            marcador.innerText = "Puntos: " + puntos;
        }

        if (posX > -100) {
            requestAnimationFrame(mover);
        } else {
            tSup.remove();
            tInf.remove();
        }
    }
    mover();
}

function finalizarJuego() {
    juegoActivo = false;
    escenario.classList.add('game-over'); // Cambia los colores a modo "oscuro"

    // Pequeña pausa para que se vea el cambio visual antes del alert
    setTimeout(() => {
        alert("Juego terminado\nPuntos: " + puntos);
        location.reload(); 
    }, 100);
}

// Iniciar
loop();
setInterval(crearTubos, 2000);