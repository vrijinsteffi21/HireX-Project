// apply.js — handles the internship application form

function getApps() {
  return JSON.parse(localStorage.getItem('hx_apps') || '[]');
}

function saveApps(apps) {
  localStorage.setItem('hx_apps', JSON.stringify(apps));
}

function submitApp() {
  const name    = document.getElementById('a-name').value.trim();
  const college = document.getElementById('a-college').value.trim();
  const role    = document.getElementById('a-role').value.trim();
  const salary  = document.getElementById('a-salary').value.trim();
  const phone   = document.getElementById('a-phone').value.trim();
  const email   = document.getElementById('a-email').value.trim();
  const errEl   = document.getElementById('apply-err');

  if (!name || !college || !role || !salary || !phone || !email) {
    errEl.textContent = 'Please fill in all fields.';
    return;
  }

  errEl.textContent = '';

  const apps = getApps();
  apps.push({
    id:       Date.now(),
    name,
    college,
    role,
    salary,
    phone,
    email,
    status:   'Applied',
    rejected: false,
    appliedAt: new Date().toISOString()
  });
  saveApps(apps);

  // Show success state
  document.getElementById('apply-form-wrap').style.display = 'none';
  document.getElementById('success-box').classList.add('show');
}

function resetForm() {
  ['a-name','a-college','a-role','a-salary','a-phone','a-email'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('apply-err').textContent = '';
  document.getElementById('success-box').classList.remove('show');
  document.getElementById('apply-form-wrap').style.display = 'block';
}
