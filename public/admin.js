// admin.js — admin panel: render applications, filter, update status, reject

let currentFilter = 'All';

// Redirect if not logged in
if (localStorage.getItem('hx_admin') !== 'true') {
  window.location.href = 'login.html';
}

// Seed sample data on first load
(function seedIfEmpty() {
  const existing = JSON.parse(localStorage.getItem('hx_apps') || '[]');
  if (existing.length === 0) {
    const samples = [
      { id: 1, name: 'Priya Sharma',  college: 'IIT Madras',   role: 'Frontend Developer', salary: '18000', phone: '9876543210', email: 'priya@ex.com',  status: 'Technical Round', rejected: false },
      { id: 2, name: 'Rahul Menon',   college: 'NIT Trichy',   role: 'Backend Developer',  salary: '15000', phone: '9876543211', email: 'rahul@ex.com',  status: 'HR Screening',    rejected: false },
      { id: 3, name: 'Sneha K',       college: 'Anna Univ',    role: 'UI/UX Designer',     salary: '12000', phone: '9876543212', email: 'sneha@ex.com',  status: 'Selected',        rejected: false },
      { id: 4, name: 'Arun Raj',      college: 'VIT Vellore',  role: 'ML Engineer',        salary: '20000', phone: '9876543213', email: 'arun@ex.com',   status: 'Applied',         rejected: false },
      { id: 5, name: 'Divya Nair',    college: 'BITS Pilani',  role: 'Data Analyst',       salary: '16000', phone: '9876543214', email: 'divya@ex.com',  status: 'Rejected',        rejected: true  },
    ];
    localStorage.setItem('hx_apps', JSON.stringify(samples));
  }
})();

function getApps() {
  return JSON.parse(localStorage.getItem('hx_apps') || '[]');
}

function saveApps(apps) {
  localStorage.setItem('hx_apps', JSON.stringify(apps));
}

// ── Logout ──────────────────────────────────────────────────
function doLogout() {
  localStorage.removeItem('hx_admin');
  window.location.href = 'index.html';
}

// ── Filter ──────────────────────────────────────────────────
function setFilter(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAppsGrid();
}

// ── Stats ───────────────────────────────────────────────────
function renderStats() {
  const apps = getApps();
  const counts = {
    Applied:          0,
    'HR Screening':   0,
    'Technical Round':0,
    Selected:         0,
    Rejected:         0
  };
  apps.forEach(a => { if (counts[a.status] !== undefined) counts[a.status]++; });

  document.getElementById('admin-stats').innerHTML = `
    <div class="stat-card">
      <div class="num">${apps.length}</div>
      <div class="lbl">Total</div>
    </div>
    <div class="stat-card">
      <div class="num" style="color:var(--blue)">${counts['Applied']}</div>
      <div class="lbl">Applied</div>
    </div>
    <div class="stat-card">
      <div class="num" style="color:var(--amber)">${counts['HR Screening']}</div>
      <div class="lbl">HR Screening</div>
    </div>
    <div class="stat-card">
      <div class="num" style="color:var(--purple)">${counts['Technical Round']}</div>
      <div class="lbl">Technical</div>
    </div>
    <div class="stat-card">
      <div class="num" style="color:var(--green)">${counts['Selected']}</div>
      <div class="lbl">Selected</div>
    </div>
    <div class="stat-card">
      <div class="num" style="color:var(--red)">${counts['Rejected']}</div>
      <div class="lbl">Rejected</div>
    </div>
  `;
}

// ── Application Cards ────────────────────────────────────────
function renderAppsGrid() {
  const apps     = getApps();
  const filtered = currentFilter === 'All'
    ? apps
    : apps.filter(a => a.status === currentFilter);

  const grid = document.getElementById('apps-grid');

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="icon">📭</div>
        <p>No applications found for this filter.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(app => {
    // Find real index in the full apps array (for updates)
    const realIndex = apps.indexOf(app);
    const statusClass = 'status-' + app.status.replace(/ /g, '-');
    return `
    <div class="app-card ${app.rejected ? 'rejected' : ''}">
      <div class="app-name">${app.name}</div>
      <div class="app-role">${app.role} &mdash; ${app.college}</div>
      <div class="status-badge ${statusClass}">${app.status}</div>
      <div class="app-details">
        <div class="app-detail"><span>💰 </span>₹${app.salary}/mo</div>
        <div class="app-detail"><span>📞 </span>${app.phone}</div>
        <div class="app-detail" style="grid-column:1/-1"><span>📧 </span>${app.email}</div>
      </div>
      <div class="app-actions">
        <select onchange="updateStatus(${realIndex}, this.value)" ${app.rejected ? 'disabled' : ''}>
          <option ${app.status === 'Applied'          ? 'selected' : ''}>Applied</option>
          <option ${app.status === 'HR Screening'     ? 'selected' : ''}>HR Screening</option>
          <option ${app.status === 'Technical Round'  ? 'selected' : ''}>Technical Round</option>
          <option ${app.status === 'Selected'         ? 'selected' : ''}>Selected</option>
          <option ${app.status === 'Rejected'         ? 'selected' : ''}>Rejected</option>
        </select>
        <button class="reject-btn" onclick="rejectApp(${realIndex})" ${app.rejected ? 'disabled' : ''}>Reject</button>
      </div>
    </div>`;
  }).join('');
}

// ── Update Status via Dropdown ───────────────────────────────
function updateStatus(index, newStatus) {
  const apps = getApps();
  apps[index].status   = newStatus;
  apps[index].rejected = newStatus === 'Rejected';
  saveApps(apps);
  renderStats();
  renderAppsGrid();
}

// ── Reject Button ────────────────────────────────────────────
function rejectApp(index) {
  const apps = getApps();
  apps[index].status   = 'Rejected';
  apps[index].rejected = true;
  saveApps(apps);
  renderStats();
  renderAppsGrid();
}

// ── Initial Render ───────────────────────────────────────────
renderStats();
renderAppsGrid();
