/* ==========================================
   BLINKHOUR v3
========================================== */

// ------------------------------
// CARREGAR USUÁRIO
// ------------------------------

window.onload = function () {

    const usuario = document.getElementById("usuario");

    if (usuario) {

        usuario.textContent = localStorage.getItem("nome") || "Usuário";

    }

};

// ------------------------------
// TIMER 20-20-20
// ------------------------------

let tempo = 20 * 60;

let intervalo;

function atualizarTimer() {

    const minutos = Math.floor(tempo / 60);

    const segundos = tempo % 60;

    const visor = document.getElementById("timer");

    if (visor) {

        visor.textContent =
            String(minutos).padStart(2, "0") + ":" +
            String(segundos).padStart(2, "0");

    }

}

function iniciarTimer() {

    clearInterval(intervalo);

    intervalo = setInterval(() => {

        tempo--;

        atualizarTimer();

        if (tempo <= 0) {

            clearInterval(intervalo);

            alert("👁️ Hora de descansar os olhos!\n\nOlhe para um ponto distante durante 20 segundos.");

        }

    }, 1000);

}

function pausarTimer() {

    clearInterval(intervalo);

}

function reiniciarTimer() {

    clearInterval(intervalo);

    tempo = 20 * 60;

    atualizarTimer();

}

// ------------------------------
// ALERTA DE PISCAR
// ------------------------------

function lembrarPiscar() {

    alert("👁️ Lembre-se de piscar para manter seus olhos hidratados!");

}

// ------------------------------
// MODO ESCURO
// ------------------------------

function alternarTema() {

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "tema",
        document.body.classList.contains("dark")
    );

}

if (localStorage.getItem("tema") === "true") {

    document.body.classList.add("dark");

}

// ------------------------------
// LOGOUT
// ------------------------------

function logout() {

    localStorage.clear();

    window.location.href = "login.html";

}