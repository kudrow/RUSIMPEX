// Set to an HTTPS endpoint that accepts a JSON POST to start receiving requests.
// While empty, the form runs in demo mode and sends nothing.
const FORM_ENDPOINT = "";

const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

const form = document.getElementById("quote-form");
const errorEl = document.getElementById("form-error");
const done = document.getElementById("form-done");
const submit = form.querySelector("[type=submit]");

document.getElementById("demo-note").hidden = Boolean(FORM_ENDPOINT);
document.getElementById("year").textContent = new Date().getFullYear();

function showForm() {
  done.hidden = true;
  form.hidden = false;
}

document.querySelectorAll("[data-category]").forEach((link) => {
  link.addEventListener("click", () => {
    showForm();
    form.elements.category.value = link.dataset.category;
  });
});

function showError(message, field) {
  errorEl.textContent = message;
  errorEl.hidden = false;
  if (field) {
    field.setAttribute("aria-invalid", "true");
    field.focus();
  }
}

function clearErrors() {
  errorEl.hidden = true;
  form.querySelectorAll("[aria-invalid]").forEach((f) => f.removeAttribute("aria-invalid"));
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearErrors();
  const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
  const f = form.elements;
  if (!data.name) return showError("Please enter your name.", f.name);
  if (!data.email || !f.email.checkValidity()) return showError("Please enter a valid email address.", f.email);
  if (!data.details) return showError("Please add a few details about your request.", f.details);

  if (FORM_ENDPOINT) {
    submit.disabled = true;
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
    } catch {
      return showError("We couldn't send your request. Please try again.");
    } finally {
      submit.disabled = false;
    }
  }

  document.getElementById("done-title").textContent = FORM_ENDPOINT ? `Thank you, ${data.name}` : "Demo request complete";
  document.getElementById("done-text").textContent = FORM_ENDPOINT
    ? `We received your request and will reply to ${data.email}.`
    : "This form is a preview, so nothing was sent.";
  form.reset();
  form.hidden = true;
  done.hidden = false;
  done.focus({ preventScroll: true });
});

document.getElementById("form-reset").addEventListener("click", () => {
  showForm();
  form.elements.name.focus();
});
