/* ═══════════════════════════════════════
   DB.JS — Data Layer (localStorage)
   Fayda Management / Print OS
═══════════════════════════════════════ */

'use strict';

const DB = (() => {
  const PREFIX = 'fm_';
  
  // Connect to the local server running on port 3000
  const SERVER_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || !window.location.hostname
    ? 'http://localhost:3000' 
    : `http://${window.location.hostname}:3000`;

  let isProcessingQueue = false;

  async function processOfflineQueue() {
    if (isProcessingQueue) return;
    const queue = get('offline_queue');
    if (!queue.length) return;

    isProcessingQueue = true;
    const itemsToProcess = [...queue];

    try {
      for (const op of itemsToProcess) {
        const res = await fetch(`${SERVER_URL}/api/sync-action`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(op)
        });
        if (!res.ok) throw new Error('Sync failed');
      }
      // If successful, remove processed items
      const currentQueue = get('offline_queue');
      const remainingQueue = currentQueue.slice(itemsToProcess.length);
      localStorage.setItem(PREFIX + 'offline_queue', JSON.stringify(remainingQueue));
    } catch (e) {
      console.log('Offline queue paused, will retry later.', e);
    } finally {
      isProcessingQueue = false;
    }
  }

  function queueAction(collection, action, itemOrId) {
    const queue = get('offline_queue');
    if (action === 'save') {
      queue.push({ collection, action, item: itemOrId });
    } else if (action === 'delete') {
      queue.push({ collection, action, id: itemOrId });
    }
    localStorage.setItem(PREFIX + 'offline_queue', JSON.stringify(queue));
    processOfflineQueue();
  }

  function syncToServer(key, data) {
    // Legacy generic full sync (deprecated for arrays, left for backward compat if needed)
    fetch(`${SERVER_URL}/api/sync`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, data })
    }).catch(e => console.error('Legacy Sync failed', e));
  }

  async function pullFromServer() {
    try {
      const session = window.FM_SESSION || {};
      const role = session.role || 'guest';
      const username = session.username || '';
      const res = await fetch(`${SERVER_URL}/api/state?role=${role}&username=${username}`);
      const state = await res.json();
      let hasData = false;
      for (const key in state) {
        localStorage.setItem(PREFIX + key, JSON.stringify(state[key]));
        hasData = true;
      }
      return hasData;
    } catch (e) {
      console.error('Failed to pull from server', e);
      return false;
    }
  }

  // Background sync loops
  setInterval(pullFromServer, 5000);
  setInterval(processOfflineQueue, 5000);

  // ── Core CRUD ──
  function get(key) {
    try { return JSON.parse(localStorage.getItem(PREFIX + key)) || []; }
    catch { return []; }
  }

  function set(key, data) {
    localStorage.setItem(PREFIX + key, JSON.stringify(data));
  }

  function getObj(key, def = {}) {
    try { return JSON.parse(localStorage.getItem(PREFIX + key)) || def; }
    catch { return def; }
  }

  function setObj(key, data) {
    localStorage.setItem(PREFIX + key, JSON.stringify(data));
    queueAction(key, 'save', data);
  }

  // ── ID Generator ──
  function nextId(prefix, items) {
    if (!items || items.length === 0) return `${prefix}-0001`;
    const nums = items.map(i => parseInt((i.id || '').split('-')[1] || 0));
    const max = Math.max(...nums, 0);
    return `${prefix}-${String(max + 1).padStart(4, '0')}`;
  }

  // ── COLLECTIONS ──
  const collections = {
    customers: 'customers',
    jobs: 'jobs',
    employees: 'employees',
    payments: 'payments',
    files: 'files',
    stock: 'stock',
    stockTransactions: 'stock_txns',
    waste: 'waste',
    quotes: 'quotes',
    services: 'services',
    activity: 'activity',
    settings: 'settings',
    users: 'users',
    attendance: 'attendance',
    messages: 'messages',
  };

  // ── Generic finders ──
  function findById(key, id) {
    return get(key).find(x => x.id === id) || null;
  }

  function saveItem(key, item) {
    const list = get(key);
    const idx = list.findIndex(x => x.id === item.id);
    if (idx >= 0) list[idx] = item;
    else list.push(item);
    set(key, list);
    queueAction(key, 'save', item);
    return item;
  }

  function deleteItem(key, id) {
    const list = get(key).filter(x => x.id !== id);
    set(key, list);
    queueAction(key, 'delete', id);
  }

  // ── CUSTOMERS ──
  const Customers = {
    all: () => get(collections.customers),
    byId: (id) => findById(collections.customers, id),
    save: (c) => {
      if (!c.id) c.id = nextId('CUST', get(collections.customers));
      c.updatedAt = new Date().toISOString();
      if (!c.createdAt) c.createdAt = c.updatedAt;
      return saveItem(collections.customers, c);
    },
    delete: (id) => deleteItem(collections.customers, id),
    search: (q) => {
      const qLower = q.toLowerCase();
      const qPhone = q.replace(/\s+/g, '').replace(/^\+?251/, '').replace(/^0/, '');
      return get(collections.customers).filter(c => {
        const cPhone = (c.phone || '').replace(/\s+/g, '').replace(/^\+?251/, '').replace(/^0/, '');
        return (c.name || '').toLowerCase().includes(qLower) ||
               (cPhone && qPhone && cPhone.includes(qPhone)) ||
               (c.email || '').toLowerCase().includes(qLower);
      });
    },
  };

  // ── JOBS ──
  const Jobs = {
    all: () => get(collections.jobs),
    byId: (id) => findById(collections.jobs, id),
    byCustomer: (custId) => get(collections.jobs).filter(j => j.customerId === custId),
    save: (j) => {
      if (!j.id) j.id = nextId('JOB', get(collections.jobs));
      j.updatedAt = new Date().toISOString();
      if (!j.createdAt) j.createdAt = j.updatedAt;
      return saveItem(collections.jobs, j);
    },
    delete: (id) => deleteItem(collections.jobs, id),
    active: () => get(collections.jobs).filter(j => !['delivered'].includes(j.status)),
    byEmployee: (empId) => get(collections.jobs).filter(j => j.employeeId === empId),
    search: (q) => {
      q = q.toLowerCase();
      return get(collections.jobs).filter(j =>
        (j.id || '').toLowerCase().includes(q) ||
        (j.customerName || '').toLowerCase().includes(q) ||
        (j.service || '').toLowerCase().includes(q) ||
        (j.notes || '').toLowerCase().includes(q)
      );
    },
  };

  // ── EMPLOYEES ──
  const Employees = {
    all: () => get(collections.employees),
    byId: (id) => findById(collections.employees, id),
    save: (e) => {
      if (!e.id) e.id = nextId('EMP', get(collections.employees));
      e.updatedAt = new Date().toISOString();
      if (!e.createdAt) e.createdAt = e.updatedAt;
      return saveItem(collections.employees, e);
    },
    delete: (id) => deleteItem(collections.employees, id),
  };

  // ── USERS (for login) ──
  const Users = {
    all: () => get(collections.users),
    byUsername: (u) => get(collections.users).find(x => x.username === u) || null,
    save: (u) => {
      if (!u.id) u.id = 'USR-' + Date.now();
      return saveItem(collections.users, u);
    },
    delete: (id) => deleteItem(collections.users, id),
  };

  // ── PAYMENTS ──
  const Payments = {
    all: () => get(collections.payments),
    byId: (id) => findById(collections.payments, id),
    byJob: (jobId) => get(collections.payments).filter(p => p.jobId === jobId),
    byCustomer: (custId) => get(collections.payments).filter(p => p.customerId === custId),
    save: (p) => {
      if (!p.id) p.id = nextId('PAY', get(collections.payments));
      p.createdAt = p.createdAt || new Date().toISOString();
      return saveItem(collections.payments, p);
    },
    delete: (id) => deleteItem(collections.payments, id),
    totalForJob: (jobId) => {
      const sum = get(collections.payments)
        .filter(p => p.jobId === jobId)
        .reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
      return Math.round(sum * 100) / 100;
    },
    totalForCustomer: (custId) => {
      const sum = get(collections.payments)
        .filter(p => p.customerId === custId)
        .reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);
      return Math.round(sum * 100) / 100;
    },
  };

  // ── FILES ──
  const Files = {
    all: () => get(collections.files),
    byJob: (jobId) => get(collections.files).filter(f => f.jobId === jobId),
    byId: (id) => findById(collections.files, id),
    save: (f) => {
      if (!f.id) f.id = nextId('FILE', get(collections.files));
      f.createdAt = f.createdAt || new Date().toISOString();
      return saveItem(collections.files, f);
    },
    delete: (id) => deleteItem(collections.files, id),
    search: (q) => {
      q = q.toLowerCase();
      return get(collections.files).filter(f =>
        (f.name || '').toLowerCase().includes(q) ||
        (f.path || '').toLowerCase().includes(q) ||
        (f.customerName || '').toLowerCase().includes(q) ||
        (f.jobId || '').toLowerCase().includes(q)
      );
    },
  };

  // ── STOCK ──
  const Stock = {
    all: () => get(collections.stock),
    byId: (id) => findById(collections.stock, id),
    save: (s) => {
      if (!s.id) s.id = nextId('MAT', get(collections.stock));
      s.updatedAt = new Date().toISOString();
      if (!s.createdAt) s.createdAt = s.updatedAt;
      return saveItem(collections.stock, s);
    },
    delete: (id) => deleteItem(collections.stock, id),
    lowItems: () => get(collections.stock).filter(s => parseFloat(s.qty) <= parseFloat(s.minQty || 0)),
  };

  const StockTransactions = {
    all: () => get(collections.stockTransactions),
    save: (t) => {
      if (!t.id) t.id = 'TXN-' + Date.now();
      t.createdAt = t.createdAt || new Date().toISOString();
      return saveItem(collections.stockTransactions, t);
    },
    recent: (n = 20) => {
      return get(collections.stockTransactions)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, n);
    },
  };

  // ── WASTE ──
  const Waste = {
    all: () => get(collections.waste),
    save: (w) => {
      if (!w.id) w.id = nextId('WASTE', get(collections.waste));
      w.createdAt = w.createdAt || new Date().toISOString();
      return saveItem(collections.waste, w);
    },
    delete: (id) => deleteItem(collections.waste, id),
  };

  // ── QUOTES ──
  const Quotes = {
    all: () => get(collections.quotes),
    byId: (id) => findById(collections.quotes, id),
    save: (q) => {
      if (!q.id) q.id = nextId('QUO', get(collections.quotes));
      q.updatedAt = new Date().toISOString();
      if (!q.createdAt) q.createdAt = q.updatedAt;
      return saveItem(collections.quotes, q);
    },
    delete: (id) => deleteItem(collections.quotes, id),
  };

  // ── SERVICES ──
  const Services = {
    all: () => get(collections.services),
    byId: (id) => findById(collections.services, id),
    save: (s) => {
      if (!s.id) s.id = nextId('SVC', get(collections.services));
      return saveItem(collections.services, s);
    },
    delete: (id) => deleteItem(collections.services, id),
  };

  // ── ATTENDANCE ──
  const Attendance = {
    all: () => get(collections.attendance),
    byId: (id) => findById(collections.attendance, id),
    byEmployee: (empId) => get(collections.attendance).filter(a => a.employeeId === empId),
    byDate: (dateStr) => get(collections.attendance).filter(a => a.date === dateStr),
    save: (a) => {
      if (!a.id) a.id = nextId('ATT', get(collections.attendance));
      return saveItem(collections.attendance, a);
    },
    delete: (id) => deleteItem(collections.attendance, id),
    checkIn: (empId, empName, notes = '') => {
      const today = new Date().toISOString().slice(0, 10);
      const list = get(collections.attendance);
      let existing = list.find(a => a.employeeId === empId && a.date === today);
      if (existing) return existing; // already checked in

      const checkInTime = new Date().toISOString();
      const timePart = new Date(checkInTime);
      const hours = timePart.getHours();
      const minutes = timePart.getMinutes();
      let status = 'present';
      // Arrived after 8:30 AM is late
      if (hours > 8 || (hours === 8 && minutes > 30)) {
        status = 'late';
      }

      const entry = {
        id: nextId('ATT', list),
        employeeId: empId,
        employeeName: empName,
        date: today,
        checkIn: checkInTime,
        checkOut: null,
        status,
        hoursWorked: 0,
        notes: notes || (status === 'late' ? 'Late Check-In' : 'On Time')
      };
      saveItem(collections.attendance, entry);
      return entry;
    },
    checkOut: (empId) => {
      const today = new Date().toISOString().slice(0, 10);
      const list = get(collections.attendance);
      let existing = list.find(a => a.employeeId === empId && a.date === today);
      if (!existing) return null;

      const checkOutTime = new Date().toISOString();
      existing.checkOut = checkOutTime;

      // Calculate working hours
      const diffMs = new Date(checkOutTime) - new Date(existing.checkIn);
      const diffHrs = Math.round((diffMs / 36e5) * 100) / 100;
      existing.hoursWorked = Math.max(0, diffHrs);
      saveItem(collections.attendance, existing);
      return existing;
    }
  };

  // ── MESSAGES (CHAT) ──
  const Messages = {
    all: () => get(collections.messages),
    save: (m) => {
      if (!m.id) m.id = nextId('MSG', get(collections.messages));
      m.createdAt = m.createdAt || new Date().toISOString();
      return saveItem(collections.messages, m);
    },
    byEmployee: (empId) => {
      const list = get(collections.messages);
      return list.filter(m => m.from === empId || m.to === empId || m.to === 'all');
    },
    send: (fromId, fromName, toId, toName, text) => {
      const entry = {
        from: fromId,
        fromName: fromName,
        to: toId,
        toName: toName,
        text: text,
        createdAt: new Date().toISOString()
      };
      return Messages.save(entry);
    }
  };

  // ── ACTIVITY LOG ──
  const Activity = {
    all: () => get(collections.activity),
    log: (type, action, ref, user) => {
      const entry = {
        id: 'ACT-' + Date.now() + Math.random().toString(36).slice(2, 6),
        type, action, ref,
        user: user || (window.FM_SESSION ? window.FM_SESSION.name : 'System'),
        createdAt: new Date().toISOString(),
      };
      const list = get(collections.activity);
      list.unshift(entry);
      // keep last 500
      set(collections.activity, list.slice(0, 500));
      return entry;
    },
    recent: (n = 50) => get(collections.activity).slice(0, n),
  };

  // ── SETTINGS ──
  const Settings = {
    get: () => getObj(collections.settings, {
      companyName: 'My Print House',
      companyPhone: '',
      companyAddress: 'Addis Ababa, Ethiopia',
      bankAccounts: [
        { id: 'ba1', name: 'CBE Main Account', number: '' },
        { id: 'ba2', name: 'Telebirr Business', number: '' },
      ],
    }),
    set: (data) => setObj(collections.settings, data),
  };

  // ── COMPUTED HELPERS ──
  function jobBalance(job) {
    // All payments (including the initial deposit recorded as a payment) are in the Payments table.
    // job.deposit is stored for reference only — do NOT add it again here.
    const paid = Payments.totalForJob(job.id);
    const price = parseFloat(job.price) || 0;
    return Math.max(0, Math.round((price - paid) * 100) / 100);
  }

  function customerDebt(custId) {
    const jobs = Jobs.byCustomer(custId);
    let total = 0;
    for (const j of jobs) {
      if (j.status !== 'delivered') continue; // only count delivered unpaid
      total += jobBalance(j);
    }
    // Also count non-delivered with remaining balance
    for (const j of jobs) {
      if (j.status === 'delivered') continue;
      const bal = jobBalance(j);
      if (bal > 0) total += bal;
    }
    return Math.round(total * 100) / 100;
  }

  function customerTotalBilled(custId) {
    return Jobs.byCustomer(custId).reduce((s, j) => s + (parseFloat(j.price) || 0), 0);
  }

  function customerTotalPaid(custId) {
    // Rely exclusively on the Payments table
    const paid = Payments.totalForCustomer(custId);
    return Math.round(paid * 100) / 100;
  }

  // ── SEED DATA ──
  function seed() {
    // Only seed if empty
    if (get(collections.customers).length > 0) return;

    // Seed users
    set(collections.users, [
      { id: 'USR-admin', username: 'admin', password: '1234', role: 'admin', name: 'Admin', employeeId: null },
      { id: 'USR-emp1', username: 'emp1', password: '1234', role: 'employee', name: 'Dawit Bekele', employeeId: 'EMP-0001' },
      { id: 'USR-emp2', username: 'emp2', password: '1234', role: 'employee', name: 'Sara Haile', employeeId: 'EMP-0002' },
    ]);

    // Seed services
    set(collections.services, [
      { id: 'SVC-0001', name: 'Banner (Large Format)', pricingType: 'area', rate: 200, category: 'banner', unit: 'm²' },
      { id: 'SVC-0002', name: 'Sticker (Vinyl)', pricingType: 'area', rate: 350, category: 'sticker', unit: 'm²' },
      { id: 'SVC-0003', name: 'Business Card', pricingType: 'unit', rate: 3, category: 'card', unit: 'piece' },
      { id: 'SVC-0004', name: 'Brochure (A5)', pricingType: 'unit', rate: 15, category: 'print', unit: 'piece' },
      { id: 'SVC-0005', name: 'Receipt Book', pricingType: 'unit', rate: 80, category: 'print', unit: 'book' },
      { id: 'SVC-0006', name: 'Flyer (A4)', pricingType: 'unit', rate: 8, category: 'print', unit: 'piece' },
      { id: 'SVC-0007', name: 'Canvas Print', pricingType: 'area', rate: 450, category: 'banner', unit: 'm²' },
      { id: 'SVC-0008', name: 'ID Card', pricingType: 'unit', rate: 25, category: 'card', unit: 'piece' },
    ]);

    // Seed employees
    set(collections.employees, [
      { id: 'EMP-0001', name: 'Dawit Bekele', role: 'designer', phone: '+251 91 234 5678', username: 'emp1', createdAt: '2025-01-10T09:00:00Z' },
      { id: 'EMP-0002', name: 'Sara Haile', role: 'printer', phone: '+251 92 345 6789', username: 'emp2', createdAt: '2025-01-15T09:00:00Z' },
      { id: 'EMP-0003', name: 'Yonas Tesfaye', role: 'receptionist', phone: '+251 93 456 7890', username: '', createdAt: '2025-02-01T09:00:00Z' },
    ]);

    // Seed customers
    set(collections.customers, [
      { id: 'CUST-0001', name: 'Bole Food Enterprise', phone: '+251 911 234 567', email: 'bole@food.et', address: 'Bole, Addis Ababa', type: 'corporate', createdAt: '2025-03-01T09:00:00Z' },
      { id: 'CUST-0002', name: 'Abebe Girma', phone: '+251 922 345 678', email: '', address: 'Piassa, Addis Ababa', type: 'walk-in', createdAt: '2025-03-10T09:00:00Z' },
      { id: 'CUST-0003', name: 'Addis Ababa City Council', phone: '+251 11 551 7111', email: 'info@addisababa.gov.et', address: 'Kirkos, Addis Ababa', type: 'government', createdAt: '2025-04-05T09:00:00Z' },
      { id: 'CUST-0004', name: 'Merkato Trading PLC', phone: '+251 911 567 890', email: 'merkato@trading.et', address: 'Merkato, Addis Ababa', type: 'corporate', createdAt: '2025-04-20T09:00:00Z' },
      { id: 'CUST-0005', name: 'Helen Tadesse', phone: '+251 933 678 901', email: '', address: 'CMC, Addis Ababa', type: 'walk-in', createdAt: '2025-05-01T09:00:00Z' },
    ]);

    // Seed jobs
    const now = new Date();
    const d = (daysAgo) => new Date(now - daysAgo * 864e5).toISOString();

    set(collections.jobs, [
      {
        id: 'JOB-0001', customerId: 'CUST-0001', customerName: 'Bole Food Enterprise',
        service: 'Banner (Large Format)', serviceId: 'SVC-0001',
        width: 4, height: 2, qty: null, price: 1600, deposit: 800,
        employeeId: 'EMP-0001', employeeName: 'Dawit Bekele',
        machine: 'banner_printer', status: 'delivered', priority: 'normal',
        notes: 'Full color banner. Grommets on all corners.',
        deadline: d(4).slice(0, 10), costEstimate: 400,
        subtasks: [
          { id: 1, text: 'Design approved', completed: true, completedBy: 'Dawit Bekele', completedAt: d(18) },
          { id: 2, text: 'Print output', completed: true, completedBy: 'Sara Haile', completedAt: d(15) },
          { id: 3, text: 'Finishing eyelets', completed: true, completedBy: 'Sara Haile', completedAt: d(14) }
        ],
        createdAt: d(20), updatedAt: d(5),
      },
      {
        id: 'JOB-0002', customerId: 'CUST-0002', customerName: 'Abebe Girma',
        service: 'Business Card', serviceId: 'SVC-0003',
        width: null, height: null, qty: 500, price: 1500, deposit: 750,
        employeeId: 'EMP-0001', employeeName: 'Dawit Bekele',
        machine: 'konica_minolta', status: 'printing', priority: 'normal',
        notes: 'Double sided. Glossy finish.',
        deadline: d(-1).slice(0, 10), costEstimate: 500,
        subtasks: [
          { id: 1, text: 'Design approval', completed: true, completedBy: 'Dawit Bekele', completedAt: d(4) },
          { id: 2, text: 'Print run', completed: false, completedBy: null, completedAt: null }
        ],
        createdAt: d(5), updatedAt: d(1),
      },
      {
        id: 'JOB-0003', customerId: 'CUST-0003', customerName: 'Addis Ababa City Council',
        service: 'Banner (Large Format)', serviceId: 'SVC-0001',
        width: 6, height: 3, qty: null, price: 3600, deposit: 1800,
        employeeId: 'EMP-0001', employeeName: 'Dawit Bekele',
        machine: 'banner_printer', status: 'approval', priority: 'urgent',
        notes: 'Government event banner. Must be ready by Friday.',
        deadline: d(-2).slice(0, 10), costEstimate: 900,
        subtasks: [
          { id: 1, text: 'Raw layout draft', completed: true, completedBy: 'Dawit Bekele', completedAt: d(2) },
          { id: 2, text: 'Client confirmation', completed: false, completedBy: null, completedAt: null }
        ],
        createdAt: d(3), updatedAt: d(1),
      },
      {
        id: 'JOB-0004', customerId: 'CUST-0004', customerName: 'Merkato Trading PLC',
        service: 'Sticker (Vinyl)', serviceId: 'SVC-0002',
        width: 1, height: 1, qty: null, price: 350, deposit: 0,
        employeeId: 'EMP-0002', employeeName: 'Sara Haile',
        machine: 'epson', status: 'design', priority: 'normal',
        notes: 'Product label stickers. Send proof first.',
        deadline: d(-3).slice(0, 10), costEstimate: 90,
        subtasks: [
          { id: 1, text: 'Trace paths vector', completed: false, completedBy: null, completedAt: null }
        ],
        createdAt: d(2), updatedAt: d(2),
      },
      {
        id: 'JOB-0005', customerId: 'CUST-0005', customerName: 'Helen Tadesse',
        service: 'Flyer (A4)', serviceId: 'SVC-0006',
        width: null, height: null, qty: 200, price: 1600, deposit: 800,
        employeeId: 'EMP-0002', employeeName: 'Sara Haile',
        machine: 'konica_minolta', status: 'completed', priority: 'normal',
        notes: '200 A4 flyers. Full color.',
        deadline: d(2).slice(0, 10), costEstimate: 600,
        subtasks: [
          { id: 1, text: 'Layout setup', completed: true, completedBy: 'Sara Haile', completedAt: d(6) },
          { id: 2, text: 'Digital print out', completed: true, completedBy: 'Sara Haile', completedAt: d(5) },
          { id: 3, text: 'Trimming/Cutting', completed: true, completedBy: 'Sara Haile', completedAt: d(1) }
        ],
        createdAt: d(7), updatedAt: d(1),
      },
      {
        id: 'JOB-0006', customerId: 'CUST-0001', customerName: 'Bole Food Enterprise',
        service: 'Brochure (A5)', serviceId: 'SVC-0004',
        width: null, height: null, qty: 300, price: 4500, deposit: 2000,
        employeeId: 'EMP-0001', employeeName: 'Dawit Bekele',
        machine: 'konica_minolta', status: 'new', priority: 'normal',
        notes: 'Product catalog. Saddle stitch binding.',
        deadline: d(4).slice(0, 10), costEstimate: 1200,
        subtasks: [
          { id: 1, text: 'Import texts & imagery', completed: false, completedBy: null, completedAt: null }
        ],
        createdAt: d(1), updatedAt: d(1),
      },
    ]);

    // Seed payments
    set(collections.payments, [
      { id: 'PAY-0001', jobId: 'JOB-0001', customerId: 'CUST-0001', customerName: 'Bole Food Enterprise', amount: 800, method: 'telebirr', ref: 'TLB-293847', date: d(15), notes: '', createdAt: d(15) },
      { id: 'PAY-0002', jobId: 'JOB-0001', customerId: 'CUST-0001', customerName: 'Bole Food Enterprise', amount: 800, method: 'cbe', ref: 'CBE-192837', date: d(5), notes: 'Final payment on delivery', createdAt: d(5) },
      { id: 'PAY-0003', jobId: 'JOB-0002', customerId: 'CUST-0002', customerName: 'Abebe Girma', amount: 750, method: 'cash', ref: '', date: d(4), notes: '', createdAt: d(4) },
      { id: 'PAY-0004', jobId: 'JOB-0003', customerId: 'CUST-0003', customerName: 'Addis Ababa City Council', amount: 1800, method: 'bank_transfer', ref: 'BNK-384756', date: d(2), notes: 'Government purchase order', createdAt: d(2) },
      { id: 'PAY-0005', jobId: 'JOB-0005', customerId: 'CUST-0005', customerName: 'Helen Tadesse', amount: 800, method: 'telebirr', ref: 'TLB-495867', date: d(6), notes: '', createdAt: d(6) },
      { id: 'PAY-0006', jobId: 'JOB-0006', customerId: 'CUST-0001', customerName: 'Bole Food Enterprise', amount: 2000, method: 'cbe', ref: 'CBE-384756', date: d(1), notes: 'Advance payment', createdAt: d(1) },
    ]);

    // Seed files
    set(collections.files, [
      { id: 'FILE-0001', jobId: 'JOB-0001', customerName: 'Bole Food Enterprise', name: 'Banner Final', path: 'D:\\PrintJobs\\2025\\JOB-0001\\bole_banner_final.pdf', type: 'final', version: 'Final', approval: 'approved', addedBy: 'Dawit Bekele', createdAt: d(18) },
      { id: 'FILE-0002', jobId: 'JOB-0002', customerName: 'Abebe Girma', name: 'Business Card Design v1', path: 'D:\\PrintJobs\\2025\\JOB-0002\\abebe_card_v1.ai', type: 'design', version: 'v1', approval: 'approved', addedBy: 'Dawit Bekele', createdAt: d(4) },
      { id: 'FILE-0003', jobId: 'JOB-0003', customerName: 'Addis Ababa City Council', name: 'Gov Banner Draft v1', path: 'D:\\PrintJobs\\2025\\JOB-0003\\aacb_banner_v1.psd', type: 'design', version: 'v1', approval: 'pending', addedBy: 'Dawit Bekele', createdAt: d(2) },
      { id: 'FILE-0004', jobId: 'JOB-0004', customerName: 'Merkato Trading PLC', name: 'Sticker Design v1', path: 'D:\\PrintJobs\\2025\\JOB-0004\\merkato_sticker_v1.ai', type: 'design', version: 'v1', approval: 'revision', addedBy: 'Sara Haile', createdAt: d(1) },
    ]);

    // Seed stock
    set(collections.stock, [
      { id: 'MAT-0001', name: 'Cyan Ink', category: 'ink', qty: 4.5, unit: 'liters', minQty: 2, costPerUnit: 450, createdAt: d(30) },
      { id: 'MAT-0002', name: 'Magenta Ink', category: 'ink', qty: 3.2, unit: 'liters', minQty: 2, costPerUnit: 450, createdAt: d(30) },
      { id: 'MAT-0003', name: 'Yellow Ink', category: 'ink', qty: 1.5, unit: 'liters', minQty: 2, costPerUnit: 450, createdAt: d(30) },
      { id: 'MAT-0004', name: 'Black Ink', category: 'ink', qty: 6.0, unit: 'liters', minQty: 2, costPerUnit: 400, createdAt: d(30) },
      { id: 'MAT-0005', name: 'White Ink', category: 'ink', qty: 2.8, unit: 'liters', minQty: 1, costPerUnit: 600, createdAt: d(30) },
      { id: 'MAT-0006', name: 'Banner Vinyl Roll', category: 'vinyl', qty: 45, unit: 'meters', minQty: 20, costPerUnit: 35, createdAt: d(30) },
      { id: 'MAT-0007', name: 'Gloss Sticker Roll', category: 'sticker', qty: 12, unit: 'meters', minQty: 10, costPerUnit: 55, createdAt: d(30) },
      { id: 'MAT-0008', name: 'A4 Paper (80gsm)', category: 'paper', qty: 8, unit: 'reams', minQty: 5, costPerUnit: 320, createdAt: d(30) },
      { id: 'MAT-0009', name: 'Glossy Photo Paper (A3)', category: 'paper', qty: 200, unit: 'sheets', minQty: 100, costPerUnit: 8, createdAt: d(30) },
      { id: 'MAT-0010', name: 'Lamination Roll (Glossy)', category: 'lamination', qty: 0.8, unit: 'rolls', minQty: 1, costPerUnit: 1200, createdAt: d(30) },
    ]);

    // Seed stock transactions
    set(collections.stockTransactions, [
      { id: 'TXN-1', materialId: 'MAT-0001', materialName: 'Cyan Ink', type: 'in', qty: 5, notes: 'Monthly restock', createdAt: d(28), user: 'Admin' },
      { id: 'TXN-2', materialId: 'MAT-0006', materialName: 'Banner Vinyl Roll', type: 'out', qty: 12, notes: 'Used for JOB-0001 and JOB-0003', jobId: 'JOB-0001', createdAt: d(10), user: 'Sara Haile' },
      { id: 'TXN-3', materialId: 'MAT-0003', materialName: 'Yellow Ink', type: 'out', qty: 0.5, notes: 'Print run JOB-0002', jobId: 'JOB-0002', createdAt: d(3), user: 'Sara Haile' },
    ]);

    // Seed waste
    set(collections.waste, [
      { id: 'WASTE-0001', jobId: 'JOB-0003', materialId: 'MAT-0006', materialName: 'Banner Vinyl Roll', qty: 1.5, reason: 'wrong_color', notes: 'Color calibration failed on first attempt', estimatedCost: 52.5, loggedBy: 'Sara Haile', createdAt: d(2) },
    ]);

    // Seed quotes
    set(collections.quotes, [
      { id: 'QUO-0001', customerId: 'CUST-0002', customerName: 'Abebe Girma', service: 'Canvas Print', serviceId: 'SVC-0007', width: 1.5, height: 1, qty: null, price: 675, status: 'pending', notes: 'Family portrait canvas print', createdAt: d(1) },
    ]);

    // Seed Attendance
    set(collections.attendance, [
      { id: 'ATT-0001', employeeId: 'EMP-0001', employeeName: 'Dawit Bekele', date: d(3).slice(0, 10), checkIn: d(3).slice(0, 10) + 'T08:15:00Z', checkOut: d(3).slice(0, 10) + 'T17:30:00Z', status: 'present', hoursWorked: 9.25, notes: 'On Time' },
      { id: 'ATT-0002', employeeId: 'EMP-0002', employeeName: 'Sara Haile', date: d(3).slice(0, 10), checkIn: d(3).slice(0, 10) + 'T08:45:00Z', checkOut: d(3).slice(0, 10) + 'T17:40:00Z', status: 'late', hoursWorked: 8.92, notes: 'Traffic delay' },
      { id: 'ATT-0003', employeeId: 'EMP-0001', employeeName: 'Dawit Bekele', date: d(2).slice(0, 10), checkIn: d(2).slice(0, 10) + 'T08:20:00Z', checkOut: d(2).slice(0, 10) + 'T17:35:00Z', status: 'present', hoursWorked: 9.25, notes: 'On Time' },
      { id: 'ATT-0004', employeeId: 'EMP-0002', employeeName: 'Sara Haile', date: d(2).slice(0, 10), checkIn: d(2).slice(0, 10) + 'T08:10:00Z', checkOut: d(2).slice(0, 10) + 'T17:30:00Z', status: 'present', hoursWorked: 9.33, notes: 'On Time' },
      { id: 'ATT-0005', employeeId: 'EMP-0001', employeeName: 'Dawit Bekele', date: d(1).slice(0, 10), checkIn: d(1).slice(0, 10) + 'T08:25:00Z', checkOut: d(1).slice(0, 10) + 'T17:30:00Z', status: 'present', hoursWorked: 9.08, notes: 'On Time' },
      { id: 'ATT-0006', employeeId: 'EMP-0002', employeeName: 'Sara Haile', date: d(1).slice(0, 10), checkIn: d(1).slice(0, 10) + 'T08:50:00Z', checkOut: d(1).slice(0, 10) + 'T17:35:00Z', status: 'late', hoursWorked: 8.75, notes: 'Late check-in' },
    ]);

    // Seed messages
    set(collections.messages, [
      { id: 'MSG-0001', from: 'USR-admin', fromName: 'Admin', to: 'all', toName: 'All Staff', text: 'Welcome to the Print OS local network chat!', createdAt: d(2) },
      { id: 'MSG-0002', from: 'USR-emp1', fromName: 'Dawit Bekele', to: 'USR-admin', toName: 'Admin', text: 'Hi, I uploaded the design files for Bole Food Enterprise.', createdAt: d(1) }
    ]);

    // Seed activity
    Activity.log('job', 'Created job JOB-0006 for Bole Food Enterprise', 'JOB-0006', 'Admin');
    Activity.log('payment', 'Recorded payment 2,000 ETB (CBE) for JOB-0006', 'JOB-0006', 'Admin');
    Activity.log('job', 'Status updated to Printing — JOB-0002', 'JOB-0002', 'Dawit Bekele');
    Activity.log('file', 'Added design file for JOB-0003', 'JOB-0003', 'Dawit Bekele');
    Activity.log('waste', 'Logged 1.5m waste for JOB-0003', 'JOB-0003', 'Sara Haile');
  }

  // Public API
  return {
    Customers, Jobs, Employees, Users, Payments,
    Files, Stock, StockTransactions, Waste, Quotes,
    Services, Activity, Settings, Attendance, Messages,
    jobBalance, customerDebt, customerTotalBilled, customerTotalPaid,
    seed, get, set, getObj, setObj, pullFromServer
  };
})();
