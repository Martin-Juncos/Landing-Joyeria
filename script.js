const contactForm = document.getElementById("contact-form");
const submitButton = document.getElementById("contact-submit");
const mensaje = document.getElementById("mensaje");
const faqButtons = document.querySelectorAll("[data-faq-toggle]");
const yearNode = document.getElementById("year");
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 780) {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

async function submitToFormspree(form) {
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  const response = await fetch(form.action, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("No se pudo enviar el formulario.");
  }
}

if (contactForm && mensaje) {
  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const email = document.getElementById("email").value.trim();
    const consulta = document.getElementById("consulta").value;
    const texto = document.getElementById("mensaje-texto").value.trim();
    const phonePattern = /^[0-9+\s()-]{8,}$/;

    if (!nombre || !phonePattern.test(telefono) || !email.includes("@") || !consulta || !texto) {
      mensaje.textContent = "Revisa los campos. Completa el formulario correctamente.";
      mensaje.style.color = "#b00020";
      return;
    }

    if (contactForm.action.includes("YOUR_FORMSPREE_ID")) {
      mensaje.textContent = "Configura tu ID de Formspree en el atributo action del formulario.";
      mensaje.style.color = "#b00020";
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Enviando...";
    }

    try {
      await submitToFormspree(contactForm);
      mensaje.textContent = "Gracias. Recibimos tu consulta y te responderemos pronto.";
      mensaje.style.color = "#1f7a3f";
      contactForm.reset();
    } catch (error) {
      mensaje.textContent = "No pudimos enviar tu consulta. Intenta de nuevo en unos minutos.";
      mensaje.style.color = "#b00020";
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "Enviar consulta";
      }
    }
  });
}

faqButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const item = button.closest(".faq-item");

    if (!item) {
      return;
    }

    item.classList.toggle("open");
  });
});
