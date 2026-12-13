/**
 * کنترلر و مدیریت رویدادهای داشبورد معلمان و اساتید (Teacher Controller)
 */

document.addEventListener("DOMContentLoaded", () => {
  renderTeacherGradesList();
  renderTeacherClassesList();
  
  const form = document.getElementById("teacher-add-grade-form");
  if (form) {
    form.addEventListener("submit", handleTeacherAddGradeSubmit);
  }
});

function renderTeacherGradesList() {
  const tbody = document.getElementById("teacher-grades-tbody");
  if (!tbody || typeof SAMPAD_DB === "undefined") return;

  tbody.innerHTML = SAMPAD_DB.grades.map(g => `
    <tr>
      <td><b>${g.student}</b></td>
      <td>${g.course}</td>
      <td><b style="color: var(--color-primary-dark); font-size: 1.15rem;">${g.score}</b></td>
      <td><span class="badge badge-info">${g.type}</span></td>
      <td>${g.date}</td>
      <td><span class="badge ${g.confirmed ? 'badge-success' : 'badge-warning'}">${g.confirmed ? 'تایید نهایی معاونت' : 'در انتظار تایید'}</span></td>
    </tr>
  `).join('');
}

function renderTeacherClassesList() {
  const container = document.getElementById("teacher-classes-grid");
  if (!container || typeof SAMPAD_DB === "undefined") return;

  container.innerHTML = SAMPAD_DB.classes.map(c => `
    <div class="dash-stat-card" style="flex-direction: column; align-items: flex-start; gap: 1rem;">
      <div style="display: flex; justify-content: space-between; width: 100%; align-items: center;">
        <span class="badge badge-info">${c.grade}</span>
        <span style="font-size: 0.8rem; color: var(--color-text-muted);">👥 ${c.studentCount} دانش‌آموز</span>
      </div>
      <h3 style="font-size: 1.2rem; color: var(--color-primary-dark); font-weight: 800;">${c.name}</h3>
      <p style="font-size: 0.85rem; color: var(--color-text-muted);">📍 محل برگزاری: ${c.room}</p>
      <div style="display: flex; gap: 0.5rem; width: 100%; margin-top: 0.5rem;">
        <button class="btn btn-primary btn-sm" style="flex: 1;" onclick="showToast('لیست حضور و غیاب کلاس ${c.name} بارگذاری شد.', 'info')">📋 حضور و غیاب</button>
        <button class="btn btn-outline btn-sm" style="flex: 1;" onclick="showToast('در حال ورود به سامانه ثبت تکلیف...', 'info')">📚 تکالیف</button>
      </div>
    </div>
  `).join('');
}

function handleTeacherAddGradeSubmit(e) {
  e.preventDefault();
  const student = document.getElementById("new-grade-student").value;
  const course = document.getElementById("new-grade-course").value;
  const type = document.getElementById("new-grade-type").value;
  const score = parseFloat(document.getElementById("new-grade-score").value);

  const newEntry = {
    id: Date.now(),
    student,
    studentCode: "40310125",
    course,
    score,
    type,
    teacher: "استاد رضا محمدی",
    date: "امروز",
    confirmed: false,
    note: "ثبت شده توسط استاد"
  };

  SAMPAD_DB.grades.unshift(newEntry);
  showToast(`نمره ${score} برای درس "${course}" ثبت شد و جهت تایید به کارتابل معاونت آموزشی ارسال گردید.`, "success");
  renderTeacherGradesList();
  e.target.reset();
}
