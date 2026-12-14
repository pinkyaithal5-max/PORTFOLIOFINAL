const $ = s => document.querySelector(s);
$("#year").textContent = new Date().getFullYear();

$("#menu").onclick = e => e.target.setAttribute("aria-expanded", $("nav").classList.toggle("open"));

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  $("#theme").textContent = dark ? "Light mode" : "Dark mode";
}
try { setTheme(localStorage.getItem("theme") === "dark"); } catch (e) {}
$("#theme").onclick = () => {
  const dark = !document.body.classList.contains("dark");
  setTheme(dark);
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
};

const form = $("#form");
if (form) form.onsubmit = e => {
  e.preventDefault();
  const name = $("#name").value.trim(), email = $("#email").value.trim(), msg = $("#msg").value.trim();
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) {
    $("#status").textContent = "Enter your name, a valid email and a message.";
    return;
  }
  $("#status").textContent = "Opening your email app. Press send there.";
  location.href = "mailto:pinkyaithal.5@gmail.com?subject=" + encodeURIComponent("Message from " + name) +
    "&body=" + encodeURIComponent(msg + "\n\nReply to: " + email);
};
