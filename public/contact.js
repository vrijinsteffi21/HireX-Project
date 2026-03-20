// contact.js — contact form submission

function contactSubmit() {
  const name    = document.getElementById('c-name').value.trim();
  const email   = document.getElementById('c-email').value.trim();
  const subject = document.getElementById('c-subject').value.trim();
  const msg     = document.getElementById('c-msg').value.trim();
  const success = document.getElementById('contact-success');

  if (!name || !email || !subject || !msg) {
    success.style.color = 'var(--red)';
    success.textContent = 'Please fill in all fields.';
    return;
  }

  // In a real app, you'd POST to a backend / email service here
  success.style.color = 'var(--green)';
  success.textContent = '✓ Message sent! We\'ll get back to you shortly.';

  // Clear form after 3 seconds
  setTimeout(() => {
    document.getElementById('c-name').value    = '';
    document.getElementById('c-email').value   = '';
    document.getElementById('c-subject').value = '';
    document.getElementById('c-msg').value     = '';
    success.textContent = '';
  }, 3000);
}
