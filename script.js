// ====== CONFIGURAÇÃO ======
// Número do WhatsApp com DDI+DDD, só dígitos. Troque pelo número real da Jazer.
const WHATSAPP = "5500000000000";

// ====== Menu mobile ======
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// ====== Botões "Contratar agora" levam ao formulário ======
document.querySelectorAll("[data-scroll-form]").forEach(btn =>
  btn.addEventListener("click", () => setTimeout(() => document.getElementById("nome").focus({ preventScroll: true }), 600))
);

// ====== Formulário: valida e abre o WhatsApp com a mensagem pronta ======
const form = document.getElementById("leadForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", e => {
  e.preventDefault();
  const nome = form.nome.value.trim();
  const email = form.email.value.trim();
  const tel = form.telefone.value.trim();

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const telOk = tel.replace(/\D/g, "").length >= 10;

  form.email.classList.toggle("invalid", !emailOk);
  form.telefone.classList.toggle("invalid", !telOk);

  if (!emailOk || !telOk) {
    msg.textContent = "Preencha um e-mail e um telefone válidos.";
    msg.classList.add("error");
    return;
  }

  msg.classList.remove("error");
  msg.textContent = "Abrindo o WhatsApp…";

  const texto =
    `Olá! Gostaria de um orçamento.\n` +
    `Nome: ${nome || "—"}\nE-mail: ${email}\nTelefone: ${tel}`;
  window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  form.reset();
});

// ====== Cookies ======
const cookie = document.getElementById("cookie");
const fechar = () => { cookie.hidden = true; try { localStorage.setItem("jazer-cookies", "1"); } catch (_) {} };
try { if (!localStorage.getItem("jazer-cookies")) cookie.hidden = false; } catch (_) { cookie.hidden = false; }
document.getElementById("cookieOk").addEventListener("click", fechar);
document.getElementById("cookieX").addEventListener("click", () => (cookie.hidden = true));
document.getElementById("cookieConfig").addEventListener("click", () =>
  alert("Usamos apenas cookies essenciais para o funcionamento do site.")
);

// ====== Ano no rodapé ======
document.getElementById("ano").textContent = new Date().getFullYear();
