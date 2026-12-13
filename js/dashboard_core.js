/**
 * هسته مدیریت پنل‌های کاربری و داشبوردهای مدرسه سمپاد (Dashboard Core JS)
 * مدیریت سایدبار، نوبار، سیستم اعلان‌ها، سوئیچر نقش‌ها و اطلاعات نشست کاربر
 */

document.addEventListener("DOMContentLoaded", () => {
  initDashboardCore();
});

function initDashboardCore() {
  // بارگذاری تم
  const theme = localStorage.getItem("sampad_theme") || "light";
  document.documentElement.setAttribute("data-theme", theme);
  updateThemeIcons(theme);

  // بارگذاری کاربر فعال
  if (typeof AUTH_SYSTEM !== "undefined") {
    const user = AUTH_SYSTEM.getCurrentUser();
    updateDashboardUserProfile(user);
  }

  // رویدادهای عمومی داشبورد
  setupDashboardEvents();
}

function updateDashboardUserProfile(user) {
  if (!user) return;
  document.querySelectorAll(".dash-user-name").forEach(el => el.textContent = user.name);
  document.querySelectorAll(".dash-user-role").forEach(el => el.textContent = user.roleDisplay);
  document.querySelectorAll(".dash-user-avatar").forEach(el => el.textContent = user.avatar);
  
  const roleSelect = document.getElementById("dashboard-role-select");
  if (roleSelect) roleSelect.value = user.role;
}

function setupDashboardEvents() {
  // سوئیچر نقش در هدر داشبورد (جهت تست آسان توسط کاربر در تمام صفحات داشبورد)
  const roleSelect = document.getElementById("dashboard-role-select");
  if (roleSelect && typeof AUTH_SYSTEM !== "undefined") {
    roleSelect.addEventListener("change", (e) => {
      const newRole = e.target.value;
      AUTH_SYSTEM.loginAsRole(newRole, true);
    });
  }
}

function toggleSidebar() {
  const sidebar = document.querySelector(".sidebar");
  if (sidebar) sidebar.classList.toggle("open");
}

function showNotificationsModal() {
  showToast("شما ۳ پیام خوانده‌نشده از طرف معاونت تحصیلی و اساتید دارید.", "info");
}

function showToast(message, type = "info") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast-msg ${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✅' : (type === 'error' ? '❌' : '🔔')}</span> <span>${message}</span>`;
  
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
