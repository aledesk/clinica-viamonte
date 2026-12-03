document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  // Asegura la reproducción de los videos en el Hero y en Circuito Médico Integral
  document.querySelectorAll("video").forEach((vid) => {
    vid.muted = true;
    vid.play().catch(() => {});
  });

  // 1. Animación de entrada del Hero
  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

  heroTl
    .from(".gs-reveal", {
      y: 28,
      opacity: 0,
      duration: 0.75,
      stagger: 0.1
    })
    .from(
      ".gs-card-bg",
      {
        scale: 0.92,
        opacity: 0,
        duration: 0.8
      },
      "-=0.5"
    )
    .from(
      ".gs-doctor",
      {
        y: 45,
        opacity: 0,
        duration: 0.9
      },
      "-=0.6"
    )
    .from(
      [".gs-float-1", ".gs-float-2"],
      {
        scale: 0.88,
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12
      },
      "-=0.5"
    );

  // 2. Flotación orgánica continua en las tarjetas UI
  gsap.to(".gs-float-1", {
    y: -8,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".gs-float-2", {
    y: -7,
    duration: 3.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  // 3. Parallax sincronizado con el scroll en el contenedor del video del Hero
  gsap.to(".gs-doctor", {
    yPercent: 8,
    scale: 1.03,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "bottom top",
      scrub: 1
    }
  });

  // 4. Aparición escalonada de las 3 tarjetas de la segunda sección (sin bloquear hover posterior)
  gsap.fromTo(
    ".feature-card",
    { y: 28, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.65,
      stagger: 0.14,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".features-section",
        start: "top 82%",
        once: true
      }
    }
  );

  // 5. Control del Modal de Turnos con simulación y enlace a WhatsApp
  const CLINIC_WHATSAPP_NUMBER = "5491155550000"; // Reemplazar por número real de Clínica Viamonte

  const modal = document.getElementById("booking-modal");
  const openButtons = document.querySelectorAll("[data-open-modal]");
  const closeButton = document.getElementById("close-modal");
  const bookingForm = document.getElementById("demo-booking-form");
  const formSuccess = document.getElementById("form-success");
  const waMessagePreview = document.getElementById("wa-message-preview");
  const waSendLink = document.getElementById("wa-send-link");
  const copyWaBtn = document.getElementById("copy-wa-btn");
  const resetBookingBtn = document.getElementById("reset-booking-btn");

  const nameInput = document.getElementById("patient-name");
  const serviceInput = document.getElementById("patient-service");
  const slotInput = document.getElementById("patient-slot");
  const phoneInput = document.getElementById("patient-phone");

  let latestFormattedMessage = "";

  function openModal() {
    bookingForm.hidden = false;
    formSuccess.hidden = true;
    copyWaBtn.textContent = "Copiar texto";
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
  }

  openButtons.forEach((btn) => {
    btn.addEventListener("click", openModal);
  });

  closeButton.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const patientName = nameInput.value.trim();
    const service = serviceInput.value;
    const slot = slotInput.value;
    const phone = phoneInput.value.trim();

    latestFormattedMessage =
      `Hola Clínica Viamonte, quisiera solicitar un turno:\n` +
      `• Paciente: ${patientName}\n` +
      `• Atención/Estudio: ${service}\n` +
      `• Franja preferida: ${slot}\n` +
      `• Teléfono/WhatsApp: ${phone}`;

    waMessagePreview.textContent = latestFormattedMessage;
    waSendLink.href = `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(latestFormattedMessage)}`;

    bookingForm.hidden = true;
    formSuccess.hidden = false;
  });

  copyWaBtn.addEventListener("click", async () => {
    if (!latestFormattedMessage) return;
    try {
      await navigator.clipboard.writeText(latestFormattedMessage);
      copyWaBtn.textContent = "¡Copiado!";
    } catch {
      copyWaBtn.textContent = "Copiá del recuadro";
    }
  });

  resetBookingBtn.addEventListener("click", () => {
    formSuccess.hidden = true;
    bookingForm.hidden = false;
  });
});