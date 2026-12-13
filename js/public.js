/**
 * منطق تعاملی صفحات عمومی وب‌سایت مدرسه ایرانیان سمپاد (Public Pages JS)
 * مدیریت منوی موبایل، اسلایدرها، فیلتر اخبار، فرم تماس و تم تاریک/روشن
 */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  setupPublicComponents();
});

// مدیریت تم تاریک و روشن
function initTheme() {
  const theme = localStorage.getItem("sampad_theme") || "light";
  document.documentElement.setAttribute("data-theme", theme);
  updateThemeIcons(theme);
}

function toggleTheme() {
  let theme = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
  localStorage.setItem("sampad_theme", theme);
  document.documentElement.setAttribute("data-theme", theme);
  updateThemeIcons(theme);
}

function updateThemeIcons(theme) {
  document.querySelectorAll(".theme-toggle-btn").forEach(btn => {
    btn.innerHTML = theme === "light" ? "🌙" : "☀️";
    btn.title = theme === "light" ? "تغییر به تم تاریک" : "تغییر به تم روشن";
  });
}

// راه‌اندازی کامپوننت‌های عمومی
function setupPublicComponents() {
  // بارگذاری اخبار در صفحه اصلی اگر المان آن وجود دارد
  const homeNewsGrid = document.getElementById("home-news-grid");
  if (homeNewsGrid && typeof SAMPAD_DB !== "undefined") {
    homeNewsGrid.innerHTML = SAMPAD_DB.news.map(item => `
      <div class="news-card">
        <div class="news-img-holder">
          <img src="${item.img}" alt="${item.title}">
          <span class="news-category-badge">${item.category}</span>
        </div>
        <div class="news-content">
          <span class="news-date">📅 ${item.date} | 👁️ ${item.views} بازدید</span>
          <h4>${item.title}</h4>
          <p>${item.summary}</p>
          <a href="news.html" class="btn-link" style="color: var(--color-link); font-weight: 800;">مشاهده خبر ←</a>
        </div>
      </div>
    `).join('');
  }

  // فرم تماس با ما
  const contactForm = document.getElementById("public-contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name").value;
      showToast(`پیام شما با موفقیت دریافت شد. جناب/سرکار ${name}، کارشناسان روابط عمومی سمپاد به زودی پاسخ خواهند داد.`, "success");
      contactForm.reset();
    });
  }

  // فیلتر اخبار در صفحه news.html
  const newsFilterBtns = document.querySelectorAll(".news-filter-btn");
  if (newsFilterBtns.length > 0) {
    newsFilterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        newsFilterBtns.forEach(b => b.classList.remove("btn-primary"));
        newsFilterBtns.forEach(b => b.classList.add("btn-secondary"));
        btn.classList.remove("btn-secondary");
        btn.classList.add("btn-primary");
        
        const cat = btn.getAttribute("data-cat");
        filterNewsPage(cat);
      });
    });
  }
}

function filterNewsPage(category) {
  const container = document.getElementById("full-news-grid");
  if (!container || typeof SAMPAD_DB === "undefined") return;

  const filtered = category === "ALL" 
    ? SAMPAD_DB.news 
    : SAMPAD_DB.news.filter(n => n.category.includes(category));

  container.innerHTML = filtered.map(item => `
    <div class="news-card">
      <div class="news-img-holder">
        <img src="${item.img}" alt="${item.title}">
        <span class="news-category-badge">${item.category}</span>
      </div>
      <div class="news-content">
        <span class="news-date">📅 ${item.date} | 👁️ ${item.views} بازدید</span>
        <h4>${item.title}</h4>
        <p>${item.summary}</p>
        <button class="btn btn-outline btn-sm" onclick="showToast('در حال بارگذاری متن کامل خبر: ${item.title}...', 'info')">ادامه مطلب</button>
      </div>
    </div>
  `).join('');
}

// سیستم اعلان (Toast Notification)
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
  }, 4500);
}
