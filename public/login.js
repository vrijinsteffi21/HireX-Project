// login.js — admin authentication

function doLogin() {
  const username = document.getElementById('l-user').value.trim();
  const password = document.getElementById('l-pass').value;
  const errEl    = document.getElementById('login-err');

  if (username === 'admin' && password === '1234') {
    localStorage.setItem('hx_admin', 'true');
    window.location.href = 'admin.html';
  } else {
    errEl.textContent = 'Invalid username or password.';
  }
}

// Allow Enter key to submit
document.getElementById('l-pass').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') doLogin();
});

document.getElementById('l-user').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') doLogin();
});
