const password = document.getElementById('password');
const toggle = document.getElementById('togglePassword');
const error = document.getElementById('loginError');

toggle.addEventListener('click', () => {
  const hidden = password.type === 'password';
  password.type = hidden ? 'text' : 'password';
  toggle.textContent = hidden ? 'Hide' : 'Show';
});

document.getElementById('loginForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.checkValidity()) {
    error.textContent = 'Please enter a valid email and password.';
    form.reportValidity();
    return;
  }
  error.textContent = '';
  window.location.href = 'index.html';
});

document.getElementById('ssoButton').addEventListener('click', () => {
  error.textContent = 'Single sign-on is ready to connect to your authentication provider.';
});

document.getElementById('resetLink').addEventListener('click', () => {
  error.textContent = 'Password recovery is ready to connect to your email service.';
});
