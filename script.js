
// Menú para celulares
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Cerrar menú al seleccionar una sección
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Seleccionar un plan
document.querySelectorAll(".plan-button").forEach(button => {
    button.addEventListener("click", () => {
        const plan = button.dataset.plan;

        alert(
            "Has seleccionado el plan " + plan +
            ". Contacta con ORVEX HOST para consultar disponibilidad."
        );

        document.querySelector("#contacto").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Año automático
document.getElementById("year").textContent =
    new Date().getFullYear();
