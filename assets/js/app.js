const $ = (s, root=document) => root.querySelector(s);
const getUser = () => { try { return JSON.parse(localStorage.getItem("ilmora_demo_user") || "null"); } catch { return null; } };
const setUser = user => localStorage.setItem("ilmora_demo_user", JSON.stringify(user));
const goToRole = user => location.href = user.role === "teacher" ? "teacher.html" : "student.html";

const menuButton = $(".menu-toggle");
if (menuButton) menuButton.addEventListener("click", () => $(".main-nav")?.classList.toggle("open"));

const registerForm = $("#registerForm");
if (registerForm) registerForm.addEventListener("submit", e => {
  e.preventDefault();
  const data = new FormData(registerForm);
  const user = { role: data.get("role"), firstName: data.get("firstName").trim(), lastName: data.get("lastName").trim(), email: data.get("email").trim(), password: data.get("password") };
  if (!user.role) return alert("Iltimos, rolingizni tanlang.");
  setUser(user);
  alert("Demo profil yaratildi. Bu hali haqiqiy server akkaunti emas.");
  goToRole(user);
});

const loginForm = $("#loginForm");
if (loginForm) loginForm.addEventListener("submit", e => {
  e.preventDefault();
  const user = getUser();
  const data = new FormData(loginForm);
  const identity = String(data.get("identity")).trim().toLowerCase();
  if (!user || (user.email.toLowerCase() !== identity && `${user.firstName} ${user.lastName}`.toLowerCase() !== identity) || user.password !== data.get("password")) {
    alert("Demo hisob topilmadi. Avval ushbu brauzerda ro‘yxatdan o‘ting.");
    return;
  }
  goToRole(user);
});

const user = getUser();
document.querySelectorAll("[data-user-name]").forEach(el => { if (user) el.textContent = `${user.firstName} ${user.lastName}`; });
document.querySelectorAll("[data-user-email]").forEach(el => { if (user) el.textContent = user.email; });
document.querySelectorAll("[data-user-role]").forEach(el => { if (user) el.textContent = user.role === "teacher" ? "O‘qituvchi" : "O‘quvchi"; });
document.querySelectorAll("[data-logout]").forEach(el => el.addEventListener("click", () => { localStorage.removeItem("ilmora_demo_user"); location.href = "index.html"; }));
