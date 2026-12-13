/**
 * مدرسه ایرانیان سمپاد (Sampad School) - Interactive Application Logic
 * پشتیبانی کامل از ۶ نقش کاربری (مدیر، معاون، معلم، دانش‌آموز، والدین، پشتیبان)
 * سیستم احراز هویت شبیه‌سازی شده، تغییر تم تاریک/روشن، پیام‌رسان داخلی، و کارنامه پویا
 */

// ==================== پایگاه داده شبیه‌سازی شده (Mock Database) ====================
const MOCK_DB = {
  users: [
    { id: 1, name: "مهندس علیرضا سمپادی", role: "ADMIN", roleDisplay: "مدیر کل مدرسه", avatar: "👨‍💼", phone: "09121112233", email: "admin@sampadschool.ir" },
    { id: 2, name: "دکتر زهرا محبی", role: "VICE_PRINCIPAL", roleDisplay: "معاونت آموزشی", avatar: "👩‍🏫", phone: "09122223344", email: "mohebi@sampadschool.ir" },
    { id: 3, name: "استاد رضا محمدی", role: "TEACHER", roleDisplay: "دبیر ریاضی و فیزیک", avatar: "👨‍🏫", phone: "09123334455", email: "mohamadi@sampadschool.ir" },
    { id: 4, name: "علی رضایی", role: "STUDENT", roleDisplay: "دانش‌آموز - پایه دهم ریاضی", avatar: "👦", studentCode: "40310125", gpa: "19.58", phone: "09351112233" },
    { id: 5, name: "دکتر حسین رضایی", role: "PARENT", roleDisplay: "ولی دانش‌آموز (علی رضایی)", avatar: "👨‍👧‍👦", childName: "علی رضایی", phone: "09124445566" },
    { id: 6, name: "مهندس سارا کریمی", role: "SUPPORT", roleDisplay: "کارشناس پشتیبانی و آی‌تی", avatar: "👩‍💻", phone: "09125556677", email: "support@sampadschool.ir" }
  ],
  stats: [
    { number: "1200+", label: "دانش‌آموز فعال", icon: "👨‍🎓" },
    { number: "90+", label: "معلم و کادر مجرب", icon: "👨‍🏫" },
    { number: "25+", label: "سال سابقه درخشان", icon: "🏆" },
    { number: "100+", label: "رتبه برتر کنکور و المپیاد", icon: "🌟" }
  ],
  grades: [
    { id: 101, student: "علی رضایی", course: "ریاضیات گسسته و جبر ۱", score: 19.75, type: "پایان‌ترم", teacher: "استاد محمدی", status: "تایید شده", confirmed: true },
    { id: 102, student: "علی رضایی", course: "فیزیک ۱ و آزمایشگاه", score: 20.00, type: "میان‌ترم", teacher: "استاد محمدی", status: "تایید شده", confirmed: true },
    { id: 103, student: "علی رضایی", course: "شیمی ۱", score: 18.50, type: "کلاسی", teacher: "استاد اکبری", status: "تایید شده", confirmed: true },
    { id: 104, student: "علی رضایی", course: "زیست‌شناسی و بهداشت", score: 19.00, type: "پروژه", teacher: "استاد رضوی", status: "در انتظار تایید معاونت", confirmed: false },
    { id: 105, student: "علی رضایی", course: "ادبیات فارسی و نگارش", score: 19.25, type: "پایان‌ترم", teacher: "استاد طاهری", status: "تایید شده", confirmed: true }
  ],
  attendances: [
    { date: "1403/04/12", day: "چهارشنبه", course: "ریاضیات ۱", status: "حاضر", statusClass: "badge-success" },
    { date: "1403/04/11", day: "سه‌شنبه", course: "فیزیک ۱", status: "حاضر", statusClass: "badge-success" },
    { date: "1403/04/10", day: "دوشنبه", course: "شیمی ۱", status: "تاخیر ۱۰ دقیقه (موجه)", statusClass: "badge-warning" },
    { date: "1403/04/09", day: "یک‌شنبه", course: "ادبیات", status: "حاضر", statusClass: "badge-success" }
  ],
  timetables: [
    { day: "شنبه", time: "۰۷:۴۵ - ۰۹:۱۵", course: "ریاضیات ۱", teacher: "استاد محمدی", room: "کلاس ۱۰۱" },
    { day: "شنبه", time: "۰۹:۳۰ - ۱۱:۰۰", course: "فیزیک ۱", teacher: "استاد محمدی", room: "آزمایشگاه فیزیک" },
    { day: "یک‌شنبه", time: "۰۷:۴۵ - ۰۹:۱۵", course: "شیمی ۱", teacher: "استاد اکبری", room: "کلاس ۱۰۱" },
    { day: "یک‌شنبه", time: "۰۹:۳۰ - ۱۱:۰۰", course: "هندسه ۱", teacher: "استاد محمدی", room: "کلاس ۱۰۱" },
    { day: "دوشنبه", time: "۰۷:۴۵ - ۱۱:۰۰", course: "کارگاه کامپیوتر و برنامه‌نویسی", teacher: "مهندس کریمی", room: "سایت رایانه" },
    { day: "سه‌شنبه", time: "۰۷:۴۵ - ۰۹:۱۵", course: "ادبیات فارسی", teacher: "استاد طاهری", room: "کلاس ۱۰۱" }
  ],
  tickets: [
    { id: "TK-401", sender: "دکتر حسین رضایی", subject: "درخواست کارنامه چاپی ممهور", dept: "آموزشی", status: "در انتظار بررسی", statusClass: "badge-warning", date: "1403/04/12" },
    { id: "TK-398", sender: "علی رضایی", subject: "مشکل در ورود به سامانه تکالیف آنلاین", dept: "فنی و آی‌تی", status: "در حال پیگیری", statusClass: "badge-info", date: "1403/04/10" },
    { id: "TK-385", sender: "استاد محمدی", subject: "رزرو آزمایشگاه فیزیک برای روز چهارشنبه", dept: "آموزشی", status: "پاسخ داده شده", statusClass: "badge-success", date: "1403/04/08" }
  ],
  messages: [
    { id: 1, from: "استاد محمدی", avatar: "👨‍🏫", time: "۱۰:۳۰ امروز", text: "سلام علی جان، نمره آزمون میان‌ترم فیزیک شما عالی بود. برای مسابقات استانی آماده باش." },
    { id: 2, from: "دکتر زهرا محبی (معاون)", avatar: "👩‍🏫", time: "دیروز", text: "جلسه عمومی اولیا و مربیان روز پنج‌شنبه ساعت ۹ صبح در سالن اجتماعات مدرسه برگزار می‌گردد." },
    { id: 3, from: "مهندس سارا کریمی (پشتیبان)", avatar: "👩‍💻", time: "۱۴۰۳/۰۴/۰۹", text: "حساب کاربری شما در سرور مدرسه با موفقیت فعال شد." }
  ],
  news: [
    { title: "موفقیت دانش‌آموزان سمپاد در المپیاد شیمی کشوری", date: "۱۴۰۳/۰۲/۱۰", category: "المپیاد علمی", img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80", summary: "کسب ۳ مدال طلا و ۲ مدال نقره توسط المپیادی‌های دبیرستان ایرانیان سمپاد." },
    { title: "برگزاری هفته کتاب و کتابخوانی در مدرسه سمپاد", date: "۱۴۰۳/۰۲/۰۵", category: "فرهنگی و هنری", img: "https://images.unsplash.com/photo-1507842229406-31c614b93478?auto=format&fit=crop&w=600&q=80", summary: "افتتاح نمایشگاه کتاب با بیش از ۵۰۰۰ عنوان کتاب تخصصی و علمی در کتابخانه مرکزی." },
    { title: "برگزاری اردوی علمی و آموزشی در طبیعت", date: "۱۴۰۳/۰۱/۲۸", category: "اردو و رویداد", img: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=600&q=80", summary: "برنامه‌ریزی اردوی ۲ روزه رصد ستارگان و کمپینگ علمی برای دانش‌آموزان پایه دهم." }
  ]
};

// ==================== مدیریت وضعیت (State Management) ====================
let STATE = {
  currentRole: "STUDENT", // نقش پیش‌فرض هنگام ورود
  currentUser: MOCK_DB.users[3], // علی رضایی
  theme: localStorage.getItem("sampad_theme") || "light",
  activeView: "landing", // landing or dashboard
  activeNavTab: "overview", // overview, grades, attendance, timetable, messenger, tickets
  unreadNotifs: 3
};

// ==================== بارگذاری اولیه (Initialization) ====================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderLandingNews();
  setupEventListeners();
  updateUserInfoUI();
});

// تنظیم و تغییر تم تاریک / روشن
function initTheme() {
  document.documentElement.setAttribute("data-theme", STATE.theme);
  updateThemeIcons();
}

function toggleTheme() {
  STATE.theme = STATE.theme === "light" ? "dark" : "light";
  localStorage.setItem("sampad_theme", STATE.theme);
  document.documentElement.setAttribute("data-theme", STATE.theme);
  updateThemeIcons();
}

function updateThemeIcons() {
  const icons = document.querySelectorAll(".theme-toggle-btn");
  icons.forEach(btn => {
    btn.innerHTML = STATE.theme === "light" ? "🌙" : "☀️";
    btn.title = STATE.theme === "light" ? "تغییر به حالت تاریک" : "تغییر به حالت روشن";
  });
}

// تنظیم رخدادها (Event Listeners)
function setupEventListeners() {
  // دکمه‌های ورود
  document.querySelectorAll(".open-login-btn").forEach(btn => {
    btn.addEventListener("click", () => openLoginModal());
  });
  
  // بستن مودال
  const closeBtn = document.getElementById("close-login-modal");
  if(closeBtn) closeBtn.addEventListener("click", closeLoginModal);

  // تغییر نقش در مودال ورود
  document.querySelectorAll(".role-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".role-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      const role = e.target.getAttribute("data-role");
      selectRoleInModal(role);
    });
  });

  // فرم ورود
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const activeRoleBtn = document.querySelector(".role-btn.active");
      const role = activeRoleBtn ? activeRoleBtn.getAttribute("data-role") : "STUDENT";
      loginAsRole(role);
    });
  }

  // سوئیچر نقش در هدر داشبورد (برای تست آسان توسط کاربر)
  const roleSwitcher = document.getElementById("dashboard-role-select");
  if (roleSwitcher) {
    roleSwitcher.addEventListener("change", (e) => {
      loginAsRole(e.target.value);
    });
  }
}

// ==================== مدیریت مودال ورود (Login Modal Handling) ====================
function openLoginModal(defaultRole = null) {
  const modal = document.getElementById("login-modal-overlay");
  if (modal) {
    modal.classList.add("active");
    if (defaultRole) selectRoleInModal(defaultRole);
  }
}

function closeLoginModal() {
  const modal = document.getElementById("login-modal-overlay");
  if (modal) modal.classList.remove("active");
}

function selectRoleInModal(role) {
  document.querySelectorAll(".role-btn").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-role") === role);
  });
  
  const user = MOCK_DB.users.find(u => u.role === role) || MOCK_DB.users[3];
  const userEl = document.getElementById("login-username-input");
  const pwdEl = document.getElementById("login-password-input");
  if (userEl) userEl.value = user.phone || user.studentCode || "admin";
  if (pwdEl) pwdEl.value = "••••••••";
}

// ==================== ورود و تغییر نقش (Login & Role Switch) ====================
function loginAsRole(role) {
  STATE.currentRole = role;
  STATE.currentUser = MOCK_DB.users.find(u => u.role === role) || MOCK_DB.users[0];
  STATE.activeView = "dashboard";
  
  closeLoginModal();
  switchView("dashboard");
  updateUserInfoUI();
  renderSidebarNav();
  renderDashboardContent("overview");

  // همگام‌سازی سلکتور نقش در بالای داشبورد
  const roleSelect = document.getElementById("dashboard-role-select");
  if (roleSelect) roleSelect.value = role;

  // اعلان خوش‌آمدگویی
  showToast(`خوش آمدید، ${STATE.currentUser.name} (${STATE.currentUser.roleDisplay})`, "success");
}

function logout() {
  STATE.activeView = "landing";
  switchView("landing");
  showToast("با موفقیت از سیستم خارج شدید.", "info");
}

function switchView(viewName) {
  const landing = document.getElementById("landing-page-view");
  const dashboard = document.getElementById("dashboard-view");
  
  if (viewName === "dashboard") {
    if (landing) landing.style.display = "none";
    if (dashboard) dashboard.classList.add("active");
    window.scrollTo(0, 0);
  } else {
    if (landing) landing.style.display = "block";
    if (dashboard) dashboard.classList.remove("active");
    window.scrollTo(0, 0);
  }
}

function updateUserInfoUI() {
  const user = STATE.currentUser;
  
  // هدر داشبورد
  document.querySelectorAll(".dash-user-name").forEach(el => el.textContent = user.name);
  document.querySelectorAll(".dash-user-role").forEach(el => el.textContent = user.roleDisplay);
  document.querySelectorAll(".dash-user-avatar").forEach(el => el.textContent = user.avatar);
  
  // نشانگر بالای صفحه داشبورد
  const topBadge = document.getElementById("current-role-badge");
  if (topBadge) topBadge.textContent = `پروفایل فعال: ${user.roleDisplay}`;
}

// ==================== ساخت منوی سایدبار بر اساس نقش (Dynamic Sidebar) ====================
function renderSidebarNav() {
  const navContainer = document.getElementById("sidebar-nav-list");
  if (!navContainer) return;

  const role = STATE.currentRole;
  let links = [
    { id: "overview", label: "داشبورد و آمار کلی", icon: "📊" }
  ];

  if (role === "ADMIN") {
    links.push(
      { id: "users", label: "مدیریت کاربران و نقش‌ها", icon: "👥" },
      { id: "news_manage", label: "مدیریت اخبار و اطلاعیه‌ها", icon: "📰" },
      { id: "classes", label: "مدیریت کلاس‌ها و دروس", icon: "🏫" },
      { id: "settings", label: "تنظیمات سامانه سمپاد", icon: "⚙️" }
    );
  } else if (role === "VICE_PRINCIPAL") {
    links.push(
      { id: "attendance_manage", label: "نظارت بر حضور و غیاب", icon: "📅" },
      { id: "confirm_grades", label: "تایید نمرات دبیران", icon: "✅" },
      { id: "timetable_manage", label: "تنظیم برنامه هفتگی", icon: "🗓️" },
      { id: "reports", label: "گزارش عملکرد تحصیلی", icon: "📈" }
    );
  } else if (role === "TEACHER") {
    links.push(
      { id: "my_classes", label: "کلاس‌های تدریس من", icon: "👨‍🏫" },
      { id: "register_grade", label: "ثبت نمره و ارزشیابی", icon: "✏️" },
      { id: "attendance_mark", label: "حضور و غیاب کلاسی", icon: "📋" },
      { id: "assignments", label: "مدیریت تکالیف و پروژه‌ها", icon: "📚" }
    );
  } else if (role === "STUDENT") {
    links.push(
      { id: "report_card", label: "کارنامه تحصیلی و معدل", icon: "🎓" },
      { id: "timetable", label: "برنامه هفتگی کلاس‌ها", icon: "🗓️" },
      { id: "my_attendance", label: "وضعیت حضور و غیاب", icon: "⏳" },
      { id: "downloads", label: "دانلود جزوات و سوالات", icon: "📥" }
    );
  } else if (role === "PARENT") {
    links.push(
      { id: "child_status", label: "وضعیت تحصیلی فرزند", icon: "👦" },
      { id: "child_grades", label: "مشاهده نمرات و آزمون‌ها", icon: "📑" },
      { id: "child_attendance", label: "گزارش حضور و غیاب فرزند", icon: "📍" },
      { id: "teacher_contact", label: "ارتباط مستقیم با معلم", icon: "💬" }
    );
  } else if (role === "SUPPORT") {
    links.push(
      { id: "tickets", label: "مدیریت تیکت‌های پشتیبانی", icon: "🎫" },
      { id: "system_logs", label: "گزارش خطاهای سیستمی", icon: "🖥️" }
    );
  }

  // همه نقش‌ها به پیام‌رسان دسترسی دارند
  links.push({ id: "messenger", label: "پیام‌رسان داخلی سمپاد", icon: "💬" });

  navContainer.innerHTML = links.map(item => `
    <li>
      <div class="sidebar-link ${item.id === 'overview' ? 'active' : ''}" onclick="switchDashboardTab('${item.id}', this)">
        <span class="icon">${item.icon}</span>
        <span>${item.label}</span>
      </div>
    </li>
  `).join('');
}

function switchDashboardTab(tabId, elElement) {
  STATE.activeNavTab = tabId;
  document.querySelectorAll(".sidebar-link").forEach(el => el.classList.remove("active"));
  if (elElement) elElement.classList.add("active");
  renderDashboardContent(tabId);
}

// ==================== تولید محتوای پویای داشبورد (Dashboard Content Generator) ====================
function renderDashboardContent(tabId) {
  const container = document.getElementById("dashboard-dynamic-content");
  if (!container) return;

  const role = STATE.currentRole;
  const user = STATE.currentUser;

  // اگر تب پیام‌رسان انتخاب شد
  if (tabId === "messenger") {
    container.innerHTML = renderMessengerHTML();
    setupMessengerEvents();
    return;
  }

  // ۱) داشبورد مدیر کل (ADMIN)
  if (role === "ADMIN") {
    if (tabId === "overview" || tabId === "users") {
      container.innerHTML = `
        <div class="dash-stats-grid">
          <div class="dash-stat-card">
            <div class="dash-stat-info">
              <h4>کل کاربران سامانه</h4>
              <h2>۱,۴۲۵ نفر</h2>
            </div>
            <div class="dash-stat-icon">👥</div>
          </div>
          <div class="dash-stat-card">
            <div class="dash-stat-info">
              <h4>دانش‌آموزان سمپاد</h4>
              <h2>۱,۲۰۰ نفر</h2>
            </div>
            <div class="dash-stat-icon">🎓</div>
          </div>
          <div class="dash-stat-card">
            <div class="dash-stat-info">
              <h4>معلمان و اساتید</h4>
              <h2>۹۴ نفر</h2>
            </div>
            <div class="dash-stat-icon">👨‍🏫</div>
          </div>
          <div class="dash-stat-card">
            <div class="dash-stat-info">
              <h4>تیکت‌های باز</h4>
              <h2>۵ مورد</h2>
            </div>
            <div class="dash-stat-icon">🎫</div>
          </div>
        </div>

        <div class="table-container">
          <div class="table-header">
            <h4>مدیریت کاربران و نقش‌های دسترسی (Django Admin & DRF UI)</h4>
            <button class="btn-primary" onclick="showAddUserModal()">+ افزودن کاربر جدید</button>
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th>شناسه</th>
                <th>نام و نام خانوادگی</th>
                <th>نقش کاربری</th>
                <th>شماره تماس</th>
                <th>وضعیت حساب</th>
                <th>عملیات سریع</th>
              </tr>
            </thead>
            <tbody>
              ${MOCK_DB.users.map(u => `
                <tr>
                  <td>#US-${100 + u.id}</td>
                  <td><b>${u.name}</b></td>
                  <td><span class="badge badge-info">${u.roleDisplay}</span></td>
                  <td>${u.phone || "---"}</td>
                  <td><span class="badge badge-success">فعال و تایید شده</span></td>
                  <td>
                    <button class="btn-outline" style="padding: 0.3rem 0.75rem; font-size: 0.8rem;" onclick="showToast('ویرایش اطلاعات کاربر: ${u.name}', 'info')">ویرایش</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else {
      container.innerHTML = renderGenericModule("بخش مدیریت کلان", "در این بخش مدیر سامانه می‌تواند تنظیمات کلان مدرسه ایرانیان سمپاد را مدیریت کند.");
    }
  }

  // ۲) داشبورد معاونت آموزشی (VICE_PRINCIPAL)
  else if (role === "VICE_PRINCIPAL") {
    container.innerHTML = `
      <div class="dash-stats-grid">
        <div class="dash-stat-card">
          <div class="dash-stat-info">
            <h4>نمرات در انتظار تایید</h4>
            <h2>${MOCK_DB.grades.filter(g => !g.confirmed).length} مورد</h2>
          </div>
          <div class="dash-stat-icon">⏳</div>
        </div>
        <div class="dash-stat-card">
          <div class="dash-stat-info">
            <h4>حضور و غیاب امروز</h4>
            <h2>۹۸.۴٪ حاضر</h2>
          </div>
          <div class="dash-stat-icon">📊</div>
        </div>
      </div>

      <div class="table-container">
        <div class="table-header">
          <h4>صف بررسی و تایید نمرات دبیران (دسترسی معاونت)</h4>
          <span class="badge badge-warning">تایید نهایی جهت نمایش در کارنامه دانش‌آموز</span>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>دانش‌آموز</th>
              <th>نام درس</th>
              <th>نمره ثبت شده</th>
              <th>نوع آزمون</th>
              <th>دبیر مربوطه</th>
              <th>وضعیت تایید</th>
              <th>عملیات معاونت</th>
            </tr>
          </thead>
          <tbody id="vice-grades-tbody">
            ${MOCK_DB.grades.map(g => `
              <tr>
                <td><b>${g.student}</b></td>
                <td>${g.course}</td>
                <td><b style="color: var(--color-primary-dark); font-size: 1.1rem;">${g.score}</b> از ۲۰</td>
                <td><span class="badge badge-info">${g.type}</span></td>
                <td>${g.teacher}</td>
                <td>
                  <span class="badge ${g.confirmed ? 'badge-success' : 'badge-warning'}">
                    ${g.confirmed ? 'تایید شده و نهایی' : 'در انتظار تایید'}
                  </span>
                </td>
                <td>
                  ${!g.confirmed ? `
                    <button class="btn-primary" style="padding: 0.35rem 0.85rem; font-size: 0.8rem;" onclick="confirmStudentGrade(${g.id})">✅ تایید نمره</button>
                  ` : `
                    <span style="color: var(--color-text-muted); font-size: 0.85rem;">تایید گردید</span>
                  `}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ۳) داشبورد معلم (TEACHER)
  else if (role === "TEACHER") {
    container.innerHTML = `
      <div class="dash-stats-grid">
        <div class="dash-stat-card">
          <div class="dash-stat-info">
            <h4>کلاس‌های تدریس من</h4>
            <h2>۴ کلاس فعال</h2>
          </div>
          <div class="dash-stat-icon">👨‍🏫</div>
        </div>
        <div class="dash-stat-card">
          <div class="dash-stat-info">
            <h4>دانش‌آموزان من</h4>
            <h2>۱۲۴ نفر</h2>
          </div>
          <div class="dash-stat-icon">👨‍🎓</div>
        </div>
      </div>

      <div class="table-container">
        <div class="table-header">
          <h4>ثبت نمره جدید برای دانش‌آموزان (سامانه ارزشیابی مستمر)</h4>
        </div>
        <form id="teacher-add-grade-form" onsubmit="handleTeacherAddGrade(event)" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; align-items: end; margin-bottom: 2rem; background: var(--color-bg-light); padding: 1.25rem; border-radius: var(--radius-md);">
          <div>
            <label style="font-weight: 600; font-size: 0.85rem; display: block; margin-bottom: 0.4rem;">نام دانش‌آموز:</label>
            <select id="new-grade-student" class="form-input" required>
              <option value="علی رضایی">علی رضایی (کلاس ۱۰۱)</option>
              <option value="امیرحسین کریمی">امیرحسین کریمی (کلاس ۱۰۱)</option>
              <option value="محمدجواد احمدی">محمدجواد احمدی (کلاس ۱۰۲)</option>
            </select>
          </div>
          <div>
            <label style="font-weight: 600; font-size: 0.85rem; display: block; margin-bottom: 0.4rem;">ماده درسی:</label>
            <select id="new-grade-course" class="form-input" required>
              <option value="ریاضیات گسسته و جبر ۱">ریاضیات گسسته و جبر ۱</option>
              <option value="فیزیک ۱ و آزمایشگاه">فیزیک ۱ و آزمایشگاه</option>
              <option value="هندسه تحلیلی">هندسه تحلیلی</option>
            </select>
          </div>
          <div>
            <label style="font-weight: 600; font-size: 0.85rem; display: block; margin-bottom: 0.4rem;">نوع ارزشیابی:</label>
            <select id="new-grade-type" class="form-input" required>
              <option value="کلاسی">کلاسی / مستمر</option>
              <option value="میان‌ترم">آزمون میان‌ترم</option>
              <option value="پایان‌ترم">آزمون پایان‌ترم</option>
            </select>
          </div>
          <div>
            <label style="font-weight: 600; font-size: 0.85rem; display: block; margin-bottom: 0.4rem;">نمره (از ۲۰):</label>
            <input type="number" id="new-grade-score" class="form-input" step="0.25" min="0" max="20" placeholder="مثلاً: ۱۹.۵" required>
          </div>
          <div>
            <button type="submit" class="btn-primary" style="width: 100%;">+ ثبت در کارنامه</button>
          </div>
        </form>

        <h5 style="margin-bottom: 1rem; color: var(--color-primary-dark); font-size: 1.1rem;">آخرین نمرات ثبت شده توسط شما:</h5>
        <table class="data-table">
          <thead>
            <tr>
              <th>دانش‌آموز</th>
              <th>نام درس</th>
              <th>نمره</th>
              <th>نوع ارزشیابی</th>
              <th>وضعیت تایید معاونت</th>
            </tr>
          </thead>
          <tbody>
            ${MOCK_DB.grades.map(g => `
              <tr>
                <td><b>${g.student}</b></td>
                <td>${g.course}</td>
                <td><b style="color: var(--color-primary-dark); font-size: 1.1rem;">${g.score}</b></td>
                <td><span class="badge badge-info">${g.type}</span></td>
                <td><span class="badge ${g.confirmed ? 'badge-success' : 'badge-warning'}">${g.confirmed ? 'تایید نهایی' : 'در انتظار بررسی'}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ۴) داشبورد دانش‌آموز (STUDENT)
  else if (role === "STUDENT") {
    const confirmedGrades = MOCK_DB.grades.filter(g => g.confirmed);
    const avgScore = (confirmedGrades.reduce((acc, curr) => acc + curr.score, 0) / (confirmedGrades.length || 1)).toFixed(2);

    container.innerHTML = `
      <div class="dash-stats-grid">
        <div class="dash-stat-card">
          <div class="dash-stat-info">
            <h4>معدل کل نمرات تایید شده</h4>
            <h2 style="color: var(--color-success);">${avgScore} از ۲۰</h2>
          </div>
          <div class="dash-stat-icon">🎓</div>
        </div>
        <div class="dash-stat-card">
          <div class="dash-stat-info">
            <h4>شماره دانش‌آموزی</h4>
            <h2>۴۰۳۱۰۱۲۵</h2>
          </div>
          <div class="dash-stat-icon">🪪</div>
        </div>
        <div class="dash-stat-card">
          <div class="dash-stat-info">
            <h4>وضعیت انضباطی</h4>
            <h2 style="color: var(--color-success); font-size: 1.4rem;">عالی (بدون تاخیر)</h2>
          </div>
          <div class="dash-stat-icon">🌟</div>
        </div>
      </div>

      <div class="table-container">
        <div class="table-header">
          <h4>کارنامه تحصیلی آنلاین دانش‌آموز (مدرسه سمپاد)</h4>
          <button class="btn-outline" onclick="showToast('در حال آماده‌سازی کارنامه با فرمت PDF برای دانلود...', 'info')">📥 دانلود کارنامه رسمی PDF</button>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>نام درس</th>
              <th>استاد مربوطه</th>
              <th>نمره کسب شده</th>
              <th>نوع آزمون</th>
              <th>وضعیت نهایی</th>
            </tr>
          </thead>
          <tbody>
            ${confirmedGrades.map(g => `
              <tr>
                <td><b>${g.course}</b></td>
                <td>${g.teacher}</td>
                <td><b style="color: var(--color-primary-dark); font-size: 1.15rem;">${g.score}</b></td>
                <td><span class="badge badge-info">${g.type}</span></td>
                <td><span class="badge badge-success">✅ تایید معاونت</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div class="table-container">
        <div class="table-header">
          <h4>برنامه هفتگی کلاس‌های حضوری و آزمایشگاه</h4>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>روز هفته</th>
              <th>ساعت برگزاری</th>
              <th>نام درس</th>
              <th>دبیر تدریس‌کننده</th>
              <th>محل برگزاری</th>
            </tr>
          </thead>
          <tbody>
            ${MOCK_DB.timetables.map(t => `
              <tr>
                <td><b style="color: var(--color-primary-dark);">${t.day}</b></td>
                <td>${t.time}</td>
                <td><b>${t.course}</b></td>
                <td>${t.teacher}</td>
                <td><span class="badge badge-info">${t.room}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ۵) داشبورد والدین (PARENT)
  else if (role === "PARENT") {
    container.innerHTML = `
      <div class="stats-banner" style="margin-top: 0; padding: 2rem; display: flex; justify-content: space-between; align-items: center; text-align: right;">
        <div>
          <h3 style="color: #fff; font-size: 1.5rem; margin-bottom: 0.5rem;">پروفایل نظارتی اولیای دانش‌آموز: <b>علی رضایی</b></h3>
          <p style="color: rgba(255,255,255,0.9); font-size: 1rem;">پایه دهم ریاضی - دبیرستان پسرانه سمپاد (دوره دوم)</p>
        </div>
        <div>
          <button class="btn-primary" onclick="switchDashboardTab('messenger')">💬 ارتباط مستقیم با دبیر راهنما</button>
        </div>
      </div>

      <div class="dash-stats-grid">
        <div class="dash-stat-card">
          <div class="dash-stat-info">
            <h4>معدل کل فرزند شما</h4>
            <h2 style="color: var(--color-success);">۱۹.۵۸</h2>
          </div>
          <div class="dash-stat-icon">🏆</div>
        </div>
        <div class="dash-stat-card">
          <div class="dash-stat-info">
            <h4>وضعیت حضور و غیاب هفته</h4>
            <h2>۱۰۰٪ حاضر</h2>
          </div>
          <div class="dash-stat-icon">📍</div>
        </div>
      </div>

      <div class="table-container">
        <div class="table-header">
          <h4>گزارش نمرات اخیر فرزند شما (تایید شده توسط مدرسه)</h4>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>ماده درسی</th>
              <th>دبیر مربوطه</th>
              <th>نمره کسب شده</th>
              <th>ارزشیابی</th>
              <th>تاریخ ثبت</th>
            </tr>
          </thead>
          <tbody>
            ${MOCK_DB.grades.filter(g => g.confirmed).map(g => `
              <tr>
                <td><b>${g.course}</b></td>
                <td>${g.teacher}</td>
                <td><b style="color: var(--color-primary-dark); font-size: 1.15rem;">${g.score}</b></td>
                <td><span class="badge badge-info">${g.type}</span></td>
                <td>امروز</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ۶) داشبورد پشتیبان (SUPPORT)
  else if (role === "SUPPORT") {
    container.innerHTML = `
      <div class="dash-stats-grid">
        <div class="dash-stat-card">
          <div class="dash-stat-info">
            <h4>تیکت‌های در انتظار پاسخ</h4>
            <h2>${MOCK_DB.tickets.filter(t => t.status !== 'پاسخ داده شده').length} مورد</h2>
          </div>
          <div class="dash-stat-icon">🎫</div>
        </div>
        <div class="dash-stat-card">
          <div class="dash-stat-info">
            <h4>وضعیت سرورهای مدرسه</h4>
            <h2 style="color: var(--color-success);">پایدار (۹۹.۹٪)</h2>
          </div>
          <div class="dash-stat-icon">🖥️</div>
        </div>
      </div>

      <div class="table-container">
        <div class="table-header">
          <h4>سامانه مدیریت تیکت‌ها و پشتیبانی کاربران</h4>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>شماره تیکت</th>
              <th>فرستنده</th>
              <th>موضوع درخواست</th>
              <th>بخش مربوطه</th>
              <th>تاریخ</th>
              <th>وضعیت</th>
              <th>عملیات پاسخگویی</th>
            </tr>
          </thead>
          <tbody>
            ${MOCK_DB.tickets.map(t => `
              <tr>
                <td><b>#${t.id}</b></td>
                <td>${t.sender}</td>
                <td>${t.subject}</td>
                <td><span class="badge badge-info">${t.dept}</span></td>
                <td>${t.date}</td>
                <td><span class="badge ${t.statusClass}">${t.status}</span></td>
                <td>
                  <button class="btn-primary" style="padding: 0.35rem 0.85rem; font-size: 0.8rem;" onclick="replyToTicket('${t.id}')">💬 پاسخ به تیکت</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }
}

function renderGenericModule(title, desc) {
  return `
    <div class="table-container" style="text-align: center; padding: 4rem 2rem;">
      <div style="font-size: 3.5rem; margin-bottom: 1rem;">🚀</div>
      <h3 style="font-size: 1.5rem; color: var(--color-primary-dark); margin-bottom: 0.75rem;">${title}</h3>
      <p style="color: var(--color-text-muted); max-width: 500px; margin: 0 auto 1.5rem;">${desc}</p>
      <button class="btn-primary" onclick="switchDashboardTab('overview')">بازگشت به داشبورد اصلی</button>
    </div>
  `;
}

// ==================== عملیات تعاملی داشبورد (Interactive Action Handlers) ====================
function confirmStudentGrade(gradeId) {
  const grade = MOCK_DB.grades.find(g => g.id === gradeId);
  if (grade) {
    grade.confirmed = true;
    grade.status = "تایید شده";
    showToast(`نمره درس "${grade.course}" برای "${grade.student}" با موفقیت تایید شد.`, "success");
    renderDashboardContent("overview");
  }
}

function handleTeacherAddGrade(event) {
  event.preventDefault();
  const student = document.getElementById("new-grade-student").value;
  const course = document.getElementById("new-grade-course").value;
  const type = document.getElementById("new-grade-type").value;
  const score = parseFloat(document.getElementById("new-grade-score").value);

  const newGrade = {
    id: Date.now(),
    student,
    course,
    score,
    type,
    teacher: STATE.currentUser.name,
    status: "در انتظار تایید معاونت",
    confirmed: false
  };

  MOCK_DB.grades.unshift(newGrade);
  showToast(`نمره ${score} برای درس "${course}" با موفقیت ثبت شد و در کارتابل معاونت قرار گرفت.`, "success");
  renderDashboardContent("register_grade");
}

function replyToTicket(ticketId) {
  const ticket = MOCK_DB.tickets.find(t => t.id === ticketId);
  if (ticket) {
    const response = prompt(`پاسخ شما به تیکت #${ticketId} با موضوع "${ticket.subject}":`, "درخواست شما بررسی و انجام شد.");
    if (response) {
      ticket.status = "پاسخ داده شده";
      ticket.statusClass = "badge-success";
      showToast(`پاسخ با موفقیت ارسال شد و وضعیت تیکت به «پاسخ داده شده» تغییر کرد.`, "success");
      renderDashboardContent("overview");
    }
  }
}

function showAddUserModal() {
  const name = prompt("نام و نام خانوادگی کاربر جدید:", "رضا اکبری");
  if (name) {
    const role = prompt("نقش کاربری (STUDENT, TEACHER, PARENT):", "TEACHER");
    MOCK_DB.users.push({
      id: MOCK_DB.users.length + 1,
      name,
      role: role || "STUDENT",
      roleDisplay: role === "TEACHER" ? "معلم جدید" : "دانش‌آموز جدید",
      avatar: "👤",
      phone: "09120000000"
    });
    showToast(`کاربر جدید "${name}" با موفقیت به دیتابیس افزوده شد.`, "success");
    renderDashboardContent("overview");
  }
}

// ==================== سیستم پیام‌رسان داخلی (Internal Messenger Module) ====================
function renderMessengerHTML() {
  return `
    <div class="chat-container">
      <div class="chat-sidebar">
        <div class="chat-search">
          <input type="text" class="form-input" style="padding: 0.5rem 0.85rem; font-size: 0.9rem;" placeholder="جستجوی همکار، دبیر یا دانش‌آموز...">
        </div>
        <div class="chat-contacts">
          ${MOCK_DB.messages.map((m, idx) => `
            <div class="contact-item ${idx === 0 ? 'active' : ''}" onclick="selectChatContact(${idx}, this)">
              <div class="user-avatar" style="width: 40px; height: 40px; font-size: 1.2rem;">${m.avatar}</div>
              <div style="flex: 1; overflow: hidden;">
                <h5 style="font-size: 0.9rem; color: var(--color-primary-dark); margin-bottom: 0.2rem;">${m.from}</h5>
                <p style="font-size: 0.75rem; color: var(--color-text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${m.text}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="chat-box">
        <div class="chat-header">
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <div class="user-avatar" id="active-chat-avatar" style="width: 40px; height: 40px;">👨‍🏫</div>
            <div>
              <h5 id="active-chat-name" style="color: var(--color-primary-dark); font-size: 1rem;">استاد محمدی</h5>
              <span style="font-size: 0.75rem; color: var(--color-success);">● آنلاین در سامانه سمپاد</span>
            </div>
          </div>
          <div>
            <button class="btn-outline" style="padding: 0.35rem 0.85rem; font-size: 0.8rem;" onclick="showToast('تماس صوتی درون‌مدرسه‌ای در فاز بعدی فعال می‌شود.', 'info')">📞 تماس صوتی</button>
          </div>
        </div>
        <div class="chat-messages" id="chat-messages-box">
          <div class="message-bubble msg-received">
            سلام علی جان، نمره آزمون میان‌ترم فیزیک شما عالی بود. برای مسابقات استانی آماده باش.
            <span style="display: block; font-size: 0.7rem; color: rgba(0,0,0,0.4); text-align: left; margin-top: 4px;">۱۰:۳۰</span>
          </div>
          <div class="message-bubble msg-sent">
            سلام استاد، خیلی ممنونم از زحمات و تدریس فوق‌العاده شما! 🙏 حتماً تمرین می‌کنم.
            <span style="display: block; font-size: 0.7rem; color: rgba(255,255,255,0.7); text-align: left; margin-top: 4px;">۱۰:۳۲</span>
          </div>
        </div>
        <form class="chat-input-area" onsubmit="handleSendChatMessage(event)">
          <input type="text" id="chat-msg-input" class="form-input" placeholder="پیام خود را تایپ کنید..." required style="flex: 1;">
          <button type="submit" class="btn-primary" style="padding: 0 1.5rem;">ارسال 📤</button>
        </form>
      </div>
    </div>
  `;
}

function selectChatContact(idx, el) {
  document.querySelectorAll(".contact-item").forEach(c => c.classList.remove("active"));
  if (el) el.classList.add("active");
  const msg = MOCK_DB.messages[idx];
  const nameEl = document.getElementById("active-chat-name");
  const avatarEl = document.getElementById("active-chat-avatar");
  const boxEl = document.getElementById("chat-messages-box");

  if (nameEl && msg) nameEl.textContent = msg.from;
  if (avatarEl && msg) avatarEl.textContent = msg.avatar;
  if (boxEl && msg) {
    boxEl.innerHTML = `
      <div class="message-bubble msg-received">
        ${msg.text}
        <span style="display: block; font-size: 0.7rem; color: rgba(0,0,0,0.4); text-align: left; margin-top: 4px;">${msg.time}</span>
      </div>
    `;
  }
}

function handleSendChatMessage(event) {
  event.preventDefault();
  const input = document.getElementById("chat-msg-input");
  const box = document.getElementById("chat-messages-box");
  if (input && input.value.trim() && box) {
    const now = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
    const newBubble = document.createElement("div");
    newBubble.className = "message-bubble msg-sent";
    newBubble.innerHTML = `
      ${input.value.trim()}
      <span style="display: block; font-size: 0.7rem; color: rgba(255,255,255,0.7); text-align: left; margin-top: 4px;">${now}</span>
    `;
    box.appendChild(newBubble);
    input.value = "";
    box.scrollTop = box.scrollHeight;
  }
}

function setupMessengerEvents() {
  const box = document.getElementById("chat-messages-box");
  if (box) box.scrollTop = box.scrollHeight;
}

// ==================== رندر اخبار صفحه اصلی (Landing Page News) ====================
function renderLandingNews() {
  const container = document.getElementById("landing-news-grid");
  if (!container) return;

  container.innerHTML = MOCK_DB.news.map(item => `
    <div class="news-card">
      <div class="news-img-holder">
        <img src="${item.img}" alt="${item.title}">
        <span class="news-category-badge">${item.category}</span>
      </div>
      <div class="news-content">
        <span class="news-date">📅 ${item.date}</span>
        <h4>${item.title}</h4>
        <p>${item.summary}</p>
        <a href="#news" onclick="showToast('مشاهده متن کامل خبر در حال بارگذاری...', 'info')" style="color: var(--color-link); font-weight: 700; font-size: 0.9rem;">مشاهده بیشتر ←</a>
      </div>
    </div>
  `).join('');
}

// ==================== سیستم اعلان و توست (Toast Notification System) ====================
function showToast(message, type = "info") {
  let toastContainer = document.getElementById("toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toast-container";
    toastContainer.style.cssText = "position: fixed; bottom: 2rem; left: 2rem; z-index: 9999; display: flex; flex-direction: column; gap: 0.75rem;";
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement("div");
  const bg = type === "success" ? "#0DBB66" : (type === "error" ? "#F68BA2" : "#1F4E5F");
  toast.style.cssText = `
    background: ${bg}; color: #fff; padding: 1rem 1.5rem; border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2); font-size: 0.95rem; font-weight: 600;
    display: flex; align-items: center; gap: 0.75rem; transform: translateY(20px);
    opacity: 0; transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  `;
  toast.innerHTML = `<span>${type === 'success' ? '✅' : '🔔'}</span> <span>${message}</span>`;
  
  toastContainer.appendChild(toast);
  
  setTimeout(() => {
    toast.style.transform = "translateY(0)";
    toast.style.opacity = "1";
  }, 50);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
