// js/contacto.js

export function setupContactForm() {
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const formData = new FormData(this);
      const name = formData.get("name");
      alert(
        `¡Gracias ${name}! Tu mensaje ha sido enviado. Te contactaremos pronto.`
      );
      this.reset();
    });
  }
}
