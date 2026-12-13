/**
 * کنترلر و مدیریت رویدادهای پیام‌رسان داخلی سمپاد (Internal Messenger Controller)
 */

document.addEventListener("DOMContentLoaded", () => {
  renderMessengerContacts();
  setupMessengerInput();
});

function renderMessengerContacts() {
  const container = document.getElementById("messenger-contacts-box");
  if (!container || typeof SAMPAD_DB === "undefined") return;

  container.innerHTML = SAMPAD_DB.messages.map((m, idx) => `
    <div class="contact-item ${idx === 0 ? 'active' : ''}" onclick="selectMessengerContact(${idx}, this)">
      <div class="contact-avatar">${m.avatar}</div>
      <div class="contact-meta">
        <h5>${m.from} <span>${m.time}</span></h5>
        <p>${m.role} | ${m.text}</p>
      </div>
    </div>
  `).join('');
}

function selectMessengerContact(idx, elElement) {
  document.querySelectorAll(".contact-item").forEach(el => el.classList.remove("active"));
  if (elElement) elElement.classList.add("active");

  const msg = SAMPAD_DB.messages[idx];
  const nameEl = document.getElementById("active-chat-user-name");
  const roleEl = document.getElementById("active-chat-user-role");
  const avatarEl = document.getElementById("active-chat-avatar-display");
  const boxEl = document.getElementById("messenger-chat-history");

  if (nameEl && msg) nameEl.textContent = msg.from;
  if (roleEl && msg) roleEl.textContent = `● آنلاین در سامانه سمپاد | ${msg.role}`;
  if (avatarEl && msg) avatarEl.textContent = msg.avatar;
  if (boxEl && msg) {
    boxEl.innerHTML = `
      <div class="message-bubble msg-received">
        ${msg.text}
        <span class="msg-time">${msg.time}</span>
      </div>
    `;
  }
}

function setupMessengerInput() {
  const form = document.getElementById("messenger-send-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("messenger-msg-input");
      const box = document.getElementById("messenger-chat-history");
      if (input && input.value.trim() && box) {
        const now = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
        const text = input.value.trim();
        
        const bubble = document.createElement("div");
        bubble.className = "message-bubble msg-sent";
        bubble.innerHTML = `${text} <span class="msg-time">امروز ${now}</span>`;
        box.appendChild(bubble);
        input.value = "";
        box.scrollTop = box.scrollHeight;

        // شبیه‌سازی پاسخ خودکار بعد از ۱ ثانیه
        setTimeout(() => {
          const reply = document.createElement("div");
          reply.className = "message-bubble msg-received";
          reply.innerHTML = `پیام شما دریافت شد. در اسرع وقت بررسی و پاسخ داده خواهد شد. <span class="msg-time">هم‌اکنون</span>`;
          box.appendChild(reply);
          box.scrollTop = box.scrollHeight;
          if (typeof showToast === "function") {
            showToast("پیام جدیدی در گفتگو دریافت کردید.", "info");
          }
        }, 1200);
      }
    });
  }
}
