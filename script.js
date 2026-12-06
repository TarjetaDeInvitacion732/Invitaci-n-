
// =====================================
// BOTÓN: ABRIR INVITACIÓN
// =====================================

const btnAbrir = document.getElementById("btnAbrir");
const portada = document.getElementById("portada");
const invitacion = document.getElementById("invitacion");

btnAbrir.addEventListener("click", function() {

    portada.classList.add("cerrando");

    setTimeout(function() {

        portada.style.display = "none";
        invitacion.classList.remove("oculto");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        crearParticulas();

    }, 950);

});


// =====================================
// BOTÓN: ACEPTAR INVITACIÓN
// =====================================

const btnAceptar = document.getElementById("btnAceptar");

btnAceptar.addEventListener("click", function() {

    const mensaje = document.getElementById("mensajeConfirmacion");

    mensaje.textContent =
        "¡Muchas gracias! Será un placer compartir esta celebración contigo. ♡";

});


// =====================================
// BOTÓN: CONFIRMAR ASISTENCIA
// =====================================

const btnConfirmar = document.getElementById("btnConfirmar");

btnConfirmar.addEventListener("click", function() {

    const mensaje = document.getElementById("mensajeConfirmacion");

    mensaje.textContent =
        "¡Tu asistencia ha sido confirmada! Te esperamos. 🎓";

    btnConfirmar.textContent = "ASISTENCIA CONFIRMADA";
    btnConfirmar.disabled = true;

});


// =====================================
// EFECTOS DE PARTÍCULAS DORADAS
// =====================================

function crearParticulas() {

    const contenedor = document.getElementById("particulas");

    if (!contenedor || contenedor.children.length > 0) {
        return;
    }

    for (let i = 0; i < 45; i++) {

        const particula = document.createElement("span");

        particula.classList.add("particula");

        particula.style.left = Math.random() * 100 + "%";

        particula.style.setProperty(
            "--duracion",
            (4 + Math.random() * 7) + "s"
        );

        particula.style.setProperty(
            "--retraso",
            (Math.random() * 7) + "s"
        );

        particula.style.setProperty(
            "--movimiento",
            (Math.random() * 120 - 60) + "px"
        );

        const tamano = 2 + Math.random() * 4;

        particula.style.width = tamano + "px";
        particula.style.height = tamano + "px";

        contenedor.appendChild(particula);

    }

}


// =====================================
// BOTÓN: VER UBICACIÓN EN GOOGLE MAPS
// =====================================

const btnUbicacion = document.getElementById("btnUbicacion");

btnUbicacion.addEventListener("click", function() {

    const destino =
        "Recreo y Centro de Recepciones, Huanta, Ayacucho, Perú";

    const enlace =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(destino);

    window.open(enlace, "_blank");

});
