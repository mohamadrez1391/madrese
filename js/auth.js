/**
 * سیستم احراز هویت و مدیریت نشست کاربران در سامانه سمپاد (Authentication & Sessions)
 * شبیه‌سازی مکانیزم JWT، مدیریت دسترسی‌ها (RBAC) و هدایت کاربران
 */

const AUTH_SYSTEM = {
  // بررسی وضعیت ورود کاربر
  getCurrentUser() {
    const userStr = localStorage.getItem("sampad_active_user");
    if (userStr) {
      return JSON.parse(userStr);
    }
    // کاربر پیش‌فرض (علی رضایی - دانش‌آموز) در صورت عدم ورود
    const defaultUser = SAMPAD_DB.users.find(u => u.role === "STUDENT") || SAMPAD_DB.users[4];
    this.setCurrentUser(defaultUser);
    return defaultUser;
  },

  setCurrentUser(user) {
    localStorage.setItem("sampad_active_user", JSON.stringify(user));
    localStorage.setItem("sampad_active_role", user.role);
    // شبیه‌سازی ذخیره توکن JWT
    localStorage.setItem("sampad_jwt_token", `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(JSON.stringify({ id: user.id, role: user.role, exp: Date.now() + 86400000 }))}.signature`);
  },

  getCurrentRole() {
    return localStorage.getItem("sampad_active_role") || "STUDENT";
  },

  // ورود به سیستم با نقش مشخص
  loginAsRole(roleName, redirect = true) {
    const targetUser = SAMPAD_DB.users.find(u => u.role === roleName) || SAMPAD_DB.users[0];
    this.setCurrentUser(targetUser);
    
    if (typeof showToast === "function") {
      showToast(`خوش آمدید، ${targetUser.name} (${targetUser.roleDisplay})`, "success");
    }

    if (redirect) {
      const targetPage = this.getDashboardPageByRole(roleName);
      setTimeout(() => {
        window.location.href = targetPage;
      }, 500);
    }
  },

  // خروج از سیستم
  logout() {
    localStorage.removeItem("sampad_active_user");
    localStorage.removeItem("sampad_active_role");
    localStorage.removeItem("sampad_jwt_token");
    
    if (typeof showToast === "function") {
      showToast("با موفقیت از سامانه خارج شد.", "info");
    }
    setTimeout(() => {
      window.location.href = "../login.html";
    }, 600);
  },

  // دریافت آدرس صفحه داشبورد بر اساس نقش
  getDashboardPageByRole(role) {
    switch (role) {
      case "ADMIN": return "admin.html";
      case "VICE_PRINCIPAL": return "vice_principal.html";
      case "TEACHER": return "teacher.html";
      case "STUDENT": return "student.html";
      case "PARENT": return "parent.html";
      case "SUPPORT": return "support.html";
      default: return "student.html";
    }
  },

  // بررسی دسترسی به صفحه فعلی (Guard)
  requireRole(allowedRoles) {
    const currentRole = this.getCurrentRole();
    if (!allowedRoles.includes(currentRole) && !allowedRoles.includes("ALL")) {
      if (typeof showToast === "function") {
        showToast("خطای دسترسی: شما مجاز به مشاهده این صفحه نیستید.", "error");
      }
      setTimeout(() => {
        window.location.href = this.getDashboardPageByRole(currentRole);
      }, 1000);
      return false;
    }
    return true;
  }
};
