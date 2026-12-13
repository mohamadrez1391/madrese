/**
 * کنترلر و مدیریت رویدادهای داشبورد مدیر کل و معاونت آموزشی (Admin & Vice Principal Controller)
 */

document.addEventListener("DOMContentLoaded", () => {
  renderAdminUsersTable();
  renderVicePrincipalGradesTable();
});

function renderAdminUsersTable() {
  const tbody = document.getElementById("admin-users-tbody");
  if (!tbody || typeof SAMPAD_DB === "undefined") return;

  tbody.innerHTML = SAMPAD_DB.users.map(u => `
    <tr>
      <td>#US-${100 + u.id}</td>
      <td><div style="display: flex; align-items: center; gap: 0.6rem;"><span style="font-size: 1.4rem;">${u.avatar}</span> <b>${u.name}</b></div></td>
      <td><span class="badge badge-info">${u.roleDisplay}</span></td>
      <td>${u.phone || "---"}</td>
      <td><span class="badge badge-success">تایید شده و فعال</span></td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="showToast('ویرایش اطلاعات حساب: ${u.name}', 'info')">ویرایش</button>
        <button class="btn btn-secondary btn-sm" style="color: #c9224a;" onclick="showToast('حساب کاربر تعلیق شد.', 'error')">تعلیق</button>
      </td>
    </tr>
  `).join('');
}

function renderVicePrincipalGradesTable() {
  const tbody = document.getElementById("vice-grades-tbody");
  if (!tbody || typeof SAMPAD_DB === "undefined") return;

  tbody.innerHTML = SAMPAD_DB.grades.map(g => `
    <tr>
      <td><b>${g.student}</b> <br><span style="font-size: 0.75rem; color: var(--color-text-muted);">${g.studentCode}</span></td>
      <td>${g.course}</td>
      <td><b style="color: var(--color-primary-dark); font-size: 1.15rem;">${g.score}</b> از ۲۰</td>
      <td><span class="badge badge-info">${g.type}</span></td>
      <td>${g.teacher}</td>
      <td>
        <span class="badge ${g.confirmed ? 'badge-success' : 'badge-warning'}">
          ${g.confirmed ? 'تایید نهایی معاونت' : 'در انتظار بررسی'}
        </span>
      </td>
      <td>
        ${!g.confirmed ? `
          <button class="btn btn-primary btn-sm" onclick="confirmStudentGradeAction(${g.id})">✅ تایید و ثبت در کارنامه</button>
        ` : `
          <span style="color: var(--color-text-muted); font-size: 0.85rem;">تایید گردید</span>
        `}
      </td>
    </tr>
  `).join('');
}

function confirmStudentGradeAction(gradeId) {
  const grade = SAMPAD_DB.grades.find(g => g.id === gradeId);
  if (grade) {
    grade.confirmed = true;
    showToast(`نمره درس "${grade.course}" برای دانش‌آموز "${grade.student}" با موفقیت تایید و نهایی شد.`, "success");
    renderVicePrincipalGradesTable();
  }
}

function showAddUserModalAction() {
  const name = prompt("نام و نام خانوادگی کاربر جدید:", "دکتر سهراب مرادی");
  if (name) {
    const role = prompt("نقش کاربری (STUDENT, TEACHER, PARENT, SUPPORT):", "TEACHER");
    SAMPAD_DB.users.push({
      id: SAMPAD_DB.users.length + 1,
      username: `user_${SAMPAD_DB.users.length + 1}`,
      name,
      role: role || "TEACHER",
      roleDisplay: role === "TEACHER" ? "دبیر جدید" : "کاربر جدید",
      avatar: "👤",
      phone: "09120000000",
      status: "فعال"
    });
    showToast(`کاربر "${name}" با موفقیت ایجاد شد و دسترسی‌های لازم اختصاص یافت.`, "success");
    renderAdminUsersTable();
  }
}
