/* ============================================================
   SECUREVISTA — SHARED JAVASCRIPT
   Mobile nav, active states, mock interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Sidebar Toggle ---
  const hamburger = document.getElementById('sv-hamburger');
  const sidebar = document.getElementById('sv-sidebar');
  const overlay = document.getElementById('sv-overlay');

  function openSidebar() {
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      if (sidebar && sidebar.classList.contains('open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  }

  if (overlay) {
    overlay.addEventListener('click', closeSidebar);
  }

  // Close sidebar on nav link click (mobile)
  document.querySelectorAll('.sv-nav-item').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 1024) {
        closeSidebar();
      }
    });
  });

  // Close sidebar on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      closeSidebar();
    }
  });

  // --- Active Nav State ---
  const currentPage = window.location.pathname.split('/').pop().toLowerCase() || 'codelandingpg.html';

  // Topnav active
  document.querySelectorAll('.sv-topnav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && currentPage.includes(href.toLowerCase().replace('./', ''))) {
      link.classList.add('active');
    }
  });

  // Sidebar active
  document.querySelectorAll('.sv-nav-item[data-page]').forEach(item => {
    const page = item.getAttribute('data-page');
    if (page && currentPage.includes(page.toLowerCase())) {
      item.classList.add('active');
    }
  });

  // Bottom nav active
  document.querySelectorAll('.sv-bottom-nav-item[data-page]').forEach(item => {
    const page = item.getAttribute('data-page');
    if (page && currentPage.includes(page.toLowerCase())) {
      item.classList.add('active');
    }
  });

  // --- Mock Toast Notifications ---
  window.svToast = function(message, duration = 3000) {
    let toast = document.getElementById('sv-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'sv-toast';
      toast.className = 'sv-toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `
      <div style="display:flex;align-items:center;gap:0.75rem;">
        <span class="material-symbols-outlined" style="font-size:1rem;color:#FF4500;">notifications_active</span>
        <span>${message}</span>
      </div>
    `;
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  };

  // Wire mock buttons
  document.querySelectorAll('[data-sv-action]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const action = btn.getAttribute('data-sv-action');
      const messages = {
        'lockdown': '⚠️ EMERGENCY LOCKDOWN INITIATED — All sectors secured.',
        'alert': '🔔 Manual alert created. Response team notified.',
        'export': '📦 Configuration exported to SecureVista Cloud.',
        'commit': '✅ Changes committed. Neural engine recalibrating...',
        'reboot': '🔄 System reboot sequence initiated...',
        'test-connection': '🔗 Webhook connection tested — Response: 200 OK',
        'recalibrate': '🎯 Sensor recalibration in progress...',
      };
      svToast(messages[action] || '✅ Action completed.');
    });
  });

  // --- Live Clock (optional, for pages that show time) ---
  function updateClocks() {
    document.querySelectorAll('[data-sv-clock]').forEach(el => {
      const now = new Date();
      const hrs = String(now.getUTCHours()).padStart(2, '0');
      const mins = String(now.getUTCMinutes()).padStart(2, '0');
      const secs = String(now.getUTCSeconds()).padStart(2, '0');
      el.textContent = `${hrs}:${mins}:${secs}`;
    });
  }
  updateClocks();
  setInterval(updateClocks, 1000);
});
