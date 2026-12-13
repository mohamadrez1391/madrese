/**
 * کنترلر و مدیریت رویدادهای داشبورد دانش‌آموزان و والدین (Student & Parent Controller)
 */

document.addEventListener("DOMContentLoaded", () => {
  renderStudentReportCard();
  renderStudentTimetable();
  renderStudentAssignments();
});

function renderStudentReportCard() {
  const tbody = document.getElementById("student-report-tbody");
  if (!tbody || typeof SAMPAD_DB === "undefined") return;

  const confirmed = SAMPAD_DB.grades.filter(g => g.confirmed);
  const avg = (confirmed.reduce((acc, curr) => acc + curr.score, 0) / (confirmed.length || 1)).toFixed(2);
  
  const gpaEl = document.getElementById("student-gpa-display");
  if (gpaEl) gpaEl.textContent = `${avg} از ۲۰`;

  tbody.innerHTML = confirmed.map(g => `
    <tr>
      <td><b>${g.course}</b></td>
      <td>${g.teacher}</td>
      <td><b style="color: var(--color-primary-dark); font-size: 1.2rem;">${g.score}</b></td>
      <td><span class="badge badge-info">${g.type}</span></td>
      <td>${g.date}</td>
      <td><span class="badge badge-success">✅ تایید نهایی</span></td>
    </tr>
  `).join('');
}

function renderStudentTimetable() {
  const tbody = document.getElementById("student-timetable-tbody");
  if (!tbody || typeof SAMPAD_DB === "undefined") return;

  tbody.innerHTML = SAMPAD_DB.timetables.map(t => `
    <tr>
      <td><b style="color: var(--color-primary-dark);">${t.day}</b></td>
      <td>${t.time}</td>
      <td><b>${t.course}</b></td>
      <td>${t.teacher}</td>
      <td><span class="badge badge-info">${t.room}</span></td>
    </tr>
  `).join('');
}

function renderStudentAssignments() {
  const container = document.getElementById("student-assignments-list");
  if (!container || typeof SAMPAD_DB === "undefined") return;

  container.innerHTML = SAMPAD_DB.assignments.map(a => `
    <div class="dash-action-panel" style="background: #fff; border: 1px solid rgba(131,204,210,0.3);">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
        <span class="badge badge-purple">${a.course} | ${a.teacher}</span>
        <span class="badge ${a.status === 'فعال' ? 'badge-warning' : 'badge-success'}">⏰ مهلت: ${a.dueDate}</span>
      </div>
      <h4 style="font-size: 1.15rem; color: var(--color-primary-dark); margin-bottom: 0.5rem; font-weight: 800;">${a.title}</h4>
      <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 1.25rem; line-height: 1.7;">${a.desc}</p>
      <div style="display: flex; justify-content: flex-end; gap: 0.75rem;">
        ${a.status === 'فعال' ? `
          <button class="btn btn-primary btn-sm" onclick="showToast('فایل پاسخ شما با موفقیت آپلود و برای استاد ارسال شد.', 'success')">📤 ارسال پاسخ و فایل تکلیف</button>
        ` : `
          <span class="badge badge-success">✅ تکلیف تحویل داده شده است</span>
        `}
      </div>
    </div>
  `).join('');
}
