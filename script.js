document.addEventListener("DOMContentLoaded", () => {
  // 1. Menu mobile
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Statut Ouvert / Fermé (10 h - 23 h, heure locale Burkina Faso UTC+0)
  const statusPill = document.getElementById("statusPill");
  const statusText = document.getElementById("statusText");

  if (statusPill && statusText) {
    const now = new Date();
    const hour = now.getHours();
    const isOpenNow = hour >= 10 && hour < 23;

    if (isOpenNow) {
      statusText.textContent = "Ouvert en ce moment · Ferme à 23 h 00";
    } else {
      statusPill.classList.add("closed");
      statusText.textContent = "Fermé actuellement · Ouvre tous les jours à 10 h 00";
    }
  }

  // 3. Filtres de la carte
  const tabButtons = document.querySelectorAll(".tab-btn");
  const menuItems = document.querySelectorAll(".menu-item");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.category;

      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      menuItems.forEach((item) => {
        const match = category === "all" || item.dataset.category === category;
        item.classList.toggle("hidden", !match);
      });
    });
  });

  // 4. Formulaire de réservation -> WhatsApp
  const bookingForm = document.getElementById("bookingForm");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("guestName").value.trim();
      const count = document.getElementById("guestCount").value.trim();
      const time = document.getElementById("visitTime").value.trim();
      const note = document.getElementById("guestNote").value.trim();

      let message = `Bonjour Maquis-boîte Palladium !%0A`;
      message += `Je souhaite réserver une table.%0A`;
      message += `• Nom : ${encodeURIComponent(name)}%0A`;
      message += `• Personnes : ${encodeURIComponent(count)}%0A`;
      message += `• Heure prévue : ${encodeURIComponent(time)}`;

      if (note) {
        message += `%0A• Précisions : ${encodeURIComponent(note)}`;
      }

      const whatsappUrl = `https://wa.me/22675181481?text=${message}`;
      window.open(whatsappUrl, "_blank", "noopener");
    });
  }
});
