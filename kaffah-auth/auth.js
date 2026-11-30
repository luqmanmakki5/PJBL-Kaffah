const content = document.getElementById('authContent');
const toast = document.getElementById('toast');

const INITIAL_ACCOUNTS = [
  {
    email: 'budisantoso@gmail.com',
    phone: '081336851181',
    password: '1234',
    name: 'Manajer Kaffah',
    role: 'manager'
  },
  {
    email: 'agussantoso@gmail.com',
    phone: '087722024795',
    password: '1234',
    name: 'Klien Kaffah',
    role: 'client'
  }
];

function loadAccounts() {
  try {
    const saved = sessionStorage.getItem('kaffahAccounts');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.warn('Gagal membaca akun dari sessionStorage:', err);
  }
  return INITIAL_ACCOUNTS.map(acc => ({ ...acc }));
}

let accounts = loadAccounts();

function saveAccounts() {
  try {
    sessionStorage.setItem('kaffahAccounts', JSON.stringify(accounts));
  } catch (err) {
    console.warn('Gagal menyimpan akun ke sessionStorage:', err);
  }
}

const DASHBOARD_ROUTES = {
  manager: encodeURI('../Dashboard Admin 1/dashboard/dashboard.html'),
  client: encodeURI('../Dashboard Klien/dashboard/dashboard.html')
};

const state = {
  screen: 'login',
  fullName: '',
  email: '',
  pendingPassword: '',
  otpPurpose: 'register',
  otp: ['', '', '', '', '', ''],
  resendSeconds: 45,
  timer: null
};

const icons = {
  user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 21v-1.5a8 8 0 0 1 16 0V21"></path></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2"></rect><path d="m3.5 6 8.5 7 8.5-7"></path></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="2"></rect><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v4"></path></svg>',
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z"></path><circle cx="12" cy="12" r="2.5"></circle></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 3 18 18M10.6 6.2A9.8 9.8 0 0 1 12 6c6.1 0 9.5 6 9.5 6a16 16 0 0 1-3.1 3.7M6.2 6.8C3.8 8.3 2.5 12 2.5 12s3.4 6 9.5 6c1.1 0 2.1-.2 3-.5"></path><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"></path></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12 5 5L20 6"></path></svg>'
};

function heading(title, subtitle) {
  return `<header class="page-heading"><h1>${title}</h1><p>${subtitle}</p></header>`;
}

function field(label, id, placeholder, icon, type = 'text', toggle = false, autocomplete = '') {
  const eye = toggle
    ? `<button class="eye-toggle" type="button" data-action="toggle-password" data-target="${id}" aria-label="Tampilkan atau sembunyikan kata sandi">${icons.eyeOff}</button>`
    : '';
  return `<label class="field" for="${id}"><span class="field-label">${label}</span><span class="input-wrap"><span class="input-icon">${icons[icon]}</span><input id="${id}" name="${id}" type="${type}" placeholder="${placeholder}" ${autocomplete ? `autocomplete="${autocomplete}"` : ''} required>${eye}</span></label>`;
}

function tabs(active) {
  return `<div class="tabs" role="tablist" aria-label="Pilih autentikasi"><button class="tab ${active === 'login' ? 'active' : ''}" type="button" role="tab" aria-selected="${active === 'login'}" data-action="login">Login</button><button class="tab ${active === 'register' ? 'active' : ''}" type="button" role="tab" aria-selected="${active === 'register'}" data-action="register">Daftar</button></div>`;
}

function loginTemplate() {
  return `<div class="form-content login-screen">${tabs('login')}${heading('Masuk ke akun Anda', 'Senang bertemu kembali. Lanjutkan ke portal proyek Anda.')}<form data-form="login">${field('Email atau Nomor WhatsApp', 'loginEmail', 'Masukkan email atau nomor WhatsApp', 'mail', 'text', false, 'username')}${field('Kata Sandi', 'loginPassword', 'Masukkan kata sandi', 'lock', 'password', true, 'current-password')}<div class="form-options"><label class="check-line"><input type="checkbox" name="remember"> <span>Ingat Saya</span></label><button class="text-link" type="button" data-action="forgot">Lupa Kata Sandi?</button></div><button class="primary-button" type="submit">Masuk <span class="button-arrow">${icons.arrow}</span></button></form><div class="divider">atau masuk dengan</div><div class="social-row"><button class="social-button" type="button" data-action="social" data-provider="Google"><span class="google-mark">G</span><span>Google</span></button><button class="social-button" type="button" data-action="social" data-provider="Apple"><span class="apple-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.7 12.8c0-2 1.6-3 1.7-3.1-.9-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.5.8-3.2 1.9-1.4 2.4-.4 6 1 8 .7 1 1.5 2.1 2.5 2.1 1 0 1.3-.7 2.5-.7s1.5.7 2.6.7c1 0 1.7-1 2.3-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-2-.8-2-3zM14.8 6.8c.5-.6.9-1.4.8-2.2-.7 0-1.6.5-2.1 1.1-.5.5-.9 1.3-.8 2.1.8.1 1.6-.4 2.1-1z"/></svg></span><span>Apple</span></button></div><p class="bottom-note">Belum punya akun? <button class="text-link" type="button" data-action="register">Daftar sekarang</button></p></div>`;
}

function registerTemplate() {
  return `<div class="form-content register-screen">${tabs('register')}${heading('Buat akun Anda', 'Daftar untuk memantau proyek bersama Kaffah Welding.')}<form data-form="register">${field('Nama Lengkap', 'registerName', 'Masukkan nama lengkap', 'user', 'text', false, 'name')}${field('Email atau Nomor WhatsApp', 'registerEmail', 'Masukkan email atau nomor WhatsApp', 'mail', 'text', false, 'email')}${field('Kata Sandi', 'registerPassword', 'Buat kata sandi', 'lock', 'password', true, 'new-password')}${field('Konfirmasi Kata Sandi', 'registerConfirm', 'Ulangi kata sandi', 'lock', 'password', false, 'new-password')}<label class="check-line terms-row"><input type="checkbox" name="terms" required><span>Saya menyetujui <button class="text-link" type="button" data-action="terms">Syarat &amp; Ketentuan</button></span></label><button class="primary-button" type="submit">Buat Akun <span class="button-arrow">${icons.arrow}</span></button></form><p class="bottom-note">Sudah punya akun? <button class="text-link" type="button" data-action="login">Masuk di sini</button></p></div>`;
}

function forgotTemplate() {
  return `<div class="form-content simple-screen"> <div class="accent-line"></div>${heading('Lupa Kata Sandi?', 'Tenang, kami bantu pulihkan akses akun Anda.')}<form data-form="forgot">${field('Email Terdaftar', 'forgotEmail', 'Masukkan alamat email Anda', 'mail', 'email', false, 'email')}<p class="helper-text">Kami akan mengirim kode OTP untuk memverifikasi akun Anda.</p><button class="primary-button" type="submit">Kirim Kode OTP</button></form><button class="back-link" type="button" data-action="login">← Kembali ke Login</button></div>`;
}

function otpTemplate() {
  const isRegister = state.otpPurpose === 'register';
  const title = isRegister ? 'Verifikasi Email Anda' : 'Masukkan Kode OTP';
  const subtitle = isRegister
    ? 'Masukkan kode OTP yang kami kirim ke email untuk mengaktifkan akun.'
    : 'Masukkan 6 digit kode untuk mengatur ulang kata sandi.';
  const emblem = isRegister ? icons.check : icons.mail;
  const caption = isRegister ? 'Kode verifikasi dikirim ke' : 'Kode dikirim ke';
  const resend = state.resendSeconds > 0
    ? `Kirim ulang dalam <span id="resendTimer">00:${String(state.resendSeconds).padStart(2, '0')}</span>`
    : '<span class="text-link">Kirim ulang kode</span>';
  return `<div class="form-content simple-screen otp-screen"><div class="accent-line"></div>${heading(title, subtitle)}<div class="otp-emblem">${emblem}</div><form data-form="otp"><div class="otp-boxes" aria-label="Kode OTP">${state.otp.map((value, index) => `<input class="otp-box" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Digit ${index + 1}" data-otp-index="${index}" value="${value}">`).join('')}</div>${isRegister ? `<p class="otp-caption">${caption}</p><p class="otp-email">${maskEmail(state.email)}</p>` : `<p class="otp-caption">${caption} <strong>${maskEmail(state.email)}</strong></p>`}<button class="primary-button" type="submit">${isRegister ? 'Verifikasi Email' : 'Verifikasi Kode'}</button></form>${isRegister ? `<p class="resend-note">Tidak menerima email? <button class="text-link" type="button" data-action="resend" ${state.resendSeconds > 0 ? 'disabled' : ''}>${resend}</button></p><p class="resend-note">Periksa juga folder Spam atau Promosi.</p>` : `<p class="resend-note">Belum menerima kode? <button class="text-link" type="button" data-action="resend" ${state.resendSeconds > 0 ? 'disabled' : ''}>${resend}</button></p><button class="back-link" type="button" data-action="forgot">← Ganti alamat email</button>`}</div>`;
}

function newPasswordTemplate() {
  return `<div class="form-content simple-screen"><div class="accent-line"></div>${heading('Buat Kata Sandi Baru', 'Pilih kata sandi baru untuk akun Kaffah Welding Anda.')}<form data-form="new-password">${field('Kata Sandi Baru', 'newPassword', 'Buat kata sandi baru', 'lock', 'password', false, 'new-password')}${field('Konfirmasi Kata Sandi', 'confirmNewPassword', 'Ulangi kata sandi baru', 'lock', 'password', false, 'new-password')}<p class="helper-text">Gunakan minimal 8 karakter dengan kombinasi huruf dan angka.</p><button class="primary-button" type="submit">Simpan Kata Sandi</button></form><button class="back-link" type="button" data-action="otp">← Kembali ke Verifikasi OTP</button></div>`;
}

function successTemplate() {
  return `<div class="form-content simple-screen success-screen"><div class="accent-line"></div>${heading('Akun Berhasil Dibuat!', 'Selamat bergabung. Akun Anda sudah siap digunakan.')}<div class="success-icon">${icons.check}</div><div class="success-copy"><strong>Email berhasil diverifikasi.</strong><p>Akun Kaffah Welding Anda sudah berhasil dibuat.</p><p>Silakan masuk untuk mulai memantau proyek.</p></div><button class="primary-button" type="button" data-action="login">Masuk ke Akun</button><p class="bottom-note">Butuh bantuan? <button class="text-link" type="button" data-action="support">Hubungi tim kami</button></p></div>`;
}

function maskEmail(value) {
  if (!value) return 'b•••••@gmail.com';
  if (!value.includes('@')) return value.length > 4 ? `${value.slice(0, 2)}••••${value.slice(-2)}` : value;
  const [name, domain] = value.split('@');
  return `${name.slice(0, 1)}${'•'.repeat(Math.max(4, Math.min(name.length - 1, 6)))}@${domain}`;
}

function stopTimer() {
  if (state.timer) clearInterval(state.timer);
  state.timer = null;
}

function startTimer() {
  stopTimer();
  state.resendSeconds = 45;
  state.timer = setInterval(() => {
    state.resendSeconds = Math.max(0, state.resendSeconds - 1);
    const timer = document.getElementById('resendTimer');
    if (timer) timer.textContent = `00:${String(state.resendSeconds).padStart(2, '0')}`;
    if (state.resendSeconds === 0) {
      stopTimer();
      const button = content.querySelector('[data-action="resend"]');
      if (button) {
        button.disabled = false;
        button.innerHTML = '<span class="text-link">Kirim ulang kode</span>';
      }
    }
  }, 1000);
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove('show'), 3600);
}

function render() {
  if (!content) return;
  stopTimer();
  const card = document.querySelector('.auth-card');
  if (card) card.dataset.screen = state.screen;
  if (state.screen === 'login') content.innerHTML = loginTemplate();
  if (state.screen === 'register') content.innerHTML = registerTemplate();
  if (state.screen === 'forgot') content.innerHTML = forgotTemplate();
  if (state.screen === 'otp') content.innerHTML = otpTemplate();
  if (state.screen === 'new-password') content.innerHTML = newPasswordTemplate();
  if (state.screen === 'success') content.innerHTML = successTemplate();
  content.className = `form-content screen-${state.screen}`;
  if (state.screen === 'otp') {
    startTimer();
    requestAnimationFrame(() => content.querySelector('.otp-box')?.focus());
  }
}

function go(screen) {
  state.screen = screen;
  render();
}

content?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target;
  const type = form.dataset.form;
  if (!form.reportValidity()) return;

  if (type === 'login') {
    const data = new FormData(form);
    const identifier = String(data.get('loginEmail') || '').trim().toLowerCase();
    const password = String(data.get('loginPassword') || '').trim();

    const account = accounts.find(user => {
      const matchEmail = (user.email || '').toLowerCase() === identifier;
      const matchPhone = user.phone && user.phone.toLowerCase() === identifier;
      return (matchEmail || matchPhone) && user.password === password;
    });

    if (!account) {
      showToast('Email/nomor WhatsApp atau kata sandi salah. Periksa kembali akun yang digunakan.');
      return;
    }

    sessionStorage.setItem('kaffahDemoUser', JSON.stringify({
      name: account.name,
      email: account.email,
      role: account.role
    }));

    window.location.href = DASHBOARD_ROUTES[account.role];
    return;
  }

  if (type === 'register') {
    const data = new FormData(form);
    const password = String(data.get('registerPassword') || '').trim();
    const confirmation = String(data.get('registerConfirm') || '').trim();
    if (password.length < 8) {
      showToast('Kata sandi harus memiliki minimal 8 karakter.');
      return;
    }
    if (password !== confirmation) {
      showToast('Konfirmasi kata sandi belum sama.');
      form.elements.registerConfirm.focus();
      return;
    }
    state.fullName = String(data.get('registerName') || '').trim();
    state.email = String(data.get('registerEmail') || '').trim();
    state.pendingPassword = password;
    state.otpPurpose = 'register';
    state.otp = ['', '', '', '', '', ''];
    go('otp');
    showToast('Gunakan kode OTP 123456 untuk melanjutkan.');
    return;
  }

  if (type === 'forgot') {
    state.email = String(new FormData(form).get('forgotEmail') || '').trim();
    state.otpPurpose = 'reset';
    state.otp = ['', '', '', '', '', ''];
    go('otp');
    showToast('Gunakan kode OTP 123456 untuk melanjutkan.');
    return;
  }

  if (type === 'otp') {
    const code = state.otp.join('');
    if (code.length !== 6) {
      showToast('Masukkan seluruh 6 digit kode OTP.');
      return;
    }
    if (code !== '123456') {
      showToast('Kode tidak sesuai. Gunakan 123456.');
      return;
    }

    if (state.otpPurpose === 'register') {
      const normalized = state.email.toLowerCase();
      const exists = accounts.some(u => (u.email || '').toLowerCase() === normalized);
      if (!exists) {
        const isEmail = normalized.includes('@');
        accounts.push({
          email: isEmail ? normalized : '',
          phone: isEmail ? '' : normalized,
          password: state.pendingPassword,
          name: state.fullName || 'Pengguna Kaffah',
          role: 'client'
        });
        saveAccounts();
      }
      state.pendingPassword = '';
      go('success');
    } else {
      go('new-password');
    }
    return;
  }

  if (type === 'new-password') {
    const data = new FormData(form);
    const password = String(data.get('newPassword') || '').trim();
    const confirmation = String(data.get('confirmNewPassword') || '').trim();
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
      showToast('Gunakan minimal 8 karakter yang terdiri dari huruf dan angka.');
      return;
    }
    if (password !== confirmation) {
      showToast('Konfirmasi kata sandi belum sama.');
      form.elements.confirmNewPassword.focus();
      return;
    }

    const targetEmail = state.email.toLowerCase();
    const user = accounts.find(u => (u.email || '').toLowerCase() === targetEmail);
    if (user) {
      user.password = password;
      saveAccounts();
    }

    go('login');
    showToast('Kata sandi berhasil diperbarui.');
  }
});

content?.addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;

  if (action === 'login' || action === 'register' || action === 'forgot' || action === 'otp') {
    if (action === 'otp') {
      state.otp = ['', '', '', '', '', ''];
      go('otp');
    } else {
      go(action);
    }
    return;
  }

  if (action === 'toggle-password') {
    const input = document.getElementById(button.dataset.target);
    if (!input) return;
    const visible = input.type === 'text';
    input.type = visible ? 'password' : 'text';
    button.innerHTML = visible ? icons.eyeOff : icons.eye;
    return;
  }

  if (action === 'resend') {
    if (state.resendSeconds > 0) return;
    state.otp = ['', '', '', '', '', ''];
    render();
    showToast('Kode dikirim ulang. Gunakan 123456 untuk melanjutkan.');
    return;
  }

  if (action === 'social') {
    showToast(`Login dengan ${button.dataset.provider} belum dihubungkan ke layanan autentikasi.`);
    return;
  }

  if (action === 'terms') {
    showToast('Tambahkan halaman Syarat & Ketentuan Kaffah Welding untuk menampilkan isi dokumen ini.');
    return;
  }

  if (action === 'support') {
    showToast('Tambahkan alamat email atau nomor layanan pelanggan Kaffah Welding di sini.');
  }
});

content?.addEventListener('input', event => {
  const input = event.target;
  if (!input.matches('[data-otp-index]')) return;
  const index = Number(input.dataset.otpIndex);
  const digit = input.value.replace(/\D/g, '').slice(-1);
  input.value = digit;
  state.otp[index] = digit;
  if (digit && index < 5) content.querySelector(`[data-otp-index="${index + 1}"]`)?.focus();
});

content?.addEventListener('keydown', event => {
  const input = event.target;
  if (!input.matches('[data-otp-index]')) return;
  const index = Number(input.dataset.otpIndex);
  if (event.key === 'Backspace' && !input.value && index > 0) {
    content.querySelector(`[data-otp-index="${index - 1}"]`)?.focus();
  }
  if (event.key === 'ArrowLeft' && index > 0) content.querySelector(`[data-otp-index="${index - 1}"]`)?.focus();
  if (event.key === 'ArrowRight' && index < 5) content.querySelector(`[data-otp-index="${index + 1}"]`)?.focus();
});

content?.addEventListener('paste', event => {
  if (!event.target.matches('[data-otp-index]')) return;
  const pasted = event.clipboardData?.getData('text').replace(/\D/g, '').slice(0, 6);
  if (!pasted) return;
  event.preventDefault();
  state.otp = Array.from({ length: 6 }, (_, index) => pasted[index] || '');
  content.querySelectorAll('[data-otp-index]').forEach((input, index) => input.value = state.otp[index]);
  content.querySelector(`[data-otp-index="${Math.min(pasted.length, 5)}"]`)?.focus();
});

render();