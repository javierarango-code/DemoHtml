const themeButton = document.querySelector("#themeButton");
const saveButton = document.querySelector("#saveButton");
const saveMessage = document.querySelector("#saveMessage");
const notificationToggle = document.querySelector("#notificationToggle");
const toggleMessage = document.querySelector("#toggleMessage");
const form = document.querySelector("#demoForm");

themeButton.addEventListener("click", () => {
  const active = document.body.classList.toggle("high-contrast");
  themeButton.setAttribute("aria-pressed", String(active));
  themeButton.innerHTML = `<span aria-hidden="true">◐</span> ${active ? "Tema claro" : "Contraste"}`;
});

saveButton.addEventListener("click", () => {
  saveButton.disabled = true;
  saveButton.textContent = "Guardando…";
  saveMessage.textContent = "";

  window.setTimeout(() => {
    saveButton.disabled = false;
    saveButton.textContent = "Guardar cambios";
    saveMessage.textContent = "✓ Los cambios se guardaron correctamente.";
  }, 700);
});

notificationToggle.addEventListener("change", () => {
  toggleMessage.textContent = notificationToggle.checked
    ? "Las notificaciones están activas."
    : "Las notificaciones están pausadas.";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = form.elements.name;
  const email = form.elements.email;
  const validations = [
    {
      input: name,
      error: document.querySelector("#nameError"),
      valid: name.value.trim().length >= 2,
      message: "Ingresa un nombre de al menos 2 caracteres."
    },
    {
      input: email,
      error: document.querySelector("#emailError"),
      valid: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()),
      message: "Ingresa un correo con formato válido."
    }
  ];

  validations.forEach(({ input, error, valid, message }) => {
    input.classList.toggle("invalid", !valid);
    input.setAttribute("aria-invalid", String(!valid));
    error.textContent = valid ? "" : message;
  });

  const firstError = validations.find((item) => !item.valid);
  const success = document.querySelector("#formSuccess");
  success.hidden = Boolean(firstError);

  if (firstError) {
    firstError.input.focus();
    return;
  }

  form.reset();
  notificationToggle.checked = true;
});
