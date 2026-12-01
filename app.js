// Año automático en el pie de página
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Filtro de tarjetas por categoría
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");

    cards.forEach((card) => {
      const category = card.dataset.category;
      const matches = selected === "todos" || category === selected;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

// Copiar correo al portapapeles con mensaje de confirmación
const copyBtn = document.getElementById("copy-email-btn");
const statusMsg = document.getElementById("status-msg");

if (copyBtn && statusMsg) {
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "";
    try {
      await navigator.clipboard.writeText(email);
      statusMsg.textContent = `Correo copiado (${email}).`;
    } catch {
      statusMsg.textContent = `Puedes escribir a: ${email}`;
    }
  });
}
