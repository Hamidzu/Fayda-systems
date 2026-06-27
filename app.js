/* ═══════════════════════════════════════════════════════════
   APP.JS — Main Application Engine
   Fayda Management / Print OS
   Complete SPA with all 22 modules
═══════════════════════════════════════════════════════════ */

'use strict';

// ── Global session ──
window.FM_SESSION = null;

// ── Translation Dictionary ──
window.TRANSLATIONS = {
  en: {
    nav_sec_overview: "Overview",
    nav_dashboard: "Dashboard",
    nav_production: "Production",
    nav_calculator: "Calculator",
    nav_sec_operations: "Operations",
    nav_quotes: "Quotes",
    nav_jobs: "Jobs",
    nav_customers: "Customers",
    nav_payments: "Payments",
    nav_debt: "Debt Tracker",
    nav_files: "Design Log",
    nav_attendance: "Attendance",
    nav_sec_mgmt: "Management",
    nav_employees: "Employees",
    nav_stock: "Stock",
    nav_waste: "Waste Log",
    nav_analytics: "Analytics",
    nav_activity: "Activity Log",
    nav_settings: "Settings",
    // Calculator
    calc_title: "Sales Calculator",
    calc_sub: "Manual & automatic estimation and margin oversight",
    calc_inputs: "Calculator Inputs",
    calc_service: "Select Service Category",
    calc_width: "Width (meters)",
    calc_height: "Height (meters)",
    calc_extra_width: "Add more on Width (meters)",
    calc_extra_height: "Add more on Height (meters)",
    calc_qty: "Quantity",
    calc_pricing_mode: "Pricing Mode",
    calc_auto: "Automatic Rate",
    calc_manual: "Manual Override",
    calc_unit_price: "Unit Rate (ETB)",
    calc_finishing: "Finishing & Add-ons",
    calc_grommets: "Eyelets/Grommets",
    calc_lamination: "Lamination",
    calc_mounting: "Board Mounting",
    calc_discount: "Discount (%)",
    calc_markup: "Profit Markup (%)",
    calc_results: "Estimation Results",
    calc_total_price: "Calculated Customer Price",
    calc_margin_oversight: "Margin & Profit Oversight",
    calc_base_cost: "Estimated Base Cost",
    calc_addons_cost: "Add-ons Cost",
    calc_net_cost: "Total Est. Cost",
    calc_profit: "Gross Profit Margin",
    calc_margin_pct: "Profit Margin (%)",
    calc_create_job: "Create Job from Est",
    calc_create_quote: "Create Quote from Est",
    // Attendance
    attend_title: "Attendance Panel",
    attend_sub: "Track clock-in, check working hours, and log attendance",
    attend_not_logged: "Not Checked In Today",
    attend_checkin: "Check In",
    attend_checkout: "Check Out",
    attend_hint: "Official shift: 8:30 AM — 5:30 PM. Late check-ins are flagged automatically.",
    attend_my_logs: "My Log (This Month)",
    attend_col_date: "Date",
    attend_col_in: "In",
    attend_col_out: "Out",
    attend_col_hrs: "Hours",
    attend_col_status: "Status",
    attend_admin_panel: "Oversight Dashboard",
    attend_today_log: "Today's Staff Log",
    attend_col_emp: "Employee",
    attend_col_notes: "Notes",
    // Common
    welcome: "Welcome",
    role: "Role",
    logout: "Logout",
    save: "Save"
  },
  am: {
    nav_sec_overview: "አጠቃላይ እይታ",
    nav_dashboard: "ዳሽቦርድ",
    nav_production: "ስራዎች ሂደት",
    nav_calculator: "የዋጋ ማስያ",
    nav_sec_operations: "ክንውኖች",
    nav_quotes: "ዋጋ ማውጫዎች",
    nav_jobs: "ትዕዛዞች",
    nav_customers: "ደንበኞች",
    nav_payments: "ክፍያዎች",
    nav_debt: "የብድር መከታተያ",
    nav_files: "የንድፍ ፋይሎች",
    nav_attendance: "የሰራተኞች መገኘት",
    nav_sec_mgmt: "አስተዳደር",
    nav_employees: "ሰራተኞች",
    nav_stock: "ዕቃዎች መጋዘን",
    nav_waste: "የብልሽት መዝገብ",
    nav_analytics: "ትንታኔዎች",
    nav_activity: "የስራዎች መዝገብ",
    nav_settings: "ቅንብሮች",
    // Calculator
    calc_title: "የዋጋ ማስያ (calculator)",
    calc_sub: "ቀላል እና ዝርዝር የዋጋ ማውጫ እና የትርፍ መለያ",
    calc_inputs: "የዋጋ ማስያ መረጃዎች",
    calc_service: "የአገልግሎት አይነት ይምረጡ",
    calc_width: "ጎን / ወርድ (በሜትር)",
    calc_height: "ቁመት (በሜትር)",
    calc_extra_width: "ተጨማሪ በወርድ ላይ (በሜትር)",
    calc_extra_height: "ተጨማሪ በቁመት ላይ (በሜትር)",
    calc_qty: "ብዛት",
    calc_pricing_mode: "የዋጋ አወሳሰን",
    calc_auto: "መደበኛ ዋጋ",
    calc_manual: "የራስዎ ዋጋ",
    calc_unit_price: "የአንዱ ዋጋ (ETB)",
    calc_finishing: "ተጨማሪ ማጠናቀቂያዎች",
    calc_grommets: "አይነቶች / ቀዳዳዎች",
    calc_lamination: "ላሚኔሽን (ላስቲክ)",
    calc_mounting: "ፎም ቦርድ መለጠፊያ",
    calc_discount: "ቅናሽ (%)",
    calc_markup: "የትርፍ ህዳግ (%)",
    calc_results: "የስሌት ውጤት",
    calc_total_price: "ለደንበኛ የሚነገረው ዋጋ",
    calc_margin_oversight: "የዋጋ ስሌት እና የትርፍ ትንተና",
    calc_base_cost: "የዕቃው መነሻ ዋጋ",
    calc_addons_cost: "የተጨማሪዎች ዋጋ",
    calc_net_cost: "አጠቃላይ የወጣበት ዋጋ",
    calc_profit: "አጠቃላይ ትርፍ",
    calc_margin_pct: "የትርፍ መጠን (%)",
    calc_create_job: "ከስሌቱ ትዕዛዝ ፍጠር",
    calc_create_quote: "ከስሌቱ ዋጋ ማውጫ ፍጠር",
    // Attendance
    attend_title: "የመገኘት መቆጣጠሪያ",
    attend_sub: "ስራ መግቢያ/መውጫ መመዝገቢያ እና ሰዓታት ማስያ",
    attend_not_logged: "ዛሬ አልተመዘገቡም",
    attend_checkin: "ስራ ጀምሬያለሁ (Punch In)",
    attend_checkout: "ስራ ጨርሻለሁ (Punch Out)",
    attend_hint: "መደበኛ የስራ ሰዓት: ከጠዋቱ 2:30 እስከ ማታ 11:30. ዘግይቶ መግባት በራስ-ሰር ምልክት ይደረግበታል።",
    attend_my_logs: "የእኔ መዝገብ (የዚህ ወር)",
    attend_col_date: "ቀን",
    attend_col_in: "መግቢያ ሰዓት",
    attend_col_out: "መውጫ ሰዓት",
    attend_col_hrs: "ጠቅላላ ሰዓታት",
    attend_col_status: "ሁኔታ",
    attend_admin_panel: "የአስተዳዳሪ መቆጣጠሪያ",
    attend_today_log: "የዛሬ የሰራተኞች ሁኔታ",
    attend_col_emp: "ሰራተኛ",
    attend_col_notes: "ማስታወሻ",
    // Common
    welcome: "እንኳን ደህና መጡ",
    role: "ስልጣን",
    logout: "ውጣ",
    save: "አስቀምጥ"
  }
};

function t(key) {
  const lang = localStorage.getItem('fm_lang') || 'en';
  const dict = window.TRANSLATIONS[lang] || window.TRANSLATIONS.en;
  return dict[key] || key;
}

function translatePage() {
  const lang = localStorage.getItem('fm_lang') || 'en';
  const dict = window.TRANSLATIONS[lang] || window.TRANSLATIONS.en;
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  const loginLangBtn = document.getElementById('login-lang-btn');
  if (loginLangBtn) {
    loginLangBtn.innerHTML = `<i class="fas fa-language" style="margin-right:6px;"></i>${lang === 'en' ? 'አማርኛ' : 'English'}`;
  }
  const sidebarLangBtn = document.getElementById('sidebar-lang-btn');
  if (sidebarLangBtn) {
    sidebarLangBtn.textContent = lang === 'en' ? 'አማ' : 'EN';
  }
}

function toggleLanguage() {
  const current = localStorage.getItem('fm_lang') || 'en';
  const next = current === 'en' ? 'am' : 'en';
  localStorage.setItem('fm_lang', next);
  translatePage();
  
  const activePage = document.querySelector('.page.active');
  if (activePage) {
    const pageId = activePage.id.replace('page-', '');
    nav(pageId);
  }
}

// ── Helpers ──
const ETB = (n) => 'ETB ' + (parseFloat(n) || 0).toLocaleString('en-ET', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const shortETB = (n) => 'ETB ' + (parseFloat(n) || 0).toLocaleString('en-ET', { maximumFractionDigits: 0 });
const fmtDate = (iso) => iso ? new Date(iso).toLocaleDateString('en-ET', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
const fmtDatetime = (iso) => iso ? new Date(iso).toLocaleString('en-ET', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';
const daysAgo = (iso) => iso ? Math.floor((Date.now() - new Date(iso)) / 864e5) : 999;
const initials = (name) => (name || '?').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
const escHtml = (str) => (str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');


// ── Toast ──
function toast(msg, isError = false, duration = 3200) {
  const t = document.getElementById('toast');
  const m = document.getElementById('toast-msg');
  t.className = isError ? 'error' : '';
  m.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

// ── Modal control ──
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// Close on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function (e) {
    if (e.target === this) this.classList.remove('open');
  });
});

// ── Theme toggle ──
function toggleTheme() {
  document.body.classList.toggle('light');
  const icon = document.getElementById('theme-icon');
  if (document.body.classList.contains('light')) {
    icon.className = 'fas fa-sun';
  } else {
    icon.className = 'fas fa-moon';
  }
  localStorage.setItem('fm_theme', document.body.classList.contains('light') ? 'light' : 'dark');
}

// ── Status helpers ──
const STATUS_LABELS = {
  new: 'New', design: 'Design', approval: 'Awaiting Approval',
  approved: 'Approved', printing: 'Printing', completed: 'Completed', delivered: 'Delivered'
};
const STATUS_CLASSES = {
  new: 'status-new', design: 'status-design', approval: 'status-approval',
  approved: 'status-approved', printing: 'status-printing', completed: 'status-completed', delivered: 'status-delivered'
};
const METHOD_LABELS = { cash: 'Cash', telebirr: 'Telebirr', cbe: 'CBE', bank_transfer: 'Bank Transfer' };
const METHOD_CLASSES = { cash: 'method-cash', telebirr: 'method-telebirr', cbe: 'method-cbe', bank_transfer: 'method-bank_transfer' };

function statusBadge(status) {
  return `<span class="status-badge ${STATUS_CLASSES[status] || 'status-new'}">${STATUS_LABELS[status] || status}</span>`;
}

function approvalBadge(approval) {
  const map = {
    approved: ['badge-teal', 'Approved'],
    pending: ['badge-amber', 'Pending'],
    revision: ['badge-red', 'Revision'],
  };
  const [cls, label] = map[approval] || ['badge-gray', approval || '—'];
  return `<span class="badge ${cls}">${label}</span>`;
}

// ── Confirm dialog ──
function confirm(title, message, onConfirm) {
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-message').textContent = message;
  const btn = document.getElementById('confirm-action-btn');
  btn.onclick = () => { closeModal('modal-confirm'); onConfirm(); };
  openModal('modal-confirm');
}

// ══════════════════════════════════════════════════
// AUTH
// ══════════════════════════════════════════════════
let _selectedRole = 'admin';

function selectRole(role, el) {
  _selectedRole = role;
  document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('login-user').value = role === 'admin' ? 'admin' : 'emp1';
  document.getElementById('login-pass').value = '1234';
}

async function hashPassword(plainText) {
  const msgUint8 = new TextEncoder().encode(plainText);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function doLogin() {
  const username = document.getElementById('login-user').value.trim();
  const password = document.getElementById('login-pass').value;
  const errEl = document.getElementById('login-error');

  const hashedInput = await hashPassword(password);
  let user = null;

  try {
    const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '' ? 'http://localhost:3000' : window.location.origin;
    const res = await fetch(`${API_URL}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, passwordHash: hashedInput, plainPassword: password })
    });
    if (res.ok) {
      const data = await res.json();
      user = data.user;
    }
  } catch (e) {
    console.log('Offline: falling back to local DB for login');
  }

  if (!user) {
    user = DB.Users.byUsername(username);
    if (!user) {
      errEl.textContent = 'Invalid username or password.';
      errEl.style.display = 'block';
      return;
    }
    // Backwards compatibility & migration
    if (user.password === password) {
      user.password = hashedInput;
      DB.Users.save(user); // migrate plain-text to hash
    } else if (user.password !== hashedInput) {
      errEl.textContent = 'Invalid username or password.';
      errEl.style.display = 'block';
      return;
    }
  }

  errEl.style.display = 'none';
  window.FM_SESSION = { ...user };
  localStorage.setItem('fm_session', JSON.stringify(window.FM_SESSION));
  startApp();
}

function doLogout() {
  window.FM_SESSION = null;
  localStorage.removeItem('fm_session');
  document.getElementById('app').classList.remove('visible');
  document.getElementById('login-screen').style.display = 'flex';
  document.getElementById('login-user').value = '';
  document.getElementById('login-pass').value = '';
  document.getElementById('login-error').style.display = 'none';
}

function startApp() {
  const session = window.FM_SESSION;
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('app').classList.add('visible');

  // Set user info in sidebar
  document.getElementById('user-name-display').textContent = session.name;
  document.getElementById('user-role-display').textContent = session.role === 'admin' ? 'Administrator' : 'Employee';
  document.getElementById('user-avatar').textContent = initials(session.name);
  document.getElementById('sidebar-role-label').textContent = session.role;

  // Show/hide admin-only items
  const isAdmin = session.role === 'admin';
  document.querySelectorAll('.admin-only').forEach(el => {
    el.style.display = isAdmin ? '' : 'none';
  });

  // Navigate to appropriate dashboard
  if (session.role === 'admin') {
    nav('dashboard');
  } else {
    nav('emp-dashboard');
  }

  // Initial reminders render
  setTimeout(renderReminders, 500);

  // Background polling for real-time chat and reminders
  if (window.FM_SYNC_TIMER) clearInterval(window.FM_SYNC_TIMER);
  window.FM_SYNC_TIMER = setInterval(async () => {
    if (!window.FM_SESSION) return;
    await DB.pullFromServer();
    
    // Refresh reminders
    renderReminders();

    // Refresh active views
    const activePage = document.querySelector('.page.active');
    if (activePage) {
      if (activePage.id === 'page-chat') {
        renderChatMessages();
        renderChatUsersList();
      } else if (activePage.id === 'page-production' && document.getElementById('prod-view-printroom').style.display !== 'none') {
        renderPrintroomQueue();
      } else if (activePage.id === 'page-dashboard') {
        renderDashboard();
      } else if (activePage.id === 'page-emp-dashboard') {
        renderEmpDashboard();
      }
    }
  }, 5000);
}

// ══════════════════════════════════════════════════
// ROUTER
// ══════════════════════════════════════════════════
function nav(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Remove active from all nav items
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  // Show target page
  const pageEl = document.getElementById('page-' + page);
  if (pageEl) pageEl.classList.add('active');

  // Activate nav item
  const navEl = document.getElementById('nav-' + page);
  if (navEl) navEl.classList.add('active');

  // Render the page
  const renders = {
    'dashboard': renderDashboard,
    'emp-dashboard': renderEmpDashboard,
    'production': renderKanban,
    'quotes': renderQuotes,
    'jobs': renderJobs,
    'customers': renderCustomers,
    'payments': renderPayments,
    'debt': renderDebt,
    'files': renderFiles,
    'employees': renderEmployees,
    'stock': renderStock,
    'waste': renderWaste,
    'analytics': renderAnalytics,
    'activity': renderActivity,
    'settings': renderSettings,
    'calculator': renderCalculator,
    'attendance': renderAttendance,
    'chat': renderChat,
  };

  if (renders[page]) renders[page]();
  translatePage(); // Translate the newly rendered page
}

// ══════════════════════════════════════════════════
// DASHBOARD (ADMIN)
// ══════════════════════════════════════════════════
function renderDashboard() {
  const jobs = DB.Jobs.all();
  const payments = DB.Payments.all();
  const customers = DB.Customers.all();

  const activeJobs = jobs.filter(j => !['delivered'].includes(j.status));
  const todayPayments = payments.filter(p => {
    const d = new Date(p.createdAt);
    const now = new Date();
    return d.getDate() === now.getDate() && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const todayRevenue = todayPayments.reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
  const totalRevenue = payments.reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
  const totalDebt = customers.reduce((s, c) => {
    const debt = DB.customerDebt(c.id);
    return s + debt;
  }, 0);
  const awaitingApproval = jobs.filter(j => j.status === 'approval').length;
  const lowStock = DB.Stock.lowItems().length;

  // Update greeting
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  document.getElementById('dash-greeting').textContent = `${greeting}, ${window.FM_SESSION.name.split(' ')[0]} 👋`;
  document.getElementById('dash-date').textContent = new Date().toLocaleDateString('en-ET', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const isAdmin = window.FM_SESSION && (window.FM_SESSION.role === 'admin' || window.FM_SESSION.role === 'receptionist');

  // Stats — Total Collected and Low Stock are admin/receptionist only
  document.getElementById('dash-stats').innerHTML = `
    ${statCard('teal', 'fa-briefcase', 'Active Jobs', activeJobs.length, `${jobs.filter(j=>j.status==='delivered').length} delivered total`)}
    ${isAdmin ? statCard('green', 'fa-money-bill-wave', 'Total Collected', shortETB(totalRevenue), `${ETB(todayRevenue)} today`) : ''}
    ${statCard('red', 'fa-triangle-exclamation', 'Outstanding Debt', shortETB(totalDebt), `${customers.filter(c=>DB.customerDebt(c.id)>0).length} customers`)}
    ${statCard('amber', 'fa-clock', 'Awaiting Approval', awaitingApproval, 'Jobs pending customer approval')}
    ${isAdmin ? statCard('purple', 'fa-boxes-stacked', 'Low Stock Alerts', lowStock, 'Materials below minimum') : ''}
  `;

  // Active jobs table
  document.getElementById('active-job-count').textContent = activeJobs.length;
  const jobRows = activeJobs.slice(0, 8).map(j => {
    const balance = DB.jobBalance(j);
    return `<tr style="cursor:pointer" onclick="viewJobDetail('${j.id}')">
      <td class="td-mono">${j.id}</td>
      <td><strong>${j.customerName}</strong></td>
      <td>${j.service}</td>
      <td>${j.employeeName || '<span style="color:var(--text3)">Unassigned</span>'}</td>
      <td>${statusBadge(j.status)}</td>
      <td style="font-weight:700;color:${balance>0?'var(--red)':'var(--teal)'}">${ETB(balance)}</td>
    </tr>`;
  }).join('') || `<tr><td colspan="6"><div class="empty"><i class="fas fa-briefcase"></i><div class="empty-title">No active jobs</div></div></td></tr>`;
  document.getElementById('dash-jobs-table').innerHTML = jobRows;

  // Debt list
  const debtors = customers.map(c => ({ ...c, debt: DB.customerDebt(c.id) }))
    .filter(c => c.debt > 0).sort((a, b) => b.debt - a.debt).slice(0, 5);
  document.getElementById('dash-debt-list').innerHTML = debtors.length ? debtors.map(c => `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border);">
      <div>
        <div style="font-size:13px;font-weight:600;">${c.name}</div>
        <div style="font-size:11px;color:var(--text3);">${c.phone}</div>
      </div>
      <div style="font-weight:700;color:var(--red);">${ETB(c.debt)}</div>
    </div>
  `).join('') : '<div class="empty"><i class="fas fa-check-circle" style="color:var(--teal)"></i><div class="empty-title">No outstanding debt</div></div>';

  // Awaiting approval
  const approvalJobs = jobs.filter(j => j.status === 'approval').slice(0, 4);
  document.getElementById('approval-count').textContent = approvalJobs.length;
  document.getElementById('dash-approval-list').innerHTML = approvalJobs.length ? approvalJobs.map(j => `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);cursor:pointer;" onclick="viewJobDetail('${j.id}')">
      <div>
        <div style="font-size:13px;font-weight:600;">${j.customerName}</div>
        <div style="font-size:11px;color:var(--text3);">${j.id} · ${j.service}</div>
      </div>
      ${j.priority === 'urgent' ? '<span class="badge badge-red">URGENT</span>' : ''}
    </div>
  `).join('') : '<div class="empty" style="padding:24px 0;"><i class="fas fa-thumbs-up"></i><div class="empty-title">No jobs awaiting approval</div></div>';

  // Low stock alerts
  const lowItems = DB.Stock.lowItems().slice(0, 5);
  document.getElementById('dash-stock-alerts').innerHTML = lowItems.length ? lowItems.map(s => {
    const pct = s.minQty > 0 ? Math.min(100, (s.qty / s.minQty) * 100) : 100;
    return `<div style="margin-bottom:10px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px;">
        <span style="font-size:12px;font-weight:600;">${s.name}</span>
        <span style="font-size:11px;font-weight:700;color:${s.qty<=0?'var(--red)':'var(--amber)'};">${s.qty} ${s.unit}</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:${s.qty<=0?'var(--red)':'var(--amber)'};"></div></div>
    </div>`;
  }).join('') : '<div class="empty" style="padding:24px 0;"><i class="fas fa-check-circle" style="color:var(--teal)"></i><div class="empty-title">All stock levels OK</div></div>';
}

function statCard(color, icon, label, val, sub) {
  return `<div class="stat-card">
    <div class="stat-accent-bar ${color}"></div>
    <i class="fas ${icon} stat-icon ${color}"></i>
    <div class="stat-label">${label}</div>
    <div class="stat-val ${color}">${val}</div>
    <div class="stat-sub">${sub}</div>
  </div>`;
}

// ══════════════════════════════════════════════════
// FAIR JOB DISTRIBUTION CHECKER
// ══════════════════════════════════════════════════
function checkJobDistribution() {
  // Only fire for admin / receptionist
  if (!window.FM_SESSION || (window.FM_SESSION.role !== 'admin' && window.FM_SESSION.role !== 'receptionist')) return;

  const activeJobs = DB.Jobs.active();
  const employees = DB.Employees.all();
  if (employees.length < 2) return; // need at least 2 to compare

  // Count active jobs per employee
  const counts = {};
  for (const e of employees) counts[e.id] = 0;
  for (const j of activeJobs) {
    if (j.employeeId && counts[j.employeeId] !== undefined) {
      counts[j.employeeId]++;
    }
  }

  // Find max and min
  const entries = Object.entries(counts);
  if (entries.length < 2) return;
  entries.sort((a, b) => b[1] - a[1]);
  const [maxId, maxCount] = entries[0];
  const [minId, minCount] = entries[entries.length - 1];

  // Alert if the busiest employee has 3+ more jobs than the least busy
  const diff = maxCount - minCount;
  if (diff >= 3) {
    const busyEmp = employees.find(e => e.id === maxId);
    const freeEmp = employees.find(e => e.id === minId);
    if (busyEmp && freeEmp) {
      toast(
        `⚠️ Workload imbalance: ${busyEmp.name} has ${maxCount} active jobs, ${freeEmp.name} only has ${minCount}. Consider reassigning.`,
        true, // isWarning style
        6000  // longer display
      );
    }
  }
}

// ══════════════════════════════════════════════════
// EMPLOYEE DASHBOARD
// ══════════════════════════════════════════════════
function renderEmpDashboard() {
  const session = window.FM_SESSION;
  document.getElementById('emp-dash-greeting').textContent = `Welcome, ${session.name.split(' ')[0]} 👋`;

  const myJobs = DB.Jobs.byEmployee(session.employeeId).filter(j => j.status !== 'delivered');
  const inProgress = myJobs.filter(j => ['design','approval','approved','printing'].includes(j.status));
  const completed = DB.Jobs.byEmployee(session.employeeId).filter(j => j.status === 'delivered');

  document.getElementById('emp-dash-stats').innerHTML = `
    ${statCard('blue', 'fa-briefcase', 'My Active Jobs', myJobs.length, 'Assigned to you')}
    ${statCard('amber', 'fa-spinner', 'In Progress', inProgress.length, 'Currently working')}
    ${statCard('teal', 'fa-check-circle', 'Completed', completed.length, 'Delivered jobs')}
    ${statCard('red', 'fa-triangle-exclamation', 'Urgent', myJobs.filter(j=>j.priority==='urgent').length, 'High priority jobs')}
  `;

  const rows = myJobs.map(j => {
    const balance = DB.jobBalance(j);
    return `<tr style="cursor:pointer" onclick="viewJobDetail('${j.id}')">
      <td class="td-mono">${j.id}</td>
      <td><strong>${j.customerName}</strong></td>
      <td>${j.service}</td>
      <td>${statusBadge(j.status)}</td>
      <td style="font-weight:700;color:${balance>0?'var(--amber)':'var(--teal)'};">${ETB(balance)}</td>
      <td>
        <div class="td-actions">
          <button class="btn btn-xs btn-ghost" onclick="event.stopPropagation();viewJobDetail('${j.id}')"><i class="fas fa-eye"></i> View</button>
          <button class="btn btn-xs btn-primary" onclick="event.stopPropagation();quickUpdateStatus('${j.id}')"><i class="fas fa-forward-step"></i> Advance</button>
        </div>
      </td>
    </tr>`;
  }).join('') || `<tr><td colspan="6"><div class="empty"><i class="fas fa-mug-hot"></i><div class="empty-title">No jobs assigned to you</div></div></td></tr>`;

  document.getElementById('emp-jobs-table').innerHTML = rows;
}

// ══════════════════════════════════════════════════
// PRODUCTION KANBAN
// ══════════════════════════════════════════════════
const KANBAN_STAGES = [
  { key: 'new', label: 'New', color: 'var(--text3)', bg: '#21262d' },
  { key: 'design', label: 'Design', color: 'var(--purple)', bg: 'rgba(168,85,247,0.12)' },
  { key: 'approval', label: 'Approval', color: 'var(--amber)', bg: 'rgba(245,158,11,0.12)' },
  { key: 'approved', label: 'Approved', color: 'var(--blue)', bg: 'rgba(59,130,246,0.12)' },
  { key: 'printing', label: 'Printing', color: '#60a5fa', bg: 'rgba(59,130,246,0.2)' },
  { key: 'completed', label: 'Completed', color: 'var(--teal)', bg: 'var(--teal-dim)' },
  { key: 'delivered', label: 'Delivered', color: 'var(--green)', bg: 'var(--green-dim)' },
];

function renderKanban() {
  const empFilter = document.getElementById('kanban-emp-filter')?.value || '';
  const priorityFilter = document.getElementById('kanban-priority-filter')?.value || '';

  // Populate employee filter
  const empSel = document.getElementById('kanban-emp-filter');
  if (empSel) {
    const emps = DB.Employees.all();
    const curVal = empSel.value;
    empSel.innerHTML = '<option value="">All Employees</option>' +
      emps.map(e => `<option value="${e.id}" ${curVal===e.id?'selected':''}>${e.name}</option>`).join('');
  }

  let jobs = DB.Jobs.all();
  if (empFilter) jobs = jobs.filter(j => j.employeeId === empFilter);
  if (priorityFilter) jobs = jobs.filter(j => j.priority === priorityFilter);

  const board = document.getElementById('kanban-board');
  board.innerHTML = KANBAN_STAGES.map(stage => {
    const stageJobs = jobs.filter(j => j.status === stage.key);
    return `
      <div class="kanban-col">
        <div class="kanban-col-header" style="background:${stage.bg};color:${stage.color};">
          <span>${stage.label}</span>
          <span>${stageJobs.length}</span>
        </div>
        <div class="kanban-col-body">
          ${stageJobs.map(j => `
            <div class="kanban-card ${j.priority==='urgent'?'urgent':''}" onclick="viewJobDetail('${j.id}')">
              <div class="kanban-card-title">${j.service}</div>
              <div class="kanban-card-customer">${j.customerName}</div>
              ${j.priority === 'urgent' ? '<span class="badge badge-red" style="font-size:10px;margin-bottom:4px;">URGENT</span>' : ''}
              <div class="kanban-card-footer">
                <span class="kanban-card-id">${j.id}</span>
                <span style="font-size:11px;font-weight:700;color:${DB.jobBalance(j)>0?'var(--amber)':'var(--teal)'};">${ETB(DB.jobBalance(j))}</span>
              </div>
            </div>
          `).join('') || '<div style="text-align:center;padding:16px 8px;font-size:11px;color:var(--text3);">Empty</div>'}
        </div>
      </div>`;
  }).join('');
}

// ══════════════════════════════════════════════════
// QUOTES
// ══════════════════════════════════════════════════
function renderQuotes() {
  const search = document.getElementById('quotes-search')?.value.toLowerCase() || '';
  const statusFilter = document.getElementById('quotes-status-filter')?.value || '';

  let quotes = DB.Quotes.all();
  if (search) quotes = quotes.filter(q =>
    (q.customerName||'').toLowerCase().includes(search) ||
    (q.service||'').toLowerCase().includes(search) ||
    (q.id||'').toLowerCase().includes(search)
  );
  if (statusFilter) quotes = quotes.filter(q => q.status === statusFilter);
  quotes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  document.getElementById('quotes-table').innerHTML = quotes.map(q => `
    <tr>
      <td class="td-mono">${q.id}</td>
      <td><strong>${q.customerName}</strong></td>
      <td>${q.service}</td>
      <td style="font-weight:700;">${ETB(q.price)}</td>
      <td>${q.status === 'pending' ? '<span class="badge badge-amber">Pending</span>' : q.status === 'converted' ? '<span class="badge badge-teal">Converted</span>' : '<span class="badge badge-gray">Rejected</span>'}</td>
      <td class="td-mono">${fmtDate(q.createdAt)}</td>
      <td>
        <div class="td-actions">
          ${q.status === 'pending' ? `
            <button class="btn btn-xs btn-primary" onclick="convertQuoteToJob('${q.id}')"><i class="fas fa-arrow-right"></i> Convert</button>
            <button class="btn btn-xs btn-danger" onclick="deleteQuote('${q.id}')"><i class="fas fa-trash"></i></button>
          ` : `<button class="btn btn-xs btn-ghost" onclick="deleteQuote('${q.id}')"><i class="fas fa-trash"></i></button>`}
        </div>
      </td>
    </tr>
  `).join('') || `<tr><td colspan="7"><div class="empty"><i class="fas fa-file-invoice-dollar"></i><div class="empty-title">No quotes found</div></div></td></tr>`;
}

function convertQuoteToJob(quoteId) {
  const q = DB.Quotes.byId(quoteId);
  if (!q) return;
  // Pre-fill job modal
  document.getElementById('job-modal-title').textContent = 'New Job (from Quote ' + quoteId + ')';
  document.getElementById('job-edit-id').value = '';
  document.getElementById('job-customer-text').value = q.customerName;
  document.getElementById('job-customer-id').value = q.customerId;
  document.getElementById('job-service-text').value = q.service;
  document.getElementById('job-service-id').value = q.serviceId || '';
  document.getElementById('job-price').value = q.price;
  document.getElementById('job-notes').value = q.notes || '';
  if (q.width) document.getElementById('job-width').value = q.width;
  if (q.height) document.getElementById('job-height').value = q.height;
  document.getElementById('job-extra-width').value = q.extraWidth || '';
  document.getElementById('job-extra-height').value = q.extraHeight || '';
  if (q.qty) document.getElementById('job-qty').value = q.qty;
  updateJobPriceFields(q.serviceId);
  closeModal('modal-new-quote');
  openModal('modal-new-job');
  // Mark quote
  q.status = 'converted';
  DB.Quotes.save(q);
}

function deleteQuote(id) {
  confirm('Delete Quote', 'Are you sure you want to delete this quote?', () => {
    DB.Quotes.delete(id);
    renderQuotes();
    toast('Quote deleted');
  });
}

function openNewQuoteModal() {
  document.getElementById('quote-edit-id').value = '';
  document.getElementById('quote-customer-text').value = '';
  document.getElementById('quote-customer-id').value = '';
  document.getElementById('quote-service-text').value = '';
  document.getElementById('quote-service-id').value = '';
  document.getElementById('quote-width').value = '';
  document.getElementById('quote-height').value = '';
  document.getElementById('quote-extra-width').value = '';
  document.getElementById('quote-extra-height').value = '';
  document.getElementById('quote-qty').value = '';
  document.getElementById('quote-price').value = '';
  document.getElementById('quote-notes').value = '';
  document.getElementById('quote-price-preview').style.display = 'none';
  document.getElementById('quote-field-width').style.display = 'none';
  document.getElementById('quote-field-height').style.display = 'none';
  document.getElementById('quote-field-extra-width').style.display = 'none';
  document.getElementById('quote-field-extra-height').style.display = 'none';
  document.getElementById('quote-field-qty').style.display = 'none';
  if (document.getElementById('quote-toggle-extra-group')) {
    document.getElementById('quote-toggle-extra-group').style.display = 'none';
  }
  openModal('modal-new-quote');
}

function saveQuote() {
  const custId = document.getElementById('quote-customer-id').value;
  const custName = document.getElementById('quote-customer-text').value.trim();
  const svcText = document.getElementById('quote-service-text').value.trim();
  const svcId = document.getElementById('quote-service-id').value;
  const price = parseFloat(document.getElementById('quote-price').value);

  if (!custName) { toast('Please select a customer', true); return; }
  if (!svcText) { toast('Please select a service', true); return; }
  if (!price || price <= 0) { toast('Please enter a valid price', true); return; }

  const q = {
    id: document.getElementById('quote-edit-id').value || null,
    customerId: custId, customerName: custName,
    service: svcText, serviceId: svcId,
    width: parseFloat(document.getElementById('quote-width').value) || null,
    height: parseFloat(document.getElementById('quote-height').value) || null,
    extraWidth: parseFloat(document.getElementById('quote-extra-width').value) || null,
    extraHeight: parseFloat(document.getElementById('quote-extra-height').value) || null,
    qty: parseInt(document.getElementById('quote-qty').value) || null,
    price, notes: document.getElementById('quote-notes').value.trim(),
    status: 'pending',
  };

  DB.Quotes.save(q);
  DB.Activity.log('quote', `Created quote ${q.id} for ${q.customerName} — ${ETB(q.price)}`, q.id);
  closeModal('modal-new-quote');
  toast('Quote saved!');
  renderQuotes();
}

// ══════════════════════════════════════════════════
// JOBS
// ══════════════════════════════════════════════════
function renderJobs() {
  const search = document.getElementById('jobs-search')?.value.toLowerCase() || '';
  const statusFilter = document.getElementById('jobs-status-filter')?.value || '';
  const empFilter = document.getElementById('jobs-emp-filter')?.value || '';
  const priorityFilter = document.getElementById('jobs-priority-filter')?.value || '';

  // Populate employee filter
  const empSel = document.getElementById('jobs-emp-filter');
  if (empSel && !empSel.dataset.populated) {
    DB.Employees.all().forEach(e => {
      const opt = new Option(e.name, e.id);
      empSel.add(opt);
    });
    empSel.dataset.populated = '1';
  }

  let jobs = DB.Jobs.all();
  if (search) jobs = jobs.filter(j =>
    (j.id||'').toLowerCase().includes(search) ||
    (j.customerName||'').toLowerCase().includes(search) ||
    (j.service||'').toLowerCase().includes(search) ||
    (j.notes||'').toLowerCase().includes(search)
  );
  if (statusFilter) jobs = jobs.filter(j => j.status === statusFilter);
  if (empFilter) jobs = jobs.filter(j => j.employeeId === empFilter);
  if (priorityFilter) jobs = jobs.filter(j => j.priority === priorityFilter);

  jobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  document.getElementById('jobs-table').innerHTML = jobs.map(j => {
    const balance = DB.jobBalance(j);
    const isAdmin = window.FM_SESSION.role === 'admin';
    return `<tr style="cursor:pointer" onclick="viewJobDetail('${j.id}')">
      <td class="td-mono">${j.id}</td>
      <td><strong>${j.customerName}</strong></td>
      <td>${j.service}</td>
      <td>${j.employeeName || '<span style="color:var(--text3)">—</span>'}</td>
      <td style="font-weight:700;">${ETB(j.price)}</td>
      <td style="font-weight:700;color:${balance>0?'var(--red)':'var(--teal)'};">${ETB(balance)}</td>
      <td>${statusBadge(j.status)}</td>
      <td>${j.priority==='urgent'?'<span class="badge badge-red">URGENT</span>':'<span class="badge badge-gray">Normal</span>'}</td>
      <td>
        <div class="td-actions">
          <button class="btn btn-xs btn-ghost" onclick="event.stopPropagation();viewJobDetail('${j.id}')"><i class="fas fa-eye"></i></button>
          ${isAdmin ? `<button class="btn btn-xs btn-ghost" onclick="event.stopPropagation();editJob('${j.id}')"><i class="fas fa-pen"></i></button>
          <button class="btn btn-xs btn-danger" onclick="event.stopPropagation();deleteJob('${j.id}')"><i class="fas fa-trash"></i></button>` : ''}
        </div>
      </td>
    </tr>`;
  }).join('') || `<tr><td colspan="9"><div class="empty"><i class="fas fa-briefcase"></i><div class="empty-title">No jobs found</div></div></td></tr>`;
}

function openNewJobModal() {
  document.getElementById('job-modal-title').textContent = 'New Job';
  document.getElementById('job-edit-id').value = '';
  document.getElementById('job-customer-text').value = '';
  document.getElementById('job-customer-id').value = '';
  document.getElementById('job-customer-phone').value = '';
  document.getElementById('job-service-text').value = '';
  document.getElementById('job-service-id').value = '';
  document.getElementById('job-price').value = '';
  document.getElementById('job-deposit').value = '0';
  document.getElementById('job-notes').value = '';
  document.getElementById('job-status').value = 'new';
  document.getElementById('job-priority').value = 'normal';
  document.getElementById('job-width').value = '';
  document.getElementById('job-height').value = '';
  document.getElementById('job-extra-width').value = '';
  document.getElementById('job-extra-height').value = '';
  document.getElementById('job-qty').value = '';
  document.getElementById('job-deadline').value = '';
  document.getElementById('job-cost-estimate').value = '';
  document.getElementById('price-preview').style.display = 'none';
  document.getElementById('field-width').style.display = 'none';
  document.getElementById('field-height').style.display = 'none';
  document.getElementById('field-extra-width').style.display = 'none';
  document.getElementById('field-extra-height').style.display = 'none';
  document.getElementById('field-qty').style.display = 'none';
  if (document.getElementById('job-toggle-extra-group')) {
    document.getElementById('job-toggle-extra-group').style.display = 'none';
  }
  document.getElementById('job-machine').value = '';

  // Clear additional items
  window._jobItems = [];
  renderJobItemsList();

  // Populate employee dropdown
  const empSel = document.getElementById('job-employee-id');
  empSel.innerHTML = '<option value="">— Unassigned —</option>' +
    DB.Employees.all().map(e => `<option value="${e.id}">${e.name} (${e.role})</option>`).join('');

  openModal('modal-new-job');
}

function editJob(id) {
  const j = DB.Jobs.byId(id);
  if (!j) return;
  if (j.status === 'delivered') {
    toast('Delivered jobs are locked and cannot be edited.', true);
    return;
  }
  openNewJobModal();
  setTimeout(() => {
    document.getElementById('job-modal-title').textContent = 'Edit Job — ' + id;
    document.getElementById('job-edit-id').value = id;
    document.getElementById('job-customer-text').value = j.customerName;
    document.getElementById('job-customer-id').value = j.customerId;
    const cust = DB.Customers.byId(j.customerId);
    if (cust) document.getElementById('job-customer-phone').value = cust.phone || '';
    document.getElementById('job-service-text').value = j.service;
    document.getElementById('job-service-id').value = j.serviceId || '';
    document.getElementById('job-price').value = j.price;
    document.getElementById('job-deposit').value = j.deposit || 0;
    document.getElementById('job-notes').value = j.notes || '';
    document.getElementById('job-status').value = j.status;
    document.getElementById('job-priority').value = j.priority || 'normal';
    document.getElementById('job-machine').value = j.machine || '';
    document.getElementById('job-employee-id').value = j.employeeId || '';
    document.getElementById('job-deadline').value = j.deadline || '';
    document.getElementById('job-cost-estimate').value = j.costEstimate || '';
    updateJobPriceFields(j.serviceId);
    if (j.width) document.getElementById('job-width').value = j.width;
    if (j.height) document.getElementById('job-height').value = j.height;
    if (j.extraWidth) document.getElementById('job-extra-width').value = j.extraWidth;
    if (j.extraHeight) document.getElementById('job-extra-height').value = j.extraHeight;
    if (j.qty) document.getElementById('job-qty').value = j.qty;
    initExtraFields('job');
    // Restore additional items
    window._jobItems = j.additionalItems ? [...j.additionalItems] : [];
    renderJobItemsList();
  }, 50);
}

function saveJob() {
  const editId = document.getElementById('job-edit-id').value;
  let custId = document.getElementById('job-customer-id').value;
  const custName = document.getElementById('job-customer-text').value.trim();
  const custPhone = document.getElementById('job-customer-phone').value.trim();
  const svcText = document.getElementById('job-service-text').value.trim();
  const svcId = document.getElementById('job-service-id').value;
  const price = parseFloat(document.getElementById('job-price').value);
  const deposit = parseFloat(document.getElementById('job-deposit').value) || 0;
  const depositMethod = document.getElementById('job-deposit-method') ? document.getElementById('job-deposit-method').value : 'cash';
  const empId = document.getElementById('job-employee-id').value;
  const status = document.getElementById('job-status').value;

  if (!custName) { toast('Please select a customer', true); return; }
  if (!svcText) { toast('Please enter a service', true); return; }
  if (!price || price <= 0) { toast('Please enter a valid price', true); return; }

  if (!custId) {
    const existingCust = DB.Customers.all().find(c => c.name.toLowerCase() === custName.toLowerCase());
    if (existingCust) {
      custId = existingCust.id;
      if (custPhone && existingCust.phone !== custPhone) {
        existingCust.phone = custPhone;
        DB.Customers.save(existingCust);
      }
    } else {
      const newCust = DB.Customers.save({ name: custName, phone: custPhone, type: 'walk-in' });
      custId = newCust.id;
    }
  } else {
    const existingCust = DB.Customers.byId(custId);
    if (existingCust && custPhone && existingCust.phone !== custPhone) {
      existingCust.phone = custPhone;
      DB.Customers.save(existingCust);
    }
  }

  const existing = editId ? DB.Jobs.byId(editId) : null;
  const emp = empId ? DB.Employees.byId(empId) : null;
  const deadline = document.getElementById('job-deadline').value;
  const costEstimate = parseFloat(document.getElementById('job-cost-estimate').value) || 0;

  const job = {
    id: editId || null,
    customerId: custId,
    customerName: custName,
    service: svcText,
    serviceId: svcId,
    width: parseFloat(document.getElementById('job-width').value) || null,
    height: parseFloat(document.getElementById('job-height').value) || null,
    extraWidth: parseFloat(document.getElementById('job-extra-width').value) || null,
    extraHeight: parseFloat(document.getElementById('job-extra-height').value) || null,
    qty: parseInt(document.getElementById('job-qty').value) || null,
    price, deposit,
    employeeId: empId || null,
    employeeName: emp ? emp.name : null,
    machine: document.getElementById('job-machine').value,
    status,
    priority: document.getElementById('job-priority').value,
    notes: document.getElementById('job-notes').value.trim(),
    deadline: deadline || null,
    costEstimate: costEstimate || 0,
    additionalItems: window._jobItems ? [...window._jobItems] : [],
    subtasks: existing?.subtasks || [
      { id: 1, text: 'Design Artwork', completed: false, completedBy: null, completedAt: null },
      { id: 2, text: 'Client Approval', completed: false, completedBy: null, completedAt: null },
      { id: 3, text: 'Print Production', completed: false, completedBy: null, completedAt: null },
      { id: 4, text: 'Finishing / Trimming', completed: false, completedBy: null, completedAt: null }
    ],
    createdAt: existing?.createdAt || null,
  };

  // Workflow Guardrails
  if (status === 'printing' && (!existing || existing.status !== 'printing')) {
    const files = editId ? DB.Files.byJob(editId) : [];
    if (files.length === 0) {
      toast('A print file must be uploaded before moving to Printing', true);
      return;
    }
    // Auto-deduct stock if moving to printing and all checks pass
    autoDeductStock(job);
  }

  const saved = DB.Jobs.save(job);
  DB.Activity.log('job', `${editId ? 'Updated' : 'Created'} job ${saved.id} — ${custName} — ${svcText}`, saved.id);

  // If deposit paid on creation, log it as a proper payment record
  if (!editId && deposit > 0) {
    DB.Payments.save({
      jobId: saved.id, customerId: custId, customerName: custName,
      amount: deposit, method: depositMethod, ref: 'Advance/Deposit',
      date: new Date().toISOString().slice(0, 10), notes: 'Advance payment at job creation',
    });
    DB.Activity.log('payment', `Deposit ${ETB(deposit)} (${depositMethod}) recorded for ${saved.id}`, saved.id);
  }

  closeModal('modal-new-job');
  toast(editId ? 'Job updated!' : 'Job created!');
  renderJobs();
  renderDashboard();
  // Check fair distribution after saving/assigning a job
  checkJobDistribution();
}

// ══════════════════════════════════════════════════
// MULTI-ITEM JOB HELPERS
// ══════════════════════════════════════════════════
window._jobItems = [];

function addJobItem() {
  if (!window._jobItems) window._jobItems = [];
  window._jobItems.push({ desc: '', width: '', height: '', qty: 1, unitPrice: '' });
  renderJobItemsList();
}

function removeJobItem(idx) {
  window._jobItems.splice(idx, 1);
  renderJobItemsList();
  recalcJobItemsTotal();
}

function renderJobItemsList() {
  const container = document.getElementById('job-items-list');
  if (!container) return;
  const items = window._jobItems || [];
  if (items.length === 0) {
    container.innerHTML = '';
    const totEl = document.getElementById('job-items-total');
    if (totEl) totEl.style.display = 'none';
    return;
  }
  container.innerHTML = items.map((item, i) => `
    <div style="display:grid;grid-template-columns:2fr 70px 70px 60px 90px 32px;gap:6px;align-items:center;margin-bottom:6px;padding:8px 10px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--border);">
      <input class="form-input" style="font-size:12px;padding:5px 8px;" placeholder="Item desc. (e.g. Banner 1)"
        value="${escHtml(item.desc)}" oninput="window._jobItems[${i}].desc=this.value">
      <input class="form-input" style="font-size:12px;padding:5px 8px;" type="number" placeholder="W(m)" min="0" step="0.01"
        value="${item.width}" oninput="window._jobItems[${i}].width=parseFloat(this.value)||0;recalcJobItemsTotal()">
      <input class="form-input" style="font-size:12px;padding:5px 8px;" type="number" placeholder="H(m)" min="0" step="0.01"
        value="${item.height}" oninput="window._jobItems[${i}].height=parseFloat(this.value)||0;recalcJobItemsTotal()">
      <input class="form-input" style="font-size:12px;padding:5px 8px;" type="number" placeholder="Qty" min="1"
        value="${item.qty}" oninput="window._jobItems[${i}].qty=parseInt(this.value)||1;recalcJobItemsTotal()">
      <input class="form-input" style="font-size:12px;padding:5px 8px;" type="number" placeholder="Unit ETB" min="0" step="0.01"
        value="${item.unitPrice}" oninput="window._jobItems[${i}].unitPrice=parseFloat(this.value)||0;recalcJobItemsTotal()">
      <button type="button" class="btn btn-xs btn-danger" onclick="removeJobItem(${i})" style="padding:0;width:28px;height:28px;display:flex;align-items:center;justify-content:center;">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `).join('');
  recalcJobItemsTotal();
}

function recalcJobItemsTotal() {
  const items = window._jobItems || [];
  let total = 0;
  for (const item of items) {
    const w = parseFloat(item.width) || 0;
    const h = parseFloat(item.height) || 0;
    const q = parseInt(item.qty) || 1;
    const u = parseFloat(item.unitPrice) || 0;
    // Area-based if width & height provided, else unit-based
    const lineTotal = (w > 0 && h > 0) ? (w * h * q * u) : (q * u);
    total += lineTotal;
  }
  const totEl = document.getElementById('job-items-total');
  if (totEl) {
    if (items.length > 0) {
      totEl.style.display = 'block';
      totEl.textContent = `Additional Items Total: ${ETB(total)}`;
    } else {
      totEl.style.display = 'none';
    }
  }
  // Auto-add to main price field if main price is empty or was set from items
  if (total > 0) {
    const priceEl = document.getElementById('job-price');
    if (priceEl) {
      const mainPrice = parseFloat(priceEl.value) || 0;
      // Only auto-set if price hasn't been manually entered (or is 0)
      if (mainPrice === 0 || priceEl.dataset.fromItems === 'true') {
        priceEl.value = total.toFixed(2);
        priceEl.dataset.fromItems = 'true';
      }
    }
  }
}

function deleteJob(id) {
  confirm('Delete Job', `Delete job ${id}? This cannot be undone.`, () => {
    DB.Jobs.delete(id);
    DB.Activity.log('job', `Deleted job ${id}`, id);
    toast('Job deleted');
    renderJobs();
    renderDashboard();
  });
}

function quickUpdateStatus(jobId) {
  const j = DB.Jobs.byId(jobId);
  if (!j) return;
  const FLOW = ['new', 'design', 'approval', 'approved', 'printing', 'completed', 'delivered'];
  const idx = FLOW.indexOf(j.status);
  if (idx >= FLOW.length - 1) { toast('Job already delivered', true); return; }
  const nextStatus = FLOW[idx + 1];

  // Lock printing without file or approval
  if (nextStatus === 'printing') {
    const files = DB.Files.byJob(jobId);
    if (files.length === 0) {
      toast('A print file must be uploaded before moving to Printing', true);
      return;
    }
    if (j.status !== 'approved') {
      const approved = files.some(f => f.approval === 'approved');
      if (!approved) {
        toast('Design must be approved before printing!', true);
        return;
      }
    }
  }

  if (nextStatus === 'printing') autoDeductStock(j);
  j.status = nextStatus;
  DB.Jobs.save(j);
  DB.Activity.log('job', `Status advanced to "${STATUS_LABELS[nextStatus]}" — ${j.id}`, j.id);
  toast(`Status → ${STATUS_LABELS[nextStatus]}`);
  renderEmpDashboard();
}

function autoDeductStock(job) {
  // Simplified auto-deduction based on service + size
  const svc = DB.Services.byId(job.serviceId);
  if (!svc) return;
  if (svc.pricingType === 'area' && job.width && job.height) {
    const totalW = (parseFloat(job.width) || 0) + (parseFloat(job.extraWidth) || 0);
    const totalH = (parseFloat(job.height) || 0) + (parseFloat(job.extraHeight) || 0);
    const area = totalW * totalH;
    // Deduct vinyl/paper based on category
    const stock = DB.Stock.all();
    let material = null;
    if (svc.category === 'banner') material = stock.find(s => s.category === 'vinyl');
    else if (svc.category === 'sticker') material = stock.find(s => s.category === 'sticker');
    if (material) {
      material.qty = Math.max(0, parseFloat(material.qty) - area);
      DB.Stock.save(material);
      DB.StockTransactions.save({
        materialId: material.id, materialName: material.name,
        type: 'out', qty: area, jobId: job.id,
        notes: `Auto-deducted for job ${job.id}`,
        user: window.FM_SESSION?.name || 'System',
      });
    }
  }
}

// ── JOB DETAIL MODAL ──
function viewJobDetail(jobId) {
  const j = DB.Jobs.byId(jobId);
  if (!j) return;
  const files = DB.Files.byJob(jobId);
  const payments = DB.Payments.byJob(jobId);
  const balance = DB.jobBalance(j);
  const totalPaid = payments.reduce((s,p)=>s+(parseFloat(p.amount)||0),0);
  const isAdmin = window.FM_SESSION.role === 'admin';

  document.getElementById('detail-job-id').textContent = j.id + ' — ' + j.customerName;

  // Build pipeline
  const FLOW = ['new', 'design', 'approval', 'approved', 'printing', 'completed', 'delivered'];
  const curIdx = FLOW.indexOf(j.status);
  const pipeline = FLOW.map((s, i) => {
    const cls = i < curIdx ? 'done' : i === curIdx ? 'active' : 'inactive';
    return `<span class="pipe-step ${cls}">${STATUS_LABELS[s]}</span>${i < FLOW.length-1 ? '<span class="pipe-arrow">›</span>' : ''}`;
  }).join('');

  document.getElementById('modal-job-detail-body').innerHTML = `
    <div class="pipeline">${pipeline}</div>

    <!-- Info grid -->
    <div class="job-detail-section">
      <div class="job-detail-section-title"><i class="fas fa-info-circle"></i> Job Information</div>
      <div class="job-detail-grid">
        <div class="job-detail-item"><label>Customer</label><span>${j.customerName}</span></div>
        <div class="job-detail-item"><label>Service</label><span>${j.service}</span></div>
        <div class="job-detail-item"><label>Assigned To</label><span>${j.employeeName || '—'}</span></div>
        <div class="job-detail-item"><label>Machine</label><span>${j.machine ? j.machine.replace('_',' ') : '—'}</span></div>
        <div class="job-detail-item"><label>Size / Qty</label><span>${j.width&&j.height ? j.width+'m × '+j.height+'m' + (j.extraWidth || j.extraHeight ? ` (+ ${j.extraWidth||0}m × ${j.extraHeight||0}m extra)` : '') + (j.qty ? ' × ' + j.qty + ' pcs' : '') : j.qty ? j.qty+' pcs' : '—'}</span></div>
        <div class="job-detail-item"><label>Priority</label><span>${j.priority==='urgent'?'<span class="badge badge-red">URGENT</span>':'Normal'}</span></div>
        <div class="job-detail-item"><label>Created</label><span>${fmtDate(j.createdAt)}</span></div>
        <div class="job-detail-item"><label>Last Updated</label><span>${fmtDate(j.updatedAt)}</span></div>
      </div>
      ${j.notes ? `<div style="margin-top:12px;padding:10px;background:var(--bg2);border-radius:8px;font-size:13px;color:var(--text2);"><strong>Notes:</strong> ${j.notes}</div>` : ''}
    </div>

    <!-- Payment summary -->
    <div class="job-detail-section">
      <div class="job-detail-section-title"><i class="fas fa-money-bill-wave"></i> Payment Summary</div>
      <div class="job-detail-grid">
        <div class="job-detail-item"><label>Total Price</label><span style="font-size:16px;font-weight:800;">${ETB(j.price)}</span></div>
        <div class="job-detail-item"><label>Total Paid</label><span style="font-weight:700;color:var(--teal);">${ETB(totalPaid)}</span></div>
        <div class="job-detail-item"><label>Remaining Balance</label><span style="font-weight:700;font-size:16px;color:${balance>0?'var(--red)':'var(--teal)'};">${ETB(balance)}</span></div>
        <div class="job-detail-item"><label>Deposit</label><span>${ETB(j.deposit||0)}</span></div>
      </div>
      ${payments.length ? `<div style="margin-top:10px;">
        ${payments.map(p => `<div class="payment-entry">
          <span class="payment-method-tag ${METHOD_CLASSES[p.method]||'method-cash'}">${METHOD_LABELS[p.method]||p.method}</span>
          <span style="font-weight:700;flex:1;">${ETB(p.amount)}</span>
          <span style="font-size:11px;color:var(--text3);">${fmtDate(p.date||p.createdAt)}</span>
          ${p.ref ? `<span style="font-size:11px;font-family:var(--font-mono);color:var(--text3);">${p.ref}</span>` : ''}
        </div>`).join('')}
      </div>` : '<div style="font-size:12px;color:var(--text3);margin-top:8px;">No additional payments recorded yet.</div>'}
      ${isAdmin && balance > 0 ? `<button class="btn btn-primary btn-sm" style="margin-top:12px;" onclick="prefillPayment('${j.id}')"><i class="fas fa-plus"></i> Record Payment</button>` : ''}
    </div>

    <!-- Files -->
    <div class="job-detail-section">
      <div class="job-detail-section-title" style="justify-content:space-between;">
        <span><i class="fas fa-folder-open"></i> File Locations</span>
        <button class="btn btn-xs btn-ghost" onclick="openAddFileModal('${j.id}')"><i class="fas fa-plus"></i> Add File</button>
      </div>
      ${files.length ? files.map(f => `
        <div class="file-entry">
          <i class="fas ${f.type==='final'?'fa-file-pdf':f.type==='design'?'fa-file-image':'fa-file'} file-entry-icon"></i>
          <div class="file-entry-info">
            <div class="file-entry-name">${f.name} <span style="font-size:10px;color:var(--text3);">${f.version||''}</span> ${approvalBadge(f.approval)}</div>
            <div class="file-entry-path">${f.path}</div>
            ${f.notes ? `<div style="font-size:11px;color:var(--text3);margin-top:3px;">${f.notes}</div>` : ''}
            <div style="font-size:10px;color:var(--text3);margin-top:2px;">Added by ${f.addedBy} · ${fmtDate(f.createdAt)}</div>
          </div>
          <button class="file-copy-btn" onclick="copyPath('${f.path.replace(/'/g,"\\'")}')"><i class="fas fa-copy"></i> Copy Path</button>
        </div>
      `).join('') : '<div style="font-size:12px;color:var(--text3);padding:8px 0;">No files attached yet. Click "Add File" to record a file location.</div>'}
    </div>

    <!-- Status Actions -->
    <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;">
      ${isAdmin ? `<button class="btn btn-ghost btn-sm" onclick="editJob('${j.id}');closeModal('modal-job-detail')"><i class="fas fa-pen"></i> Edit Job</button>` : ''}
      ${j.status !== 'delivered' ? `<button class="btn btn-primary btn-sm" onclick="quickUpdateStatus('${j.id}');closeModal('modal-job-detail');"><i class="fas fa-forward-step"></i> Advance Status</button>` : '<span class="badge badge-green"><i class="fas fa-check"></i> Delivered</span>'}
    </div>
  `;

  openModal('modal-job-detail');
}

function copyPath(path) {
  navigator.clipboard.writeText(path).then(() => toast('Path copied to clipboard!')).catch(() => {
    // Fallback
    const el = document.createElement('textarea');
    el.value = path;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    toast('Path copied!');
  });
}

function prefillPayment(jobId) {
  closeModal('modal-job-detail');
  const j = DB.Jobs.byId(jobId);
  document.getElementById('payment-job-text').value = j.id + ' — ' + j.customerName;
  document.getElementById('payment-job-id').value = jobId;
  document.getElementById('payment-date').value = new Date().toISOString().slice(0, 10);
  updatePaymentBalanceInfo(jobId);
  openModal('modal-record-payment');
}

// ══════════════════════════════════════════════════
// CUSTOMERS
// ══════════════════════════════════════════════════
function renderCustomers() {
  const search = document.getElementById('customers-search')?.value.toLowerCase() || '';
  const typeFilter = document.getElementById('customers-type-filter')?.value || '';

  let customers = DB.Customers.all();
  if (search) customers = customers.filter(c =>
    (c.name||'').toLowerCase().includes(search) ||
    (c.phone||'').includes(search)
  );
  if (typeFilter) customers = customers.filter(c => c.type === typeFilter);
  customers.sort((a, b) => a.name.localeCompare(b.name));

  document.getElementById('customers-table').innerHTML = customers.map(c => {
    const jobs = DB.Jobs.byCustomer(c.id);
    const billed = DB.customerTotalBilled(c.id);
    const debt = DB.customerDebt(c.id);
    const typeColors = { corporate: 'badge-blue', government: 'badge-purple', ngo: 'badge-amber', 'walk-in': 'badge-gray' };
    return `<tr style="cursor:pointer" onclick="viewCustomerDetail('${c.id}')">
      <td><div style="display:flex;align-items:center;gap:10px;">
        <div style="width:32px;height:32px;border-radius:50%;background:var(--teal-dim);border:1.5px solid var(--teal);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:var(--teal);flex-shrink:0;">${initials(c.name)}</div>
        <div><div style="font-weight:600;">${c.name}</div><div style="font-size:11px;color:var(--text3);">${c.address||''}</div></div>
      </div></td>
      <td class="td-mono">${c.phone}</td>
      <td><span class="badge ${typeColors[c.type]||'badge-gray'}">${c.type||'—'}</span></td>
      <td style="font-weight:700;">${jobs.length}</td>
      <td>${ETB(billed)}</td>
      <td style="font-weight:700;color:${debt>0?'var(--red)':'var(--teal)'};">${ETB(debt)}</td>
      <td>
        <div class="td-actions">
          <button class="btn btn-xs btn-ghost" onclick="event.stopPropagation();viewCustomerDetail('${c.id}')"><i class="fas fa-eye"></i></button>
          <button class="btn btn-xs btn-ghost" onclick="event.stopPropagation();editCustomer('${c.id}')"><i class="fas fa-pen"></i></button>
          <button class="btn btn-xs btn-danger" onclick="event.stopPropagation();deleteCustomer('${c.id}')"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>`;
  }).join('') || `<tr><td colspan="7"><div class="empty"><i class="fas fa-users"></i><div class="empty-title">No customers found</div></div></td></tr>`;
}

function viewCustomerDetail(custId) {
  const c = DB.Customers.byId(custId);
  if (!c) return;
  const jobs = DB.Jobs.byCustomer(custId);
  const billed = DB.customerTotalBilled(custId);
  const paid = DB.customerTotalPaid(custId);
  const debt = DB.customerDebt(custId);

  document.getElementById('customer-detail-title').textContent = 'Customer Profile';
  document.getElementById('modal-customer-detail-body').innerHTML = `
    <div class="profile-header">
      <div class="profile-avatar">${initials(c.name)}</div>
      <div>
        <div class="profile-name">${c.name}</div>
        <div class="profile-sub">${c.phone}${c.email?' · '+c.email:''}</div>
        <div style="margin-top:6px;">${c.type?`<span class="badge badge-blue">${c.type}</span>`:''} ${c.address?`<span style="font-size:12px;color:var(--text3);">${c.address}</span>`:''}</div>
      </div>
    </div>
    <div class="stats-grid" style="margin-bottom:16px;">
      ${statCard('blue','fa-briefcase','Total Jobs',jobs.length,'All time')}
      ${statCard('teal','fa-money-bill','Total Billed',shortETB(billed),'')}
      ${statCard('green','fa-circle-check','Total Paid',shortETB(paid),'')}
      ${statCard('red','fa-triangle-exclamation','Outstanding',shortETB(debt),debt>0?'Owed':'Clear')}
    </div>
    <div class="card">
      <div class="card-header"><span class="card-title">Job History</span></div>
      <div class="table-wrap">
        <table><thead><tr><th>ID</th><th>Service</th><th>Price</th><th>Paid</th><th>Balance</th><th>Status</th><th>Date</th></tr></thead>
        <tbody>${jobs.map(j => {
          const bal = DB.jobBalance(j);
          const jpaid = DB.Payments.totalForJob(j.id);
          return `<tr style="cursor:pointer" onclick="viewJobDetail('${j.id}');closeModal('modal-customer-detail')">
            <td class="td-mono">${j.id}</td><td>${j.service}</td>
            <td>${ETB(j.price)}</td><td>${ETB(jpaid)}</td>
            <td style="color:${bal>0?'var(--red)':'var(--teal)'};">${ETB(bal)}</td>
            <td>${statusBadge(j.status)}</td>
            <td class="td-mono">${fmtDate(j.createdAt)}</td>
          </tr>`;
        }).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--text3);padding:24px;">No jobs yet</td></tr>'}
        </tbody></table>
      </div>
    </div>
    <div style="display:flex;gap:8px;margin-top:14px;justify-content:flex-end;">
      <button class="btn btn-ghost btn-sm" onclick="editCustomer('${c.id}');closeModal('modal-customer-detail')"><i class="fas fa-pen"></i> Edit</button>
      <button class="btn btn-primary btn-sm" onclick="closeModal('modal-customer-detail');openNewJobModal();document.getElementById('job-customer-text').value='${c.name.replace(/'/g,"\\'")}';document.getElementById('job-customer-id').value='${c.id}';document.getElementById('job-customer-phone').value='${c.phone||''}';"><i class="fas fa-plus"></i> New Job</button>
    </div>
  `;
  openModal('modal-customer-detail');
}

function editCustomer(id) {
  const c = DB.Customers.byId(id);
  if (!c) return;
  document.getElementById('customer-modal-title').textContent = 'Edit Customer';
  document.getElementById('customer-edit-id').value = id;
  document.getElementById('cust-name').value = c.name;
  document.getElementById('cust-phone').value = c.phone;
  document.getElementById('cust-email').value = c.email || '';
  document.getElementById('cust-address').value = c.address || '';
  document.getElementById('cust-type').value = c.type || 'walk-in';
  document.getElementById('cust-notes').value = c.notes || '';
  openModal('modal-new-customer');
}

function saveCustomer() {
  const editId = document.getElementById('customer-edit-id').value;
  const name = document.getElementById('cust-name').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  if (!name || !phone) { toast('Name and phone are required', true); return; }

  const cust = {
    id: editId || null,
    name, phone,
    email: document.getElementById('cust-email').value.trim(),
    address: document.getElementById('cust-address').value.trim(),
    type: document.getElementById('cust-type').value,
    notes: document.getElementById('cust-notes').value.trim(),
  };

  const saved = DB.Customers.save(cust);
  DB.Activity.log('customer', `${editId?'Updated':'Created'} customer ${saved.name}`, saved.id);

  // If opened from job modal, auto-fill
  const jobCustText = document.getElementById('job-customer-text');
  if (jobCustText && document.getElementById('modal-new-job').classList.contains('open')) {
    jobCustText.value = saved.name;
    document.getElementById('job-customer-id').value = saved.id;
    document.getElementById('job-customer-phone').value = saved.phone;
  }

  closeModal('modal-new-customer');
  toast(editId ? 'Customer updated!' : 'Customer added!');
  if (document.getElementById('page-customers').classList.contains('active')) renderCustomers();
}

function deleteCustomer(id) {
  confirm('Delete Customer', 'Delete this customer? Their job records will remain.', () => {
    DB.Customers.delete(id);
    toast('Customer deleted');
    renderCustomers();
  });
}

// ══════════════════════════════════════════════════
// PAYMENTS
// ══════════════════════════════════════════════════
function renderPayments() {
  const search = document.getElementById('payments-search')?.value.toLowerCase() || '';
  const methodFilter = document.getElementById('payments-method-filter')?.value || '';

  let payments = DB.Payments.all();
  if (search) payments = payments.filter(p =>
    (p.customerName||'').toLowerCase().includes(search) ||
    (p.jobId||'').toLowerCase().includes(search) ||
    (p.ref||'').toLowerCase().includes(search)
  );
  if (methodFilter) payments = payments.filter(p => p.method === methodFilter);
  payments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const total = payments.reduce((s, p) => s + (parseFloat(p.amount)||0), 0);
  const byMethod = {};
  payments.forEach(p => { byMethod[p.method] = (byMethod[p.method]||0) + (parseFloat(p.amount)||0); });

  document.getElementById('payment-stats').innerHTML = `
    ${statCard('teal','fa-money-bill-wave','Total Collected',shortETB(total),'All filtered payments')}
    ${statCard('amber','fa-mobile-screen','Telebirr',shortETB(byMethod.telebirr||0),'')}
    ${statCard('blue','fa-landmark','CBE',shortETB(byMethod.cbe||0),'')}
    ${statCard('green','fa-wallet','Cash',shortETB(byMethod.cash||0),'')}
    ${statCard('purple','fa-building-columns','Bank Transfer',shortETB(byMethod.bank_transfer||0),'')}
  `;

  document.getElementById('payments-table').innerHTML = payments.map(p => `
    <tr>
      <td class="td-mono">${fmtDate(p.date||p.createdAt)}</td>
      <td><strong>${p.customerName}</strong></td>
      <td class="td-mono" style="cursor:pointer;color:var(--teal);" onclick="viewJobDetail('${p.jobId}')">${p.jobId}</td>
      <td style="font-weight:800;font-size:15px;">${ETB(p.amount)}</td>
      <td><span class="payment-method-tag ${METHOD_CLASSES[p.method]||'method-cash'}">${METHOD_LABELS[p.method]||p.method}</span></td>
      <td class="td-mono">${p.ref||'—'}</td>
      <td style="font-size:12px;color:var(--text3);">${p.recordedBy||'Admin'}</td>
    </tr>
  `).join('') || `<tr><td colspan="7"><div class="empty"><i class="fas fa-money-bill-wave"></i><div class="empty-title">No payments found</div></div></td></tr>`;
}

function filterJobSuggestions() {
  const q = document.getElementById('payment-job-text').value.toLowerCase();
  const list = document.getElementById('payment-job-suggestions');
  const jobs = DB.Jobs.all().filter(j =>
    (j.id||'').toLowerCase().includes(q) ||
    (j.customerName||'').toLowerCase().includes(q)
  ).slice(0, 8);

  if (!jobs.length) { list.style.display = 'none'; return; }
  list.innerHTML = jobs.map(j => {
    const bal = DB.jobBalance(j);
    return `<div class="autocomplete-item" onclick="selectPaymentJob('${j.id}')">
      <span>${j.id} — ${j.customerName}</span>
      <span class="item-sub">${j.service} · Balance: ${ETB(bal)}</span>
    </div>`;
  }).join('');
  list.style.display = 'block';
}

function selectPaymentJob(jobId) {
  const j = DB.Jobs.byId(jobId);
  document.getElementById('payment-job-text').value = j.id + ' — ' + j.customerName;
  document.getElementById('payment-job-id').value = jobId;
  document.getElementById('payment-job-suggestions').style.display = 'none';
  updatePaymentBalanceInfo(jobId);
}

function updatePaymentBalanceInfo(jobId) {
  const j = DB.Jobs.byId(jobId);
  const info = document.getElementById('payment-balance-info');
  if (!j) { info.style.display = 'none'; return; }
  const balance = DB.jobBalance(j);
  info.style.display = 'block';
  info.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
    <div><span style="color:var(--text3);font-size:12px;">Total Price:</span> <strong>${ETB(j.price)}</strong></div>
    <div><span style="color:var(--text3);font-size:12px;">Already Paid:</span> <strong style="color:var(--teal);">${ETB(DB.Payments.totalForJob(j.id))}</strong></div>
    <div><span style="color:var(--text3);font-size:12px;">Remaining:</span> <strong style="color:${balance>0?'var(--red)':'var(--teal)'};">${ETB(balance)}</strong></div>
  </div>`;
  document.getElementById('payment-amount').value = balance > 0 ? balance : '';
}

function savePayment() {
  const jobId = document.getElementById('payment-job-id').value;
  const amount = parseFloat(document.getElementById('payment-amount').value);
  const method = document.getElementById('payment-method').value;
  const ref = document.getElementById('payment-ref').value.trim();
  const date = document.getElementById('payment-date').value;

  if (!jobId) { toast('Please select a job', true); return; }
  if (!amount || amount <= 0) { toast('Please enter a valid amount', true); return; }

  const j = DB.Jobs.byId(jobId);
  if (!j) { toast('Job not found', true); return; }

  const currentBalance = DB.jobBalance(j);
  if (amount > currentBalance) {
    toast(`Payment exceeds remaining balance (${ETB(currentBalance)})`, true);
    return;
  }

  const payment = {
    jobId, customerId: j.customerId, customerName: j.customerName,
    amount, method, ref, date: date || new Date().toISOString().slice(0, 10),
    notes: document.getElementById('payment-notes').value.trim(),
    recordedBy: window.FM_SESSION.name,
  };

  // Attach receipt file if one was uploaded
  const receiptInput = document.getElementById('payment-receipt-file');
  if (receiptInput && receiptInput.files && receiptInput.files[0]) {
    payment.receiptFileName = receiptInput.files[0].name;
  }

  DB.Payments.save(payment);
  DB.Activity.log('payment', `Recorded ${ETB(amount)} (${METHOD_LABELS[method]}) for ${j.id}`, jobId);

  // Check if job is now fully paid
  const newBalance = DB.jobBalance(DB.Jobs.byId(jobId));
  if (newBalance <= 0) {
    toast(`✅ ${j.id} is now PAID IN FULL!`, false, 5000);
    DB.Activity.log('payment', `Job ${j.id} marked as Paid in Full — balance cleared`, jobId);
    // Auto-flag on job record
    const updatedJob = DB.Jobs.byId(jobId);
    if (updatedJob) {
      updatedJob.paidInFull = true;
      updatedJob.paidInFullAt = new Date().toISOString();
      DB.Jobs.save(updatedJob);
    }
  }

  closeModal('modal-record-payment');
  if (newBalance > 0) toast(`Payment of ${ETB(amount)} recorded! Balance: ${ETB(newBalance)}`);
  if (document.getElementById('page-payments').classList.contains('active')) renderPayments();
  if (document.getElementById('page-dashboard').classList.contains('active')) renderDashboard();
  if (document.getElementById('page-jobs').classList.contains('active')) renderJobs();
  checkJobDistribution();
}


// ══════════════════════════════════════════════════
// DEBT TRACKER
// ══════════════════════════════════════════════════
function renderDebt() {
  const customers = DB.Customers.all();
  const debtors = customers.map(c => ({
    ...c,
    debt: DB.customerDebt(c.id),
    openJobs: DB.Jobs.byCustomer(c.id).filter(j => j.status !== 'delivered' && DB.jobBalance(j) > 0),
    oldestDate: DB.Jobs.byCustomer(c.id)
      .filter(j => DB.jobBalance(j) > 0)
      .map(j => j.createdAt).sort()[0],
  })).filter(c => c.debt > 0).sort((a, b) => b.debt - a.debt);

  const totalDebt = debtors.reduce((s, c) => s + c.debt, 0);
  const aging = { a: 0, b: 0, c: 0, d: 0 };
  debtors.forEach(c => {
    const age = daysAgo(c.oldestDate);
    if (age <= 30) aging.a += c.debt;
    else if (age <= 60) aging.b += c.debt;
    else if (age <= 90) aging.c += c.debt;
    else aging.d += c.debt;
  });

  document.getElementById('debt-stats').innerHTML = `
    ${statCard('red','fa-triangle-exclamation','Total Outstanding',shortETB(totalDebt),`${debtors.length} customers`)}
    ${statCard('amber','fa-clock','0-30 Days',shortETB(aging.a),'Recent')}
    ${statCard('red','fa-calendar-xmark','31-90 Days',shortETB(aging.b+aging.c),'Overdue')}
    ${statCard('red','fa-skull-crossbones','90+ Days',shortETB(aging.d),'Critical')}
  `;

  document.getElementById('debt-table').innerHTML = debtors.map(c => {
    const age = daysAgo(c.oldestDate);
    const agingClass = age > 90 ? 'badge-red' : age > 30 ? 'badge-amber' : 'badge-gray';
    return `<tr style="cursor:pointer" onclick="viewCustomerDetail('${c.id}')">
      <td><div style="font-weight:600;">${c.name}</div><div style="font-size:11px;color:var(--text3);">${c.address||''}</div></td>
      <td class="td-mono">${c.phone}</td>
      <td>${c.openJobs.length}</td>
      <td style="font-weight:800;font-size:15px;color:var(--red);">${ETB(c.debt)}</td>
      <td class="td-mono">${fmtDate(c.oldestDate)}</td>
      <td><span class="badge ${agingClass}">${age} days</span></td>
      <td>
        <button class="btn btn-xs btn-primary" onclick="event.stopPropagation();prefillPayment('${c.openJobs[0]?.id||''}')"><i class="fas fa-plus"></i> Record Payment</button>
      </td>
    </tr>`;
  }).join('') || `<tr><td colspan="7"><div class="empty"><i class="fas fa-check-circle" style="color:var(--teal)"></i><div class="empty-title">No outstanding debt!</div><div class="empty-sub">All customers are fully paid up.</div></div></td></tr>`;

  // Aging chart
  const agingData = [
    { label: '0–30 days', val: aging.a, color: 'var(--teal)' },
    { label: '31–60 days', val: aging.b, color: 'var(--amber)' },
    { label: '61–90 days', val: aging.c, color: '#f97316' },
    { label: '90+ days', val: aging.d, color: 'var(--red)' },
  ];
  const maxAging = Math.max(...agingData.map(a => a.val), 1);
  document.getElementById('debt-aging').innerHTML = agingData.map(a => `
    <div class="aging-item">
      <span class="aging-label">${a.label}</span>
      <div class="aging-bar-wrap"><div class="aging-bar-fill" style="width:${(a.val/maxAging)*100}%;background:${a.color};"></div></div>
      <span class="aging-val" style="color:${a.color};">${ETB(a.val)}</span>
    </div>
  `).join('') + `<div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
    <strong style="font-size:13px;">Total Outstanding</strong>
    <strong style="font-size:18px;color:var(--red);">${ETB(totalDebt)}</strong>
  </div>`;
}

// ══════════════════════════════════════════════════
// FILE MANAGEMENT
// ══════════════════════════════════════════════════
function renderFiles() {
  const search = document.getElementById('files-search')?.value.toLowerCase() || '';
  const typeFilter = document.getElementById('files-type-filter')?.value || '';
  const approvalFilter = document.getElementById('files-approval-filter')?.value || '';

  let files = DB.Files.all();
  if (search) files = DB.Files.search(search);
  if (typeFilter) files = files.filter(f => f.type === typeFilter);
  if (approvalFilter) files = files.filter(f => f.approval === approvalFilter);
  files.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const cardContainer = document.getElementById('files-table').closest('.card');
  if (cardContainer) {
    if (files.length === 0) {
      cardContainer.innerHTML = `<div class="empty" style="padding:40px;"><i class="fas fa-folder-open" style="font-size:32px;color:var(--text3)"></i><div class="empty-title" style="margin-top:10px;">No files found</div></div>`;
      return;
    }

    cardContainer.innerHTML = `<div class="files-grid">` + files.map(f => {
      const ext = f.path.split('.').pop().toLowerCase();
      const tagClass = ['pdf', 'ai', 'psd'].includes(ext) ? ext : 'other';
      return `
        <div class="file-card">
          <div class="file-card-header">
            <div>
              <span class="file-card-tag ${tagClass}">${ext}</span>
              <span class="file-card-tag" style="background:var(--teal-dim);color:var(--teal);margin-left:6px">${f.version || 'v1'}</span>
            </div>
            ${approvalBadge(f.approval)}
          </div>
          <div class="file-card-body">
            <div class="file-card-title">${f.name}</div>
            <div style="font-size:11px;color:var(--text3);margin-top:2px;">Job: <span style="color:var(--teal);cursor:pointer;font-weight:600" onclick="viewJobDetail('${f.jobId}')">${f.jobId}</span> · ${f.customerName}</div>
            <div class="file-card-path" title="${f.path}">${f.path}</div>
            ${f.notes ? `<div style="font-style:italic;color:var(--text3);margin-top:6px;font-size:11px;">"${f.notes}"</div>` : ''}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border);padding-top:10px;margin-top:auto;">
            <span style="font-size:10px;color:var(--text3)">By ${f.addedBy} · ${fmtDate(f.createdAt)}</span>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-xs btn-ghost" onclick="copyPath('${f.path.replace(/'/g,"\\'")}')"><i class="fas fa-copy"></i> Copy Path</button>
              <button class="btn btn-xs btn-danger" onclick="deleteFile('${f.id}')"><i class="fas fa-trash"></i></button>
            </div>
          </div>
        </div>
      `;
    }).join('') + `</div>`;
  }
}

function openAddFileModal(jobId) {
  document.getElementById('file-job-id').value = jobId;
  document.getElementById('file-name').value = '';
  document.getElementById('file-path').value = '';
  document.getElementById('file-type').value = 'design';
  document.getElementById('file-version').value = '';
  document.getElementById('file-approval').value = 'pending';
  document.getElementById('file-notes').value = '';
  
  // Clear file uploader UI
  const uploader = document.getElementById('file-uploader');
  if (uploader) uploader.value = '';
  const statusEl = document.getElementById('file-upload-status');
  if (statusEl) statusEl.textContent = 'Or select file to upload';
  const checkbox = document.getElementById('file-send-print-queue');
  if (checkbox) checkbox.checked = false;

  closeModal('modal-job-detail');
  openModal('modal-add-file');
}

function saveFile() {
  const jobId = document.getElementById('file-job-id').value;
  const name = document.getElementById('file-name').value.trim();
  const path = document.getElementById('file-path').value.trim();

  if (!name || !path) { toast('File name and path are required', true); return; }

  const j = DB.Jobs.byId(jobId);
  const inPrintQueue = document.getElementById('file-send-print-queue')?.checked || false;
  
  const file = {
    jobId, customerName: j ? j.customerName : '',
    name, path,
    type: document.getElementById('file-type').value,
    version: document.getElementById('file-version').value.trim(),
    approval: document.getElementById('file-approval').value,
    notes: document.getElementById('file-notes').value.trim(),
    addedBy: window.FM_SESSION.name,
    inPrintQueue: inPrintQueue
  };

  DB.Files.save(file);
  DB.Activity.log('file', `Added file "${name}" to ${jobId}`, jobId);
  closeModal('modal-add-file');
  toast('File record saved!');
  if (document.getElementById('page-files').classList.contains('active')) renderFiles();
}

function deleteFile(id) {
  confirm('Delete File Record', 'Remove this file record? The actual file on your computer is NOT deleted.', () => {
    DB.Files.delete(id);
    toast('File record removed');
    renderFiles();
  });
}

// ══════════════════════════════════════════════════
// EMPLOYEES
// ══════════════════════════════════════════════════
function renderEmployees() {
  const employees = DB.Employees.all();
  const allJobs = DB.Jobs.all();

  document.getElementById('emp-stats').innerHTML = `
    ${statCard('blue','fa-id-badge','Total Employees',employees.length,'')}
    ${statCard('teal','fa-briefcase','Total Active Jobs',allJobs.filter(j=>!['delivered'].includes(j.status)).length,'')}
    ${statCard('green','fa-check-circle','Delivered This Month',allJobs.filter(j=>j.status==='delivered'&&daysAgo(j.updatedAt)<=30).length,'')}
  `;

  document.getElementById('employees-table').innerHTML = employees.map(e => {
    const myJobs = allJobs.filter(j => j.employeeId === e.id);
    const active = myJobs.filter(j => !['delivered'].includes(j.status)).length;
    const completed = myJobs.filter(j => j.status === 'delivered').length;
    const delayed = myJobs.filter(j => j.status === 'approval' || j.status === 'new').length;
    const score = myJobs.length > 0 ? Math.round((completed / myJobs.length) * 100) : 0;

    const roleColors = { designer: 'badge-purple', printer: 'badge-blue', receptionist: 'badge-teal', manager: 'badge-amber' };
    return `<tr>
      <td><div style="display:flex;align-items:center;gap:10px;">
        <div style="width:32px;height:32px;border-radius:50%;background:var(--teal-dim);border:1.5px solid var(--teal);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:var(--teal);">${initials(e.name)}</div>
        <div><div style="font-weight:600;">${e.name}</div><div style="font-size:11px;color:var(--text3);">${e.username||'No login'}</div></div>
      </div></td>
      <td><span class="badge ${roleColors[e.role]||'badge-gray'}">${e.role||'—'}</span></td>
      <td class="td-mono">${e.phone||'—'}</td>
      <td style="font-weight:700;color:var(--blue);">${active}</td>
      <td style="font-weight:700;color:var(--teal);">${completed}</td>
      <td style="font-weight:700;color:var(--amber);">${delayed}</td>
      <td>
        <div style="display:flex;align-items:center;gap:8px;">
          <div style="flex:1;"><div class="progress-bar"><div class="progress-fill" style="width:${score}%;"></div></div></div>
          <span style="font-size:11px;font-weight:700;min-width:32px;font-family:var(--font-mono);">${score}%</span>
        </div>
      </td>
      <td>
        <div class="td-actions">
          <button class="btn btn-xs btn-ghost" onclick="editEmployee('${e.id}')"><i class="fas fa-pen"></i></button>
          <button class="btn btn-xs btn-danger" onclick="deleteEmployee('${e.id}')"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>`;
  }).join('') || `<tr><td colspan="8"><div class="empty"><i class="fas fa-id-badge"></i><div class="empty-title">No employees</div></div></td></tr>`;
}

function editEmployee(id) {
  const e = DB.Employees.byId(id);
  if (!e) return;
  document.getElementById('employee-modal-title').textContent = 'Edit Employee';
  document.getElementById('employee-edit-id').value = id;
  document.getElementById('emp-name').value = e.name;
  document.getElementById('emp-phone').value = e.phone || '';
  document.getElementById('emp-role').value = e.role || 'designer';
  document.getElementById('emp-username').value = e.username || '';
  document.getElementById('emp-password').value = '';
  document.getElementById('emp-salary').value = e.salary || '';
  document.getElementById('emp-location').value = e.location || '';
  document.getElementById('emp-notes').value = e.notes || '';
  openModal('modal-new-employee');
}

async function saveEmployee() {
  const editId = document.getElementById('employee-edit-id').value;
  const name = document.getElementById('emp-name').value.trim();
  const username = document.getElementById('emp-username').value.trim();
  const plainPassword = document.getElementById('emp-password').value;

  if (!name) { toast('Employee name is required', true); return; }

  const emp = {
    id: editId || null,
    name,
    phone: document.getElementById('emp-phone').value.trim(),
    role: document.getElementById('emp-role').value,
    username,
    salary: parseFloat(document.getElementById('emp-salary').value) || null,
    location: document.getElementById('emp-location').value.trim(),
    notes: document.getElementById('emp-notes').value.trim(),
  };

  const saved = DB.Employees.save(emp);

  // Update/create user account if username provided
  if (username && plainPassword) {
    const existing = DB.Users.byUsername(username);
    const hashedPassword = await hashPassword(plainPassword);
    DB.Users.save({
      id: existing?.id || ('USR-' + Date.now()),
      username, password: hashedPassword, role: 'employee',
      name, employeeId: saved.id,
    });
  }

  DB.Activity.log('employee', `${editId?'Updated':'Added'} employee ${name}`, saved.id);
  closeModal('modal-new-employee');
  toast(editId ? 'Employee updated!' : 'Employee added!');
  renderEmployees();
  renderSettings();
}

function deleteEmployee(id) {
  confirm('Delete Employee', 'Remove this employee? Their assigned jobs will be unassigned.', () => {
    const e = DB.Employees.byId(id);
    // Unassign their jobs
    DB.Jobs.byEmployee(id).forEach(j => { j.employeeId = null; j.employeeName = null; DB.Jobs.save(j); });
    DB.Employees.delete(id);
    toast('Employee removed');
    renderEmployees();
  });
}

// ══════════════════════════════════════════════════
// STOCK
// ══════════════════════════════════════════════════
function renderStock() {
  const stock = DB.Stock.all();
  const txns = DB.StockTransactions.recent(10);

  const lowItems = stock.filter(s => parseFloat(s.qty) <= parseFloat(s.minQty||0));
  const totalValue = stock.reduce((s, m) => s + (parseFloat(m.qty)||0) * (parseFloat(m.costPerUnit)||0), 0);

  document.getElementById('stock-stats').innerHTML = `
    ${statCard('blue','fa-boxes-stacked','Total Materials',stock.length,'Items tracked')}
    ${statCard('red','fa-triangle-exclamation','Low/Out Stock',lowItems.length,'Need attention')}
    ${statCard('teal','fa-coins','Estimated Value',shortETB(totalValue),'Current inventory value')}
  `;

  // Populate material selects
  const matOptions = stock.map(s => `<option value="${s.id}">${s.name} (${s.qty} ${s.unit})</option>`).join('');
  document.getElementById('txn-material').innerHTML = matOptions;
  document.getElementById('waste-material').innerHTML = matOptions;

  document.getElementById('stock-table').innerHTML = stock.map(s => {
    const qty = parseFloat(s.qty) || 0;
    const min = parseFloat(s.minQty) || 0;
    const status = qty <= 0 ? 'out' : qty <= min ? 'low' : 'ok';
    const pct = min > 0 ? Math.min(100, (qty / (min * 3)) * 100) : 50;
    const statusBadges = { ok: '<span class="badge badge-teal">OK</span>', low: '<span class="badge badge-amber">LOW</span>', out: '<span class="badge badge-red">OUT</span>' };
    return `<tr>
      <td><strong>${s.name}</strong></td>
      <td><span class="badge badge-gray">${s.category}</span></td>
      <td>
        <div class="stock-gauge">
          <div class="stock-gauge-bar"><div class="stock-gauge-fill ${status}" style="width:${pct}%;"></div></div>
          <span class="stock-gauge-val stock-${status}">${qty}</span>
        </div>
      </td>
      <td class="td-mono">${min}</td>
      <td class="td-mono">${s.unit}</td>
      <td>${statusBadges[status]}</td>
      <td>
        <div class="td-actions">
          <button class="btn btn-xs btn-ghost" onclick="editStockItem('${s.id}')"><i class="fas fa-pen"></i></button>
          <button class="btn btn-xs btn-danger" onclick="deleteStockItem('${s.id}')"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>`;
  }).join('') || `<tr><td colspan="7"><div class="empty"><i class="fas fa-boxes-stacked"></i><div class="empty-title">No materials added</div></div></td></tr>`;

  // Recent transactions
  document.getElementById('stock-txn-list').innerHTML = txns.length ? txns.map(t => `
    <div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--border);">
      <i class="fas ${t.type==='in'?'fa-arrow-down':'fa-arrow-up'}" style="color:${t.type==='in'?'var(--teal)':'var(--red)'};width:16px;text-align:center;"></i>
      <div style="flex:1;">
        <div style="font-size:12px;font-weight:600;">${t.materialName}</div>
        <div style="font-size:11px;color:var(--text3);">${t.notes||''} · ${t.user}</div>
      </div>
      <span style="font-weight:700;color:${t.type==='in'?'var(--teal)':'var(--red)'};">${t.type==='in'?'+':'−'}${t.qty} ${DB.Stock.byId(t.materialId)?.unit||''}</span>
      <span style="font-size:10px;color:var(--text3);">${fmtDate(t.createdAt)}</span>
    </div>
  `).join('') : '<div class="empty" style="padding:16px;"><i class="fas fa-history"></i><div class="empty-title">No transactions yet</div></div>';
}

function editStockItem(id) {
  const s = DB.Stock.byId(id);
  if (!s) return;
  document.getElementById('stock-modal-title').textContent = 'Edit Material';
  document.getElementById('stock-edit-id').value = id;
  document.getElementById('stock-name').value = s.name;
  document.getElementById('stock-category').value = s.category;
  document.getElementById('stock-qty').value = s.qty;
  document.getElementById('stock-unit').value = s.unit;
  document.getElementById('stock-min').value = s.minQty || '';
  document.getElementById('stock-cost').value = s.costPerUnit || '';
  openModal('modal-new-stock');
}

function saveStockItem() {
  const editId = document.getElementById('stock-edit-id').value;
  const name = document.getElementById('stock-name').value.trim();
  const qty = parseFloat(document.getElementById('stock-qty').value);
  if (!name) { toast('Material name required', true); return; }

  const item = {
    id: editId || null, name,
    category: document.getElementById('stock-category').value,
    qty, unit: document.getElementById('stock-unit').value,
    minQty: parseFloat(document.getElementById('stock-min').value) || 0,
    costPerUnit: parseFloat(document.getElementById('stock-cost').value) || 0,
  };

  DB.Stock.save(item);
  DB.Activity.log('stock', `${editId?'Updated':'Added'} material: ${name} (${qty})`, item.id);
  closeModal('modal-new-stock');
  toast(editId ? 'Material updated!' : 'Material added!');
  renderStock();
}

function deleteStockItem(id) {
  confirm('Delete Material', 'Remove this material from inventory?', () => {
    DB.Stock.delete(id);
    toast('Material removed');
    renderStock();
  });
}

function saveStockTransaction() {
  const type = document.getElementById('txn-type').value;
  const matId = document.getElementById('txn-material').value;
  const qty = parseFloat(document.getElementById('txn-qty').value);
  if (!matId || !qty || qty <= 0) { toast('Select material and enter quantity', true); return; }

  const mat = DB.Stock.byId(matId);
  if (type === 'in') mat.qty = (parseFloat(mat.qty)||0) + qty;
  else if (type === 'out') mat.qty = Math.max(0, (parseFloat(mat.qty)||0) - qty);
  else mat.qty = qty; // adjust

  DB.Stock.save(mat);
  DB.StockTransactions.save({
    materialId: matId, materialName: mat.name, type, qty,
    jobId: document.getElementById('txn-job').value.trim() || null,
    notes: document.getElementById('txn-notes').value.trim(),
    user: window.FM_SESSION.name,
  });
  DB.Activity.log('stock', `${type==='in'?'Stock in':'Stock out'}: ${qty} ${mat.unit} of ${mat.name}`, matId);

  closeModal('modal-stock-transaction');
  toast('Transaction saved!');
  renderStock();
}

// ══════════════════════════════════════════════════
// WASTE LOG
// ══════════════════════════════════════════════════
function renderWaste() {
  const waste = DB.Waste.all().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const totalCost = waste.reduce((s, w) => s + (parseFloat(w.estimatedCost)||0), 0);

  document.getElementById('waste-stats').innerHTML = `
    ${statCard('red','fa-trash-can','Total Waste Events',waste.length,'Logged failures')}
    ${statCard('amber','fa-coins','Total Waste Cost',shortETB(totalCost),'Estimated ETB lost')}
    ${statCard('red','fa-calendar','This Month',waste.filter(w=>daysAgo(w.createdAt)<=30).length,'Recent waste events')}
  `;

  const REASON_LABELS = {
    print_failed: 'Print Failed', wrong_color: 'Wrong Color',
    wrong_size: 'Wrong Size', material_defect: 'Material Defect',
    operator_error: 'Operator Error', other: 'Other'
  };

  document.getElementById('waste-table').innerHTML = waste.map(w => `
    <tr>
      <td class="td-mono">${fmtDate(w.createdAt)}</td>
      <td class="td-mono" style="cursor:pointer;color:var(--teal);" onclick="viewJobDetail('${w.jobId}')">${w.jobId||'—'}</td>
      <td>${w.materialName}</td>
      <td class="td-mono">${w.qty}</td>
      <td><span class="badge badge-amber">${REASON_LABELS[w.reason]||w.reason}</span></td>
      <td style="font-weight:700;color:var(--red);">${ETB(w.estimatedCost||0)}</td>
      <td style="font-size:12px;color:var(--text3);">${w.loggedBy||w.user||'—'}</td>
    </tr>
  `).join('') || `<tr><td colspan="7"><div class="empty"><i class="fas fa-trash-can"></i><div class="empty-title">No waste logged</div></div></td></tr>`;

  // Populate material selects
  const matOptions = DB.Stock.all().map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  document.getElementById('waste-material').innerHTML = matOptions;
}

function saveWaste() {
  const matId = document.getElementById('waste-material').value;
  const qty = parseFloat(document.getElementById('waste-qty').value);
  const reason = document.getElementById('waste-reason').value;
  if (!matId || !qty) { toast('Select material and quantity', true); return; }

  const mat = DB.Stock.byId(matId);
  const estimatedCost = qty * (parseFloat(mat?.costPerUnit)||0);

  // Deduct from stock
  if (mat) {
    mat.qty = Math.max(0, (parseFloat(mat.qty)||0) - qty);
    DB.Stock.save(mat);
  }

  const waste = {
    jobId: document.getElementById('waste-job').value.trim() || null,
    materialId: matId, materialName: mat?.name || '',
    qty, reason, estimatedCost,
    notes: document.getElementById('waste-notes').value.trim(),
    loggedBy: window.FM_SESSION.name,
  };

  DB.Waste.save(waste);
  DB.Activity.log('waste', `Logged ${qty} ${mat?.unit||''} waste (${reason}) — Est. ${ETB(estimatedCost)}`, waste.jobId || 'WASTE');
  closeModal('modal-log-waste');
  toast('Waste logged!');
  renderWaste();
}

// ══════════════════════════════════════════════════
// ANALYTICS
// ══════════════════════════════════════════════════
function renderAnalytics() {
  const period = document.getElementById('analytics-period')?.value || 'month';
  const now = new Date();
  let startDate;
  if (period === 'month') startDate = new Date(now.getFullYear(), now.getMonth(), 1);
  else if (period === 'last_month') startDate = new Date(now.getFullYear(), now.getMonth()-1, 1);
  else if (period === 'quarter') startDate = new Date(now.getFullYear(), Math.floor(now.getMonth()/3)*3, 1);
  else if (period === 'year') startDate = new Date(now.getFullYear(), 0, 1);
  else startDate = new Date(0);

  const endDate = period === 'last_month' ? new Date(now.getFullYear(), now.getMonth(), 0) : now;

  const allPayments = DB.Payments.all().filter(p => {
    const d = new Date(p.createdAt);
    return d >= startDate && d <= endDate;
  });

  const allJobs = DB.Jobs.all().filter(j => {
    const d = new Date(j.createdAt);
    return d >= startDate && d <= endDate;
  });

  const revenue = allPayments.reduce((s, p) => s + (parseFloat(p.amount)||0), 0);
  const totalBilled = allJobs.reduce((s, j) => s + (parseFloat(j.price)||0), 0);
  const customers = DB.Customers.all();
  const totalDebt = customers.reduce((s, c) => s + DB.customerDebt(c.id), 0);

  document.getElementById('analytics-stats').innerHTML = `
    ${statCard('teal','fa-money-bill-wave','Revenue Collected',shortETB(revenue),`${allPayments.length} payments`)}
    ${statCard('blue','fa-file-invoice-dollar','Total Billed',shortETB(totalBilled),`${allJobs.length} jobs`)}
    ${statCard('red','fa-triangle-exclamation','Outstanding Debt',shortETB(totalDebt),'All time')}
    ${statCard('green','fa-check-circle','Jobs Delivered',allJobs.filter(j=>j.status==='delivered').length,'')}
    ${statCard('purple','fa-spinner','Jobs Active',allJobs.filter(j=>!['delivered'].includes(j.status)).length,'')}
  `;

  // Revenue by service
  const byService = {};
  allJobs.forEach(j => {
    byService[j.service] = (byService[j.service]||0) + (parseFloat(j.price)||0);
  });
  const maxSvc = Math.max(...Object.values(byService), 1);
  document.getElementById('analytics-service').innerHTML = Object.entries(byService)
    .sort((a,b)=>b[1]-a[1]).slice(0,6)
    .map(([name, val]) => `<div class="analytics-bar-row">
      <span class="analytics-bar-label" title="${name}">${name}</span>
      <div class="analytics-bar-wrap"><div class="analytics-bar-fill" style="width:${(val/maxSvc)*100}%;"></div></div>
      <span class="analytics-bar-val">${ETB(val)}</span>
    </div>`).join('') || '<div class="empty" style="padding:20px;"><div class="empty-title">No data</div></div>';

  // Payment methods
  const byMethod = {};
  allPayments.forEach(p => { byMethod[p.method] = (byMethod[p.method]||0) + (parseFloat(p.amount)||0); });
  const maxMeth = Math.max(...Object.values(byMethod), 1);
  const methodColors = { telebirr: 'var(--amber)', cbe: 'var(--blue)', cash: 'var(--teal)', bank_transfer: 'var(--purple)' };
  document.getElementById('analytics-methods').innerHTML = Object.entries(byMethod)
    .sort((a,b)=>b[1]-a[1])
    .map(([method, val]) => `<div class="analytics-bar-row">
      <span class="analytics-bar-label">${METHOD_LABELS[method]||method}</span>
      <div class="analytics-bar-wrap"><div class="analytics-bar-fill" style="width:${(val/maxMeth)*100}%;background:${methodColors[method]||'var(--teal)'};"></div></div>
      <span class="analytics-bar-val">${ETB(val)}</span>
    </div>`).join('') || '<div class="empty" style="padding:20px;"><div class="empty-title">No payments</div></div>';

  // Employee performance
  const employees = DB.Employees.all();
  const empPerf = employees.map(e => ({
    name: e.name,
    done: DB.Jobs.byEmployee(e.id).filter(j => j.status === 'delivered').length,
    active: DB.Jobs.byEmployee(e.id).filter(j => !['delivered'].includes(j.status)).length,
  })).sort((a,b)=>b.done-a.done);
  const maxDone = Math.max(...empPerf.map(e=>e.done), 1);
  document.getElementById('analytics-emp-perf').innerHTML = empPerf.map(e => `
    <div class="analytics-bar-row">
      <span class="analytics-bar-label">${e.name}</span>
      <div class="analytics-bar-wrap"><div class="analytics-bar-fill" style="width:${(e.done/maxDone)*100}%;"></div></div>
      <span class="analytics-bar-val">${e.done} done</span>
    </div>
  `).join('') || '<div class="empty" style="padding:20px;"><div class="empty-title">No employees</div></div>';

  // Monthly revenue trend (last 6 months)
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const mName = d.toLocaleDateString('en-ET', { month: 'short' });
    const mRevenue = DB.Payments.all().filter(p => {
      const pd = new Date(p.createdAt);
      return pd.getMonth() === d.getMonth() && pd.getFullYear() === d.getFullYear();
    }).reduce((s, p) => s + (parseFloat(p.amount)||0), 0);
    months.push({ name: mName, val: mRevenue });
  }
  const maxMonth = Math.max(...months.map(m=>m.val), 1);
  document.getElementById('analytics-trend').innerHTML = `
    <div style="display:flex;align-items:flex-end;gap:8px;height:120px;padding:0 4px;">
      ${months.map(m => `
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;">
          <div style="font-size:10px;color:var(--text3);font-family:var(--font-mono);">${ETB(m.val).replace('ETB ','')}</div>
          <div style="width:100%;background:linear-gradient(to top,var(--teal),var(--teal2));border-radius:4px 4px 0 0;height:${Math.max(4,(m.val/maxMonth)*80)}px;transition:height .5s;"></div>
          <div style="font-size:10px;color:var(--text3);">${m.name}</div>
        </div>
      `).join('')}
    </div>
  `;
}

// ══════════════════════════════════════════════════
// ACTIVITY LOG
// ══════════════════════════════════════════════════
function renderActivity() {
  const search = document.getElementById('activity-search')?.value.toLowerCase() || '';
  const typeFilter = document.getElementById('activity-type-filter')?.value || '';

  let activities = DB.Activity.all();
  if (search) activities = activities.filter(a =>
    (a.action||'').toLowerCase().includes(search) ||
    (a.user||'').toLowerCase().includes(search) ||
    (a.ref||'').toLowerCase().includes(search)
  );
  if (typeFilter) activities = activities.filter(a => a.type === typeFilter);

  const typeColors = {
    job: 'var(--teal)', payment: 'var(--green)', customer: 'var(--blue)',
    file: 'var(--purple)', stock: 'var(--amber)', waste: 'var(--red)',
    approval: '#f97316', quote: 'var(--blue)',
  };

  document.getElementById('activity-table').innerHTML = activities.map(a => `
    <tr>
      <td class="td-mono" style="font-size:11px;">${fmtDatetime(a.createdAt)}</td>
      <td style="font-weight:600;">${a.user}</td>
      <td><span class="badge" style="background:${typeColors[a.type]||'var(--teal)'}22;color:${typeColors[a.type]||'var(--teal)'};">${a.type}</span></td>
      <td style="font-size:13px;">${a.action}</td>
      <td class="td-mono" style="color:var(--teal);">${a.ref||'—'}</td>
    </tr>
  `).join('') || `<tr><td colspan="5"><div class="empty"><i class="fas fa-clock-rotate-left"></i><div class="empty-title">No activity yet</div></div></td></tr>`;
}

// ══════════════════════════════════════════════════
// SETTINGS
// ══════════════════════════════════════════════════
function renderSettings() {
  const settings = DB.Settings.get();

  // Company info
  document.getElementById('setting-company-name').value = settings.companyName || '';
  document.getElementById('setting-company-phone').value = settings.companyPhone || '';
  document.getElementById('setting-company-address').value = settings.companyAddress || '';

  // Service rates
  const services = DB.Services.all();
  const rateMap = { area: 'per m²', unit: 'per piece', fixed: 'fixed' };
  document.getElementById('settings-rates-grid').innerHTML = services.map(s => `
    <div class="settings-rate-card">
      <div class="settings-rate-info">
        <div class="settings-rate-name">${s.name}</div>
        <div class="settings-rate-type">${rateMap[s.pricingType]||s.pricingType}</div>
      </div>
      <input class="settings-rate-input" type="number" value="${s.rate}" min="0" step="0.01"
        onchange="updateServiceRate('${s.id}', this.value)" placeholder="0">
      <span style="font-size:11px;color:var(--text3);">ETB</span>
      <button class="btn btn-xs btn-danger" onclick="deleteServiceSetting('${s.id}')"><i class="fas fa-trash"></i></button>
    </div>
  `).join('') || '<div style="color:var(--text3);font-size:13px;">No services defined. Click "Add Service" to create one.</div>';

  // Bank accounts
  const accounts = settings.bankAccounts || [];
  document.getElementById('settings-bank-accounts').innerHTML = accounts.map((a, i) => `
    <div class="bank-account-row">
      <i class="fas fa-landmark" style="color:var(--teal);"></i>
      <input class="form-input" style="flex:1;" value="${a.name}" placeholder="Account name"
        onchange="updateBankAccount(${i},'name',this.value)">
      <input class="form-input" style="width:200px;" value="${a.number}" placeholder="Account number"
        onchange="updateBankAccount(${i},'number',this.value)">
      <button class="btn btn-xs btn-danger" onclick="removeBankAccount(${i})"><i class="fas fa-trash"></i></button>
    </div>
  `).join('') || '<div style="color:var(--text3);font-size:13px;margin-bottom:8px;">No bank accounts configured.</div>';

  // Users list
  const users = DB.Users.all();
  document.getElementById('settings-users-list').innerHTML = users.map(u => `
    <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--bg3);border:1px solid var(--border);border-radius:8px;margin-bottom:8px;">
      <div class="user-avatar" style="flex-shrink:0;">${initials(u.name)}</div>
      <div style="flex:1;">
        <div style="font-weight:600;font-size:13px;">${u.name}</div>
        <div style="font-size:11px;color:var(--text3);">@${u.username} · ${u.role}</div>
      </div>
      <span class="badge ${u.role==='admin'?'badge-teal':'badge-blue'}">${u.role}</span>
      ${u.id !== 'USR-admin' ? `<button class="btn btn-xs btn-danger" onclick="deleteUser('${u.id}')"><i class="fas fa-trash"></i></button>` : ''}
    </div>
  `).join('');
}

function updateServiceRate(svcId, val) {
  const svc = DB.Services.byId(svcId);
  if (svc) { svc.rate = parseFloat(val)||0; DB.Services.save(svc); }
}

function deleteServiceSetting(svcId) {
  confirm('Delete Service', 'Remove this service from the price list?', () => {
    DB.Services.delete(svcId);
    renderSettings();
    toast('Service removed');
  });
}

function updateBankAccount(idx, field, val) {
  const settings = DB.Settings.get();
  if (settings.bankAccounts && settings.bankAccounts[idx]) {
    settings.bankAccounts[idx][field] = val;
    DB.Settings.set(settings);
  }
}

function removeBankAccount(idx) {
  const settings = DB.Settings.get();
  settings.bankAccounts.splice(idx, 1);
  DB.Settings.set(settings);
  renderSettings();
}

function addBankAccount() {
  const settings = DB.Settings.get();
  if (!settings.bankAccounts) settings.bankAccounts = [];
  settings.bankAccounts.push({ id: 'ba-' + Date.now(), name: '', number: '' });
  DB.Settings.set(settings);
  renderSettings();
}

function deleteUser(id) {
  confirm('Delete User', 'Remove this user account? The employee record will remain.', () => {
    DB.Users.delete(id);
    toast('User account removed');
    renderSettings();
  });
}

function saveSettings() {
  const settings = DB.Settings.get();
  settings.companyName = document.getElementById('setting-company-name').value.trim();
  settings.companyPhone = document.getElementById('setting-company-phone').value.trim();
  settings.companyAddress = document.getElementById('setting-company-address').value.trim();
  DB.Settings.set(settings);
  toast('Settings saved!');
  document.getElementById('sidebar-name').textContent = settings.companyName.slice(0, 12) || 'Fayda Mgmt';
}

// ══════════════════════════════════════════════════
// SERVICE MODAL (in settings)
// ══════════════════════════════════════════════════
function updateServicePricingFields() {
  const type = document.getElementById('svc-pricing-type').value;
  const label = document.getElementById('svc-rate-label');
  if (type === 'area') label.textContent = 'Rate (ETB per m²) *';
  else if (type === 'unit') label.textContent = 'Rate (ETB per piece/unit) *';
  else label.textContent = 'Fixed Price (ETB) *';
}

function saveService() {
  const editId = document.getElementById('service-edit-id').value;
  const name = document.getElementById('svc-name').value.trim();
  const rate = parseFloat(document.getElementById('svc-rate').value);
  if (!name) { toast('Service name required', true); return; }

  const svc = {
    id: editId || null,
    name, rate: rate || 0,
    pricingType: document.getElementById('svc-pricing-type').value,
    category: document.getElementById('svc-category').value,
  };

  DB.Services.save(svc);
  closeModal('modal-new-service');
  toast('Service saved!');
  renderSettings();
}

// ══════════════════════════════════════════════════
// AUTOCOMPLETE — JOB FORM
// ══════════════════════════════════════════════════
function filterCustomerSuggestions() {
  const q = document.getElementById('job-customer-text').value.toLowerCase();
  const list = document.getElementById('customer-suggestions');
  if (!q) { list.style.display = 'none'; return; }
  const customers = DB.Customers.all().filter(c =>
    (c.name||'').toLowerCase().includes(q) || (c.phone||'').includes(q)
  ).slice(0, 8);

  if (!customers.length) { list.style.display = 'none'; return; }
  list.innerHTML = customers.map(c => `
    <div class="autocomplete-item" onclick="selectJobCustomer('${c.id}')">
      <div>
        <div>${c.name}</div>
        <div class="item-sub">${c.phone} · ${c.type||'walk-in'}</div>
      </div>
    </div>
  `).join('');
  list.style.display = 'block';
}

function selectJobCustomer(custId) {
  const c = DB.Customers.byId(custId);
  document.getElementById('job-customer-text').value = c.name;
  document.getElementById('job-customer-id').value = c.id;
  document.getElementById('job-customer-phone').value = c.phone || '';
  document.getElementById('customer-suggestions').style.display = 'none';
}

function filterServiceSuggestions() {
  const q = document.getElementById('job-service-text').value.toLowerCase();
  const list = document.getElementById('service-suggestions');
  const services = DB.Services.all().filter(s =>
    (s.name||'').toLowerCase().includes(q)
  ).slice(0, 8);

  if (!services.length) { list.style.display = 'none'; return; }
  list.innerHTML = services.map(s => `
    <div class="autocomplete-item" onclick="selectJobService('${s.id}')">
      <div>
        <div>${s.name}</div>
        <div class="item-sub">ETB ${s.rate} ${s.pricingType==='area'?'per m²':s.pricingType==='unit'?'per piece':'fixed'}</div>
      </div>
    </div>
  `).join('');
  list.style.display = 'block';
}

function toggleExtraFields(prefix) {
  const isJob = prefix === 'job';
  const ewFieldId = isJob ? 'field-extra-width' : `${prefix}-field-extra-width`;
  const ehFieldId = isJob ? 'field-extra-height' : `${prefix}-field-extra-height`;
  const ewInputId = `${prefix}-extra-width`;
  const ehInputId = `${prefix}-extra-height`;
  const btnId = `${prefix}-btn-toggle-extra`;

  const ewField = document.getElementById(ewFieldId);
  const ehField = document.getElementById(ehFieldId);
  const btn = document.getElementById(btnId);

  if (!ewField || !ehField || !btn) return;

  const isHidden = ewField.style.display === 'none';
  if (isHidden) {
    ewField.style.display = '';
    ehField.style.display = '';
    btn.innerHTML = `<i class="fas fa-minus"></i> <span data-i18n="btn_remove_margins">Remove Bleed/Margins</span>`;
  } else {
    ewField.style.display = 'none';
    ehField.style.display = 'none';
    btn.innerHTML = `<i class="fas fa-plus"></i> <span data-i18n="btn_add_margins">Add Bleed/Margins</span>`;
    
    const ewInput = document.getElementById(ewInputId);
    const ehInput = document.getElementById(ehInputId);
    if (ewInput) ewInput.value = '';
    if (ehInput) ehInput.value = '';
    
    if (prefix === 'calc') {
      runCalculator();
    } else if (prefix === 'job') {
      updateJobPrice();
    } else if (prefix === 'quote') {
      updateQuotePrice();
    }
  }
}

function initExtraFields(prefix) {
  const isJob = prefix === 'job';
  const ewFieldId = isJob ? 'field-extra-width' : `${prefix}-field-extra-width`;
  const ehFieldId = isJob ? 'field-extra-height' : `${prefix}-field-extra-height`;
  const ewInputId = `${prefix}-extra-width`;
  const ehInputId = `${prefix}-extra-height`;
  const btnId = `${prefix}-btn-toggle-extra`;

  const ewField = document.getElementById(ewFieldId);
  const ehField = document.getElementById(ehFieldId);
  const btn = document.getElementById(btnId);
  const ewInput = document.getElementById(ewInputId);
  const ehInput = document.getElementById(ehInputId);

  if (!ewField || !ehField || !btn) return;

  const hasVal = (ewInput && ewInput.value && parseFloat(ewInput.value) > 0) || 
                 (ehInput && ehInput.value && parseFloat(ehInput.value) > 0);

  if (hasVal) {
    ewField.style.display = '';
    ehField.style.display = '';
    btn.innerHTML = `<i class="fas fa-minus"></i> <span data-i18n="btn_remove_margins">Remove Bleed/Margins</span>`;
  } else {
    ewField.style.display = 'none';
    ehField.style.display = 'none';
    btn.innerHTML = `<i class="fas fa-plus"></i> <span data-i18n="btn_add_margins">Add Bleed/Margins</span>`;
  }
}

function selectJobService(svcId) {
  const s = DB.Services.byId(svcId);
  document.getElementById('job-service-text').value = s.name;
  document.getElementById('job-service-id').value = svcId;
  document.getElementById('service-suggestions').style.display = 'none';
  updateJobPriceFields(svcId);
}

function updateJobPriceFields(svcId) {
  if (!svcId) svcId = document.getElementById('job-service-id').value;
  const svc = DB.Services.byId(svcId);
  const fieldW = document.getElementById('field-width');
  const fieldH = document.getElementById('field-height');
  const fieldExtraW = document.getElementById('field-extra-width');
  const fieldExtraH = document.getElementById('field-extra-height');
  const fieldQ = document.getElementById('field-qty');
  const toggleGroup = document.getElementById('job-toggle-extra-group');

  if (svc && svc.pricingType === 'area') {
    fieldW.style.display = ''; 
    fieldH.style.display = '';
    fieldQ.style.display = ''; 
    // Pre-fill qty with 1 if blank so the multiplier is visible to staff
    const qtyInput = document.getElementById('job-qty');
    if (qtyInput && !qtyInput.value) qtyInput.value = '1';
    if (toggleGroup) toggleGroup.style.display = '';
    initExtraFields('job');
  } else if (svc && svc.pricingType === 'unit') {
    fieldW.style.display = 'none'; 
    fieldH.style.display = 'none';
    fieldExtraW.style.display = 'none'; 
    fieldExtraH.style.display = 'none';
    fieldQ.style.display = '';
    if (toggleGroup) toggleGroup.style.display = 'none';
  } else {
    fieldW.style.display = 'none'; 
    fieldH.style.display = 'none';
    fieldExtraW.style.display = 'none'; 
    fieldExtraH.style.display = 'none';
    fieldQ.style.display = 'none';
    if (toggleGroup) toggleGroup.style.display = 'none';
  }
}

function updateJobPrice() {
  const svcId = document.getElementById('job-service-id').value;
  if (!svcId) return;
  const svc = DB.Services.byId(svcId);
  if (!svc) return;

  let price = 0;
  let previewText = '';
  if (svc.pricingType === 'area') {
    const w = parseFloat(document.getElementById('job-width').value) || 0;
    const h = parseFloat(document.getElementById('job-height').value) || 0;
    const ew = parseFloat(document.getElementById('job-extra-width').value) || 0;
    const eh = parseFloat(document.getElementById('job-extra-height').value) || 0;
    const qty = parseInt(document.getElementById('job-qty').value) || 1;
    const totalW = w + ew;
    const totalH = h + eh;
    if (w && h) {
      price = totalW * totalH * svc.rate * qty;
      previewText = `(${w}m + ${ew}m) × (${h}m + ${eh}m) = ${totalW}m × ${totalH}m = ${totalW*totalH}m² × ETB ${svc.rate}/m² ${qty > 1 ? '× ' + qty + ' pcs ' : ''}= <strong style="color:var(--teal);font-size:16px;">${ETB(price)}</strong>`;
    }
  } else if (svc.pricingType === 'unit') {
    const qty = parseInt(document.getElementById('job-qty').value) || 0;
    if (qty) {
      price = qty * svc.rate;
      previewText = `${qty} × ETB ${svc.rate} = <strong style="color:var(--teal);font-size:16px;">${ETB(price)}</strong>`;
    }
  } else {
    price = svc.rate;
    previewText = `Fixed price: <strong style="color:var(--teal);font-size:16px;">${ETB(price)}</strong>`;
  }

  if (price > 0) {
    document.getElementById('job-price').value = price.toFixed(2);
    document.getElementById('price-preview').style.display = 'block';
    document.getElementById('price-preview-val').innerHTML = previewText;
  } else {
    document.getElementById('price-preview').style.display = 'none';
  }
}

// ── QUOTE autocomplete ──
function filterQuoteCustomerSuggestions() {
  const q = document.getElementById('quote-customer-text').value.toLowerCase();
  const list = document.getElementById('quote-customer-suggestions');
  const customers = DB.Customers.all().filter(c => (c.name||'').toLowerCase().includes(q) || (c.phone||'').includes(q)).slice(0, 6);
  if (!customers.length) { list.style.display = 'none'; return; }
  list.innerHTML = customers.map(c => `
    <div class="autocomplete-item" onclick="document.getElementById('quote-customer-text').value='${c.name.replace(/'/g,"\\'")}';document.getElementById('quote-customer-id').value='${c.id}';document.getElementById('quote-customer-suggestions').style.display='none'">
      <div><div>${c.name}</div><div class="item-sub">${c.phone}</div></div>
    </div>`).join('');
  list.style.display = 'block';
}

function filterQuoteServiceSuggestions() {
  const q = document.getElementById('quote-service-text').value.toLowerCase();
  const list = document.getElementById('quote-service-suggestions');
  const services = DB.Services.all().filter(s => (s.name||'').toLowerCase().includes(q)).slice(0, 6);
  if (!services.length) { list.style.display = 'none'; return; }
  list.innerHTML = services.map(s => `
    <div class="autocomplete-item" onclick="selectQuoteService('${s.id}')">
      <div><div>${s.name}</div><div class="item-sub">ETB ${s.rate} ${s.pricingType==='area'?'per m²':'per piece'}</div></div>
    </div>`).join('');
  list.style.display = 'block';
}

function selectQuoteService(svcId) {
  const s = DB.Services.byId(svcId);
  document.getElementById('quote-service-text').value = s.name;
  document.getElementById('quote-service-id').value = svcId;
  document.getElementById('quote-service-suggestions').style.display = 'none';
  // Show appropriate fields
  const fw = document.getElementById('quote-field-width');
  const fh = document.getElementById('quote-field-height');
  const few = document.getElementById('quote-field-extra-width');
  const feh = document.getElementById('quote-field-extra-height');
  const fq = document.getElementById('quote-field-qty');
  const toggleGroup = document.getElementById('quote-toggle-extra-group');
  if (s.pricingType === 'area') {
    fw.style.display=''; fh.style.display=''; fq.style.display='';
    // Pre-fill qty with 1 if blank so the multiplier is visible
    const qtyInput = document.getElementById('quote-qty');
    if (qtyInput && !qtyInput.value) qtyInput.value = '1';
    if (toggleGroup) toggleGroup.style.display = '';
    initExtraFields('quote');
  } else if (s.pricingType === 'unit') {
    fw.style.display='none'; fh.style.display='none'; few.style.display='none'; feh.style.display='none'; fq.style.display='';
    if (toggleGroup) toggleGroup.style.display = 'none';
  } else {
    fw.style.display='none'; fh.style.display='none'; few.style.display='none'; feh.style.display='none'; fq.style.display='none';
    if (toggleGroup) toggleGroup.style.display = 'none';
  }
  updateQuotePrice();
}

function updateQuotePrice() {
  const svcId = document.getElementById('quote-service-id').value;
  if (!svcId) return;
  const svc = DB.Services.byId(svcId);
  if (!svc) return;
  let price = 0, text = '';
  if (svc.pricingType === 'area') {
    const w = parseFloat(document.getElementById('quote-width').value)||0;
    const h = parseFloat(document.getElementById('quote-height').value)||0;
    const ew = parseFloat(document.getElementById('quote-extra-width').value)||0;
    const eh = parseFloat(document.getElementById('quote-extra-height').value)||0;
    const qty = parseInt(document.getElementById('quote-qty').value)||1;
    const totalW = w + ew;
    const totalH = h + eh;
    if (w&&h) {
      price = totalW*totalH*svc.rate*qty;
      text = `(${w}m + ${ew}m) × (${h}m + ${eh}m) = ${totalW}m × ${totalH}m = ${totalW*totalH}m² × ETB ${svc.rate} ${qty > 1 ? '× ' + qty + ' pcs ' : ''}= ${ETB(price)}`;
    }
  } else if (svc.pricingType === 'unit') {
    const qty = parseInt(document.getElementById('quote-qty').value)||0;
    if (qty) { price = qty*svc.rate; text = `${qty} × ETB ${svc.rate} = ${ETB(price)}`; }
  } else { price = svc.rate; text = `Fixed: ${ETB(price)}`; }
  if (price > 0) {
    document.getElementById('quote-price').value = price.toFixed(2);
    document.getElementById('quote-price-preview').style.display = 'block';
    document.getElementById('quote-price-preview').innerHTML = text;
  } else {
    document.getElementById('quote-price-preview').style.display = 'none';
  }
}

// ══════════════════════════════════════════════════
// STANDALONE CALCULATOR & ATTENDANCE LOGIC
// ══════════════════════════════════════════════════
let _attendanceInterval = null;

function renderCalculator() {
  const svcSelect = document.getElementById('calc-service-select');
  if (svcSelect) {
    svcSelect.innerHTML = `<option value="">— ${t('calc_service')} —</option>`;
    DB.Services.all().forEach(s => {
      svcSelect.innerHTML += `<option value="${s.id}">${s.name} (${s.unit})</option>`;
    });
  }

  // Clear inputs
  document.getElementById('calc-width').value = '';
  document.getElementById('calc-height').value = '';
  document.getElementById('calc-extra-width').value = '';
  document.getElementById('calc-extra-height').value = '';
  document.getElementById('calc-qty').value = '';
  document.getElementById('calc-discount').value = '0';
  document.getElementById('calc-markup').value = '0';
  document.getElementById('calc-rate-override').value = '';
  document.getElementById('calc-finish-grommets').checked = false;
  document.getElementById('calc-finish-lamination').checked = false;
  document.getElementById('calc-finish-mounting').checked = false;

  runCalculator();
}

function onCalcServiceChange() {
  const svcId = document.getElementById('calc-service-select').value;
  const svc = DB.Services.byId(svcId);

  const wField = document.getElementById('calc-field-width');
  const hField = document.getElementById('calc-field-height');
  const ewField = document.getElementById('calc-field-extra-width');
  const ehField = document.getElementById('calc-field-extra-height');
  const qField = document.getElementById('calc-field-qty');
  const toggleGroup = document.getElementById('calc-toggle-extra-group');

  const mode = document.querySelector('input[name="calc-price-mode"]:checked')?.value || 'auto';
  if (svc) {
    if (svc.pricingType === 'area') {
      wField.style.display = 'block';
      hField.style.display = 'block';
      qField.style.display = 'block';
      if (toggleGroup) toggleGroup.style.display = 'block';
      initExtraFields('calc');
    } else {
      wField.style.display = 'none';
      hField.style.display = 'none';
      ewField.style.display = 'none';
      ehField.style.display = 'none';
      qField.style.display = 'block';
      if (toggleGroup) toggleGroup.style.display = 'none';
    }
  } else {
    wField.style.display = 'none';
    hField.style.display = 'none';
    ewField.style.display = 'none';
    ehField.style.display = 'none';
    qField.style.display = mode === 'manual' ? 'block' : 'none';
    if (toggleGroup) toggleGroup.style.display = 'none';
  }

  runCalculator();
}

function runCalculator() {
  const svcId = document.getElementById('calc-service-select').value;
  const svc = DB.Services.byId(svcId);
  const w = parseFloat(document.getElementById('calc-width').value) || 0;
  const h = parseFloat(document.getElementById('calc-height').value) || 0;
  const ew = parseFloat(document.getElementById('calc-extra-width').value) || 0;
  const eh = parseFloat(document.getElementById('calc-extra-height').value) || 0;
  const qty = parseFloat(document.getElementById('calc-qty').value) || 0;
  const discount = parseFloat(document.getElementById('calc-discount').value) || 0;
  const markup = parseFloat(document.getElementById('calc-markup').value) || 0;

  const mode = document.querySelector('input[name="calc-price-mode"]:checked')?.value || 'auto';
  const overrideRate = parseFloat(document.getElementById('calc-rate-override').value) || 0;

  const overrideField = document.getElementById('calc-field-rate-override');
  if (overrideField) {
    overrideField.style.display = (mode === 'manual') ? 'block' : 'none';
  }

  let baseRate = 0;
  let unitCount = 0;
  let isArea = false;

  const totalW = w + ew;
  const totalH = h + eh;
  const cQty = qty > 0 ? qty : 1;

  if (svc) {
    baseRate = (mode === 'manual') ? overrideRate : svc.rate;
    isArea = (svc.pricingType === 'area');
    unitCount = isArea ? (totalW * totalH * cQty) : qty;
  } else if (mode === 'manual') {
    baseRate = overrideRate;
    isArea = false;
    unitCount = qty > 0 ? qty : 1;
  }

  let rawPrice = baseRate * unitCount;
  let addonsCost = 0;
  let addonsPrice = 0;

  const grommetsChecked = document.getElementById('calc-finish-grommets').checked;
  const laminationChecked = document.getElementById('calc-finish-lamination').checked;
  const mountingChecked = document.getElementById('calc-finish-mounting').checked;

  if (grommetsChecked && isArea && totalW > 0 && totalH > 0) {
    const perimeter = 2 * (totalW + totalH);
    const count = Math.ceil(perimeter / 0.5) || 4;
    addonsCost += count * 5 * cQty;
    addonsPrice += count * 15 * cQty;
  }
  if (laminationChecked && isArea && totalW > 0 && totalH > 0) {
    addonsCost += (totalW * totalH) * 40 * cQty;
    addonsPrice += (totalW * totalH) * 120 * cQty;
  }
  if (mountingChecked && isArea && totalW > 0 && totalH > 0) {
    addonsCost += (totalW * totalH) * 80 * cQty;
    addonsPrice += (totalW * totalH) * 250 * cQty;
  }

  let materialCost = 0;
  if (svc && unitCount > 0) {
    if (svc.category === 'banner') {
      materialCost = unitCount * 35 + unitCount * 15;
    } else if (svc.category === 'sticker') {
      materialCost = unitCount * 55 + unitCount * 20;
    } else if (svc.category === 'card') {
      materialCost = unitCount * 0.8;
    } else if (svc.category === 'print') {
      materialCost = unitCount * 1.5;
    } else {
      materialCost = unitCount * (baseRate * 0.3);
    }
  }

  const totalCost = materialCost + addonsCost;
  let customerPrice = rawPrice + addonsPrice;

  if (markup > 0) {
    customerPrice += (customerPrice * markup / 100);
  }
  if (discount > 0) {
    customerPrice -= (customerPrice * discount / 100);
  }

  customerPrice = Math.max(0, customerPrice);

  document.getElementById('calc-customer-price').textContent = ETB(customerPrice);
  document.getElementById('calc-base-cost').textContent = ETB(materialCost);
  document.getElementById('calc-addons-cost').textContent = ETB(addonsCost);
  document.getElementById('calc-total-cost').textContent = ETB(totalCost);

  const profit = Math.max(0, customerPrice - totalCost);
  document.getElementById('calc-gross-profit').textContent = ETB(profit);

  const marginPct = customerPrice > 0 ? Math.round((profit / customerPrice) * 100) : 0;
  document.getElementById('calc-margin-percent').textContent = marginPct + '%';
  
  const bar = document.getElementById('calc-margin-bar');
  if (bar) {
    bar.style.width = marginPct + '%';
    if (marginPct < 25) {
      bar.style.backgroundColor = 'var(--red)';
    } else if (marginPct < 45) {
      bar.style.backgroundColor = 'var(--amber)';
    } else {
      bar.style.backgroundColor = 'var(--teal)';
    }
  }
}

function convertCalcToJob() {
  const svcId = document.getElementById('calc-service-select').value;
  const svc = DB.Services.byId(svcId);

  openNewJobModal();

  if (svc) {
    document.getElementById('job-service-id').value = svc.id;
    document.getElementById('job-service-text').value = svc.name;
  } else {
    document.getElementById('job-service-id').value = '';
    document.getElementById('job-service-text').value = 'Custom Manual Pricing';
  }
  
  const w = parseFloat(document.getElementById('calc-width').value) || '';
  const h = parseFloat(document.getElementById('calc-height').value) || '';
  const ew = parseFloat(document.getElementById('calc-extra-width').value) || '';
  const eh = parseFloat(document.getElementById('calc-extra-height').value) || '';
  const qty = parseInt(document.getElementById('calc-qty').value) || '';
  
  document.getElementById('job-width').value = w;
  document.getElementById('job-height').value = h;
  document.getElementById('job-extra-width').value = ew;
  document.getElementById('job-extra-height').value = eh;
  document.getElementById('job-qty').value = qty;
  
  const custPrice = parseFloat(document.getElementById('calc-customer-price').textContent.replace(/[^\d.]/g, '')) || 0;
  document.getElementById('job-price').value = custPrice.toFixed(2);
  
  const totalCost = parseFloat(document.getElementById('calc-total-cost').textContent.replace(/[^\d.]/g, '')) || 0;
  document.getElementById('job-cost-estimate').value = totalCost.toFixed(2);

  let notes = '';
  if (document.getElementById('calc-finish-grommets').checked) notes += 'Grommets, ';
  if (document.getElementById('calc-finish-lamination').checked) notes += 'Lamination, ';
  if (document.getElementById('calc-finish-mounting').checked) notes += 'Foam Board Mounting, ';
  if (notes) {
    document.getElementById('job-notes').value = 'Finishing: ' + notes.slice(0, -2);
  }

  // Hide/Show correct fields based on inputs — show if area service OR if values exist (manual pricing)
  const isArea = svc && svc.pricingType === 'area';
  if (isArea || (w && h)) {
    document.getElementById('field-width').style.display = 'block';
    document.getElementById('field-height').style.display = 'block';
    if (document.getElementById('job-toggle-extra-group')) {
      document.getElementById('job-toggle-extra-group').style.display = 'block';
    }
    initExtraFields('job');
  }
  if (qty || isArea) {
    document.getElementById('field-qty').style.display = 'block';
  }
}

function convertCalcToQuote() {
  const svcId = document.getElementById('calc-service-select').value;
  const svc = DB.Services.byId(svcId);

  openNewQuoteModal();

  if (svc) {
    document.getElementById('quote-service-id').value = svc.id;
    document.getElementById('quote-service-text').value = svc.name;
  } else {
    document.getElementById('quote-service-id').value = '';
    document.getElementById('quote-service-text').value = 'Custom Manual Pricing';
  }
  
  const w = parseFloat(document.getElementById('calc-width').value) || '';
  const h = parseFloat(document.getElementById('calc-height').value) || '';
  const ew = parseFloat(document.getElementById('calc-extra-width').value) || '';
  const eh = parseFloat(document.getElementById('calc-extra-height').value) || '';
  const qty = parseInt(document.getElementById('calc-qty').value) || '';
  
  document.getElementById('quote-width').value = w;
  document.getElementById('quote-height').value = h;
  document.getElementById('quote-extra-width').value = ew;
  document.getElementById('quote-extra-height').value = eh;
  document.getElementById('quote-qty').value = qty;
  
  const custPrice = parseFloat(document.getElementById('calc-customer-price').textContent.replace(/[^\d.]/g, '')) || 0;
  document.getElementById('quote-price').value = custPrice.toFixed(2);

  let notes = '';
  if (document.getElementById('calc-finish-grommets').checked) notes += 'Grommets, ';
  if (document.getElementById('calc-finish-lamination').checked) notes += 'Lamination, ';
  if (document.getElementById('calc-finish-mounting').checked) notes += 'Foam Board Mounting, ';
  if (notes) {
    document.getElementById('quote-notes').value = 'Finishing: ' + notes.slice(0, -2);
  }

  // Show proper quote fields — show if area service OR if values exist (manual pricing)
  const isArea = svc && svc.pricingType === 'area';
  if (isArea || (w && h)) {
    document.getElementById('quote-field-width').style.display = 'block';
    document.getElementById('quote-field-height').style.display = 'block';
    if (document.getElementById('quote-toggle-extra-group')) {
      document.getElementById('quote-toggle-extra-group').style.display = 'block';
    }
    initExtraFields('quote');
  }
  if (qty || isArea) {
    document.getElementById('quote-field-qty').style.display = 'block';
  }
}

function renderAttendance() {
  const now = new Date();
  const dateToday = document.getElementById('attend-date-today');
  if (dateToday) {
    dateToday.textContent = now.toLocaleDateString('en-ET', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }
  
  if (_attendanceInterval) clearInterval(_attendanceInterval);
  _attendanceInterval = setInterval(() => {
    const t = new Date();
    const clockEl = document.getElementById('attend-clock');
    if (clockEl) {
      clockEl.textContent = t.toLocaleTimeString('en-ET', { hour12: false });
    }
  }, 1000);

  updateAttendanceUI();
  renderMyAttendanceTable();
  if (window.FM_SESSION.role === 'admin') {
    renderAdminAttendanceLogs();
  }
}

function updateAttendanceUI() {
  const session = window.FM_SESSION;
  if (!session) return;

  const today = new Date().toISOString().slice(0, 10);
  const logs = DB.Attendance.all();
  const todayEntry = logs.find(a => a.employeeId === session.employeeId && a.date === today);

  const displayEl = document.getElementById('attend-status-display');
  const inBtn = document.getElementById('btn-clock-in');
  const outBtn = document.getElementById('btn-clock-out');

  if (!displayEl) return;

  if (todayEntry) {
    if (todayEntry.checkOut) {
      displayEl.className = 'attend-status-box present';
      displayEl.innerHTML = `<i class="fas fa-check-double"></i> <span>Completed Shift (${todayEntry.hoursWorked} hrs)</span>`;
      if (inBtn) inBtn.disabled = true;
      if (outBtn) outBtn.disabled = true;
    } else {
      const isLate = todayEntry.status === 'late';
      displayEl.className = isLate ? 'attend-status-box late' : 'attend-status-box present';
      displayEl.innerHTML = isLate ? 
        `<i class="fas fa-clock"></i> <span>Checked In Late at ${new Date(todayEntry.checkIn).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>` :
        `<i class="fas fa-circle-check"></i> <span>Checked In On Time at ${new Date(todayEntry.checkIn).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>`;
      if (inBtn) inBtn.disabled = true;
      if (outBtn) outBtn.disabled = false;
    }
  } else {
    displayEl.className = 'attend-status-box';
    displayEl.innerHTML = `<i class="fas fa-circle-question"></i> <span data-i18n="attend_not_logged">Not Checked In Today</span>`;
    if (inBtn) inBtn.disabled = false;
    if (outBtn) outBtn.disabled = true;
  }
  translatePage();
}

function punchIn() {
  const session = window.FM_SESSION;
  if (!session || !session.employeeId) {
    toast('Only assigned employees can clock in. Administrators have no punch records.', true);
    return;
  }
  
  DB.Attendance.checkIn(session.employeeId, session.name);
  toast('Clocked in successfully!');
  updateAttendanceUI();
  renderMyAttendanceTable();
  DB.Activity.log('attendance', `Checked in for today's shift`, session.employeeId);
}

function punchOut() {
  const session = window.FM_SESSION;
  if (!session || !session.employeeId) return;

  DB.Attendance.checkOut(session.employeeId);
  toast('Clocked out successfully!');
  updateAttendanceUI();
  renderMyAttendanceTable();
  DB.Activity.log('attendance', `Checked out. Shift complete.`, session.employeeId);
}

function renderMyAttendanceTable() {
  const session = window.FM_SESSION;
  const tbody = document.getElementById('attendance-my-table');
  if (!tbody || !session || !session.employeeId) return;

  const myLogs = DB.Attendance.byEmployee(session.employeeId).sort((a,b) => new Date(b.date) - new Date(a.date));
  
  if (myLogs.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center" style="padding:16px;color:var(--text3)">No logs recorded this month.</td></tr>`;
    return;
  }

  tbody.innerHTML = myLogs.map(l => {
    const statusLabel = l.status === 'present' ? '<span class="badge badge-teal">Present</span>' : '<span class="badge badge-amber">Late</span>';
    return `
      <tr>
        <td>${fmtDate(l.date)}</td>
        <td>${l.checkIn ? new Date(l.checkIn).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', hour12: false}) : '—'}</td>
        <td>${l.checkOut ? new Date(l.checkOut).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', hour12: false}) : '—'}</td>
        <td>${l.hoursWorked ? l.hoursWorked + ' hrs' : '—'}</td>
        <td>${statusLabel}</td>
      </tr>
    `;
  }).join('');
}

function renderAdminAttendanceLogs() {
  const statsEl = document.getElementById('attendance-admin-stats');
  const tbody = document.getElementById('attendance-admin-table');
  if (!statsEl || !tbody) return;

  const today = new Date().toISOString().slice(0, 10);
  const logs = DB.Attendance.all();
  const employees = DB.Employees.all();

  const todayLogs = logs.filter(a => a.date === today);
  const totalEmployees = employees.length;
  const presentToday = todayLogs.filter(a => a.status === 'present').length;
  const lateToday = todayLogs.filter(a => a.status === 'late').length;
  const checkedInCount = todayLogs.length;
  const absentCount = Math.max(0, totalEmployees - checkedInCount);

  statsEl.innerHTML = `
    <div class="stat-card" style="padding: 12px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--bg2);">
      <div style="font-size: 11px; color: var(--text3); text-transform: uppercase;">Checked In Staff</div>
      <div style="font-size: 22px; font-weight: 800; margin-top: 4px; color: var(--teal);">${checkedInCount} <span style="font-size:12px;font-weight:400;color:var(--text2)">/ ${totalEmployees}</span></div>
    </div>
    <div class="stat-card" style="padding: 12px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--bg2);">
      <div style="font-size: 11px; color: var(--text3); text-transform: uppercase;">On-Time Today</div>
      <div style="font-size: 22px; font-weight: 800; margin-top: 4px; color: var(--green);">${presentToday}</div>
    </div>
    <div class="stat-card" style="padding: 12px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--bg2);">
      <div style="font-size: 11px; color: var(--text3); text-transform: uppercase;">Late Check-ins</div>
      <div style="font-size: 22px; font-weight: 800; margin-top: 4px; color: var(--amber);">${lateToday}</div>
    </div>
    <div class="stat-card" style="padding: 12px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--bg2);">
      <div style="font-size: 11px; color: var(--text3); text-transform: uppercase;">Absent Staff</div>
      <div style="font-size: 22px; font-weight: 800; margin-top: 4px; color: ${absentCount > 0 ? 'var(--red)' : 'var(--text2)'};">${absentCount}</div>
    </div>
  `;

  const allSortedLogs = [...logs].sort((a,b) => new Date(b.checkIn) - new Date(a.checkIn));
  if (allSortedLogs.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center" style="padding:16px;color:var(--text3)">No staff logs registered.</td></tr>`;
    return;
  }

  tbody.innerHTML = allSortedLogs.map(l => {
    const statusLabel = l.status === 'present' ? '<span class="badge badge-teal">On Time</span>' : '<span class="badge badge-amber">Late</span>';
    return `
      <tr>
        <td style="font-weight:700;">${l.employeeName}</td>
        <td>${fmtDate(l.date)}</td>
        <td>${l.checkIn ? new Date(l.checkIn).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', hour12: false}) : '—'}</td>
        <td>${l.checkOut ? new Date(l.checkOut).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', hour12: false}) : '—'}</td>
        <td>${l.hoursWorked ? l.hoursWorked + ' hrs' : '—'}</td>
        <td>${statusLabel}</td>
        <td style="font-size:12px;color:var(--text2);">${l.notes || '—'}</td>
      </tr>
    `;
  }).join('');
}

// ══════════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════════
function init() {
  // Apply language setting
  translatePage();

  // Apply saved theme
  const theme = localStorage.getItem('fm_theme');
  if (theme === 'light') {
    document.body.classList.add('light');
    document.getElementById('theme-icon').className = 'fas fa-sun';
  }

  // Seed DB
  DB.seed();

  // Pre-fill login fields
  document.getElementById('login-user').value = 'admin';
  document.getElementById('login-pass').value = '1234';

  // Try auto-login from session
  const savedSession = localStorage.getItem('fm_session');
  if (savedSession) {
    try {
      const session = JSON.parse(savedSession);
      const user = DB.Users.byUsername(session.username);
      if (user) {
        window.FM_SESSION = { ...user };
        startApp();
        return;
      }
    } catch {}
  }

  // Set today's date in payment modal
  document.getElementById('payment-date').value = new Date().toISOString().slice(0, 10);
}

// ── CHAT & MESSAGING ──
let _activeChatTarget = 'all';
let _activeChatName = 'Print Shop General';

function renderChat() {
  renderChatUsersList();
  renderChatMessages();
}

function renderChatUsersList() {
  const container = document.getElementById('chat-users-list');
  if (!container) return;
  
  const employees = DB.Employees.all();
  const currentUser = window.FM_SESSION;
  const attendanceToday = DB.Attendance.byDate(new Date().toISOString().slice(0, 10));

  container.innerHTML = employees
    .filter(e => {
      // Find matching user
      const user = DB.Users.all().find(u => u.employeeId === e.id || u.username === e.username);
      return user && user.id !== currentUser.id;
    })
    .map(e => {
      const user = DB.Users.all().find(u => u.employeeId === e.id || u.username === e.username);
      const isOnline = attendanceToday.some(a => a.employeeId === e.id && !a.checkOut);
      const activeClass = _activeChatTarget === user.id ? 'active' : '';
      
      return `
        <div class="chat-user-item ${activeClass}" onclick="selectChatTarget('${user.id}', '${e.name}', false)">
          <div class="chat-user-status-dot ${isOnline ? 'online' : ''}"></div>
          <div style="flex:1;">
            <div style="font-weight:600;font-size:13px;">${e.name}</div>
            <div style="font-size:10px;color:var(--text3);">${e.role}</div>
          </div>
        </div>
      `;
    }).join('');
}

function selectChatTarget(targetId, targetName, isChannel) {
  _activeChatTarget = targetId;
  _activeChatName = targetName;
  
  // Update sidebar active class
  document.querySelectorAll('.chat-channel-item, .chat-user-item').forEach(el => {
    el.classList.remove('active');
  });
  
  if (targetId === 'all') {
    document.getElementById('chat-channel-general').classList.add('active');
    document.getElementById('chat-active-avatar').innerHTML = '<i class="fas fa-hashtag"></i>';
    document.getElementById('chat-active-name').textContent = 'Print Shop General';
    document.getElementById('chat-active-status').textContent = 'Group chat for all employees';
  } else {
    // Selected user
    const userItem = Array.from(document.querySelectorAll('.chat-user-item')).find(el => el.textContent.includes(targetName));
    if (userItem) userItem.classList.add('active');
    
    document.getElementById('chat-active-avatar').textContent = initials(targetName);
    document.getElementById('chat-active-name').textContent = targetName;
    document.getElementById('chat-active-status').textContent = 'Private Message';
  }
  
  renderChatMessages();
}

function renderChatMessages() {
  const container = document.getElementById('chat-messages-container');
  if (!container) return;
  
  const currentUser = window.FM_SESSION;
  const messages = DB.Messages.all();
  
  let chatMsgs = [];
  if (_activeChatTarget === 'all') {
    chatMsgs = messages.filter(m => m.to === 'all');
  } else {
    chatMsgs = messages.filter(m => 
      (m.from === currentUser.id && m.to === _activeChatTarget) ||
      (m.from === _activeChatTarget && m.to === currentUser.id)
    );
  }
  
  if (chatMsgs.length === 0) {
    container.innerHTML = `<div style="text-align:center;padding:40px;color:var(--text3);font-size:13px;">No messages yet. Say hello!</div>`;
    return;
  }
  
  container.innerHTML = chatMsgs.map(m => {
    const isSent = m.from === currentUser.id;
    const timeStr = new Date(m.createdAt).toLocaleTimeString('en-ET', { hour: '2-digit', minute: '2-digit' });
    return `
      <div class="chat-msg-row ${isSent ? 'sent' : 'received'}">
        <div class="chat-msg-info">
          ${isSent ? 'Me' : m.fromName} · ${timeStr}
        </div>
        <div class="chat-msg-bubble">
          ${m.text}
        </div>
      </div>
    `;
  }).join('');
  
  // Auto scroll to bottom
  container.scrollTop = container.scrollHeight;
}

function sendChatMessage() {
  const input = document.getElementById('chat-input');
  if (!input) return;
  
  const text = input.value.trim();
  if (!text) return;
  
  const currentUser = window.FM_SESSION;
  DB.Messages.send(currentUser.id, currentUser.name, _activeChatTarget, _activeChatName, text);
  input.value = '';
  
  renderChatMessages();
}

// ── FILE UPLOAD HANDLING ──
function handleFileSelect(input) {
  const file = input.files[0];
  if (!file) return;
  
  const statusEl = document.getElementById('file-upload-status');
  statusEl.textContent = `Uploading ${file.name}...`;
  
  const reader = new FileReader();
  reader.onload = function(e) {
    const base64Content = e.target.result.split(',')[1];
    
    // Post to Express backend local upload route
    fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: file.name,
        base64Content: base64Content
      })
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        document.getElementById('file-path').value = data.path;
        document.getElementById('file-name').value = file.name.split('.')[0] + ' Uploaded';
        statusEl.textContent = `Uploaded successfully! Saved to server.`;
        toast('File uploaded to server!');
      } else {
        statusEl.textContent = `Upload failed: ${data.error}`;
        toast('Upload failed!', true);
      }
    })
    .catch(err => {
      console.error(err);
      statusEl.textContent = `Upload failed: network error`;
      toast('Upload failed!', true);
    });
  };
  reader.readAsDataURL(file);
}

// ── PRINTING ROOM QUEUE ──
function switchProdTab(tabName) {
  const kanbanView = document.getElementById('prod-view-kanban');
  const printView = document.getElementById('prod-view-printroom');
  const kanbanTab = document.getElementById('prod-tab-kanban');
  const printTab = document.getElementById('prod-tab-printroom');
  
  if (tabName === 'kanban') {
    kanbanView.style.display = 'block';
    printView.style.display = 'none';
    kanbanTab.className = 'btn btn-sm btn-primary';
    printTab.className = 'btn btn-sm btn-ghost';
    renderKanban();
  } else {
    kanbanView.style.display = 'none';
    printView.style.display = 'block';
    kanbanTab.className = 'btn btn-sm btn-ghost';
    printTab.className = 'btn btn-sm btn-primary';
    renderPrintroomQueue();
  }
}

function renderPrintroomQueue() {
  const container = document.getElementById('printroom-table-body');
  if (!container) return;
  
  const files = DB.Files.all().filter(f => f.inPrintQueue);
  if (files.length === 0) {
    container.innerHTML = `<tr><td colspan="7"><div class="empty" style="padding:20px;"><i class="fas fa-print"></i><div class="empty-title">No files in print queue</div></div></td></tr>`;
    return;
  }
  
  container.innerHTML = files.map(f => {
    return `
      <tr>
        <td class="td-mono">${f.jobId}</td>
        <td>${f.customerName}</td>
        <td style="font-weight:600;">${f.name} <span style="font-size:11px;color:var(--text3); font-weight:normal;">(${f.version||'v1'})</span></td>
        <td><span class="file-card-tag ${['pdf', 'ai', 'psd'].includes(f.path.split('.').pop().toLowerCase()) ? f.path.split('.').pop().toLowerCase() : 'other'}">${f.path.split('.').pop().toUpperCase()}</span></td>
        <td>${f.addedBy}</td>
        <td>${fmtDatetime(f.createdAt)}</td>
        <td>
          <div class="td-actions">
            <a href="${f.path}" target="_blank" class="btn btn-xs btn-ghost" title="Download / Open"><i class="fas fa-download"></i> Open</a>
            <button class="btn btn-xs btn-primary" onclick="markFileAsPrinted('${f.id}', '${f.jobId}')"><i class="fas fa-check"></i> Printed</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function markFileAsPrinted(fileId, jobId) {
  confirm('Mark Printed', 'Confirm this file has been printed? This will remove it from the print queue and advance the job.', () => {
    // 1. Remove from print queue in database
    const file = DB.Files.byId(fileId);
    if (file) {
      file.inPrintQueue = false;
      DB.Files.save(file);
    }
    
    // 2. Advance job status to 'completed' or 'printing'
    const job = DB.Jobs.byId(jobId);
    if (job) {
      if (['new', 'design', 'approval'].includes(job.status)) {
        job.status = 'printing';
      } else if (job.status === 'printing' || job.status === 'approved') {
        job.status = 'completed';
      }
      DB.Jobs.save(job);
      DB.Activity.log('job', `File "${file.name}" printed. Job ${jobId} status advanced to ${job.status}.`, jobId);
      toast('File printed and job status updated!');
    }
    
    renderPrintroomQueue();
  });
}

// ── REMINDERS ENGINE ──
function renderReminders() {
  if (!window.FM_SESSION) return;
  const isEmp = window.FM_SESSION.role === 'employee';
  const currentEmpId = window.FM_SESSION.employeeId;
  const isAdmin = window.FM_SESSION.role === 'admin';
  const jobs = DB.Jobs.all();
  
  let activeJobs = jobs.filter(j => j.status !== 'delivered');
  if (isEmp) {
    activeJobs = activeJobs.filter(j => j.employeeId === currentEmpId);
  }
  
  const reminders = [];
  const todayStr = new Date().toISOString().slice(0, 10);
  
  for (const j of activeJobs) {
    // 1. Deadline overdue or today
    if (j.deadline) {
      if (j.deadline < todayStr) {
        reminders.push({
          type: 'danger',
          title: `Job ${j.id} Overdue`,
          text: `Deadline was on ${fmtDate(j.deadline)}. Currently in "${STATUS_LABELS[j.status]||j.status}" stage.`,
          jobId: j.id
        });
      } else if (j.deadline === todayStr) {
        reminders.push({
          type: 'warning',
          title: `Job ${j.id} Due Today`,
          text: `Must be finished and delivered today!`,
          jobId: j.id
        });
      }
    }
    
    // 2. Stuck in new or design status
    if (j.status === 'new' || j.status === 'design') {
      const hrsLimit = 24;
      const diffMs = Date.now() - new Date(j.createdAt);
      const diffHrs = diffMs / 36e5;
      if (diffHrs > hrsLimit || j.priority === 'urgent') {
        reminders.push({
          type: j.priority === 'urgent' ? 'danger' : 'warning',
          title: `Job ${j.id} Pending Start`,
          text: `Assigned to ${j.employeeName || 'unassigned'} in "${STATUS_LABELS[j.status]||j.status}" stage. Please proceed!`,
          jobId: j.id
        });
      }
    }
  }
  
  const containerId = isAdmin ? 'dash-reminder-container' : 'emp-dash-reminder-container';
  const el = document.getElementById(containerId);
  if (!el) return;
  
  if (reminders.length === 0) {
    el.style.display = 'none';
    el.innerHTML = '';
    return;
  }
  
  el.style.display = 'block';
  el.innerHTML = reminders.map(r => `
    <div class="reminder-card ${r.type === 'danger' ? 'urgent' : ''}">
      <div class="reminder-card-content">
        <i class="fas ${r.type === 'danger' ? 'fa-triangle-exclamation' : 'fa-bell'} reminder-card-icon"></i>
        <div class="reminder-card-text">
          <span class="reminder-card-title">${r.title}</span> — ${r.text}
        </div>
      </div>
      <button class="btn btn-xs btn-ghost" onclick="viewJobDetail('${r.jobId}')">View Job</button>
    </div>
  `).join('');
  
  // HTML5/Electron Native Notifications
  if (!window._notifiedJobs) window._notifiedJobs = new Set();
  
  for (const r of reminders) {
    if (r.type === 'danger' && !window._notifiedJobs.has(r.jobId)) {
      window._notifiedJobs.add(r.jobId);
      if (typeof Notification !== 'undefined') {
        if (Notification.permission === 'granted') {
          new Notification(r.title, { body: r.text });
        } else if (Notification.permission !== 'denied') {
          Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
              new Notification(r.title, { body: r.text });
            }
          });
        }
      }
    }
  }
}

// ══════════════════════════════════════════════════
// LICENSE ACTIVATION
// ══════════════════════════════════════════════════

const API_BASE = (window.location.hostname === 'localhost' || window.location.hostname === '') ? 'http://localhost:3000' : window.location.origin;

/** Auto-formats license key input as user types: XXXX-XXXX-XXXX-XXXX */
function formatLicenseKey(input) {
  let val = input.value.replace(/[^A-Fa-f0-9]/g, '').toUpperCase();
  let formatted = '';
  for (let i = 0; i < val.length && i < 16; i++) {
    if (i > 0 && i % 4 === 0) formatted += '-';
    formatted += val[i];
  }
  input.value = formatted;
}

/** Show the license activation screen */
function showLicenseScreen(message) {
  const screen = document.getElementById('license-screen');
  screen.style.display = 'flex';
  // Hide login if shown
  const login = document.getElementById('login-screen');
  if (login) login.style.display = 'none';

  // Show the message if provided
  if (message) {
    const errEl = document.getElementById('lic-error');
    errEl.textContent = message;
    errEl.style.display = 'block';
  }

  // Load machine ID for display
  fetch(`${API_BASE}/api/license/machine-id`)
    .then(r => r.json())
    .then(data => {
      const midEl = document.getElementById('lic-machine-id');
      if (midEl && data.machineId) {
        midEl.textContent = 'Machine ID: ' + data.machineId.match(/.{1,4}/g).join('-').toUpperCase();
      }
    }).catch(() => {});
}

/** Submit activation form */
async function activateLicense() {
  const shopName = document.getElementById('lic-shop-name').value.trim();
  const key = document.getElementById('lic-key').value.trim();
  const errEl = document.getElementById('lic-error');
  const okEl = document.getElementById('lic-success');
  const btn = document.getElementById('lic-activate-btn');

  errEl.style.display = 'none';
  okEl.style.display = 'none';

  if (!shopName || !key) {
    errEl.textContent = 'Please enter both your Shop Name and Product Key.';
    errEl.style.display = 'block';
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin" style="margin-right:8px;"></i>Activating...';

  try {
    const res = await fetch(`${API_BASE}/api/license/activate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, shopName })
    });
    const data = await res.json();

    if (data.success) {
      okEl.innerHTML = '<i class="fas fa-check-circle" style="margin-right:6px;"></i>License activated successfully! Loading application...';
      okEl.style.display = 'block';
      btn.innerHTML = '<i class="fas fa-check" style="margin-right:8px;"></i>Activated!';
      setTimeout(async () => {
        document.getElementById('license-screen').style.display = 'none';
        if (DB.pullFromServer) await DB.pullFromServer();
        init();
      }, 1500);
    } else {
      errEl.textContent = data.message || 'Activation failed.';
      errEl.style.display = 'block';
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-key" style="margin-right:8px;"></i>Activate License';
    }
  } catch (e) {
    errEl.textContent = 'Could not connect to the server. Make sure the application is running.';
    errEl.style.display = 'block';
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-key" style="margin-right:8px;"></i>Activate License';
  }
}

// Start!
window.onload = async () => {
  // Step 1: Check license before doing anything else
  try {
    const res = await fetch(`${API_BASE}/api/license/check`);
    const licStatus = await res.json();
    if (!licStatus.licensed) {
      showLicenseScreen(null);
      return; // Stop here — do not init until licensed
    }
  } catch (e) {
    // Server not reachable yet — try to continue anyway (offline mode)
    console.warn('License check failed (offline?):', e.message);
  }

  // Step 2: Pull data and start the app
  if (DB.pullFromServer) {
    await DB.pullFromServer();
  }
  init();
};
