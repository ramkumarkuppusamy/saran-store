// ── FORM VALIDATION & TOAST ──

const form = document.getElementById('contactForm');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const fname   = document.getElementById('fname');
  const phone   = document.getElementById('phone');
  const brand   = document.getElementById('brand');
  const message = document.getElementById('message');

  let valid = true;

  // Clear previous errors
  clearError(fname,   'err-fname');
  clearError(phone,   'err-phone');
  clearError(brand,   'err-brand');
  clearError(message, 'err-message');

  // First name
  if (!fname.value.trim()) {
    showError(fname, 'err-fname', 'Please enter your first name.');
    valid = false;
  }

  // Phone — must be 10 digits (Indian format)
  const phoneVal = phone.value.trim().replace(/\s+/g, '');
  if (!phoneVal) {
    showError(phone, 'err-phone', 'Please enter your phone number.');
    valid = false;
  } else if (!/^(\+91)?[6-9]\d{9}$/.test(phoneVal)) {
    showError(phone, 'err-phone', 'Enter a valid 10-digit mobile number.');
    valid = false;
  }

  // Brand
  if (!brand.value) {
    showError(brand, 'err-brand', 'Please select a paint brand.');
    valid = false;
  }

  // Message
  if (!message.value.trim()) {
    showError(message, 'err-message', 'Please enter your message.');
    valid = false;
  }

  if (valid) {
    form.reset();
    showToast('✅ Enquiry sent! We\'ll call you back shortly.');
  }
});

function showError(field, errId, msg) {
  field.classList.add('invalid');
  document.getElementById(errId).textContent = msg;
}

function clearError(field, errId) {
  field.classList.remove('invalid');
  document.getElementById(errId).textContent = '';
}

// Remove error styling on input
['fname', 'phone', 'brand', 'message'].forEach(function (id) {
  const el = document.getElementById(id);
  const event = id === 'brand' ? 'change' : 'input';
  el.addEventListener(event, function () {
    const errId = 'err-' + id;
    clearError(el, errId);
  });
});

// ── TOAST ──
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.add('show');
  setTimeout(function () {
    toast.classList.remove('show');
  }, 3500);
}

// ── SMOOTH SCROLL for nav links ──
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
