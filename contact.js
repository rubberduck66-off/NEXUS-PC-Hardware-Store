(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const status = document.getElementById('contact-status');
  const counter = document.getElementById('message-count');
  const storageKey = 'nexus-contact-messages-v1';
  const storeKey = 'nexus-storefront-v1';
  const fields = [...form.querySelectorAll('[data-field]')];
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const getInput = wrap => wrap?.querySelector('input, select, textarea') || null;
  const getError = name => form.querySelector(`[data-error-for="${name}"]`);

  function clearStatus() {
    if (!status || !status.textContent) return;
    status.textContent = '';
    status.className = 'form-status';
  }

  function setError(wrap, message) {
    if (!wrap) return;
    const input = getInput(wrap);
    const error = getError(wrap.dataset.field);
    if (error) error.textContent = message;
    wrap.dataset.invalid = message ? 'true' : 'false';
    if (!input) return;
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }

  function validateField(wrap) {
    const input = getInput(wrap);
    if (!input) return true;

    const value = String(input.value || '').trim();
    let message = '';

    switch (wrap.dataset.field) {
      case 'name':
        if (!value) message = 'Please add your name.';
        else if (value.length < 2) message = 'Please use at least 2 characters.';
        break;
      case 'email':
        if (!value) message = 'Please add an email address.';
        else if (!emailPattern.test(value)) message = 'Please enter a valid email address.';
        break;
      case 'topic':
        if (!value) message = 'Please choose a topic.';
        break;
      case 'message':
        if (!value) message = 'Please add a message.';
        else if (value.length < 10) message = 'Please add at least 10 characters.';
        break;
      default:
        break;
    }

    setError(wrap, message);
    return !message;
  }

  function validateConsent() {
    const input = form.elements.consent;
    const wrap = form.querySelector('.form-consent');
    const error = getError('consent');
    const valid = Boolean(input?.checked);
    if (error) error.textContent = valid ? '' : 'Please confirm before sending.';
    if (wrap) wrap.dataset.invalid = valid ? 'false' : 'true';
    if (input) {
      if (valid) input.removeAttribute('aria-invalid');
      else input.setAttribute('aria-invalid', 'true');
    }
    return valid;
  }

  function updateCounter() {
    const message = form.elements.message;
    if (!counter || !message) return;
    const max = message.maxLength > 0 ? message.maxLength : 600;
    counter.textContent = `${message.value.length} / ${max}`;
  }

  function prefillUser() {
    try {
      const savedStore = JSON.parse(localStorage.getItem(storeKey) || 'null');
      if (savedStore?.user?.name && form.elements.name && !form.elements.name.value) {
        form.elements.name.value = savedStore.user.name;
      }
      if (savedStore?.user?.email && form.elements.email && !form.elements.email.value) {
        form.elements.email.value = savedStore.user.email;
      }
    } catch {
      /* Ignore storage access errors in private browsing. */
    }
  }

  function saveMessage(record) {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
      const list = Array.isArray(stored) ? stored : [];
      list.unshift(record);
      localStorage.setItem(storageKey, JSON.stringify(list.slice(0, 25)));
    } catch {
      /* The success message still appears when storage is unavailable. */
    }
  }

  fields.forEach(wrap => {
    const input = getInput(wrap);
    if (!input) return;
    input.addEventListener('blur', () => validateField(wrap));
    input.addEventListener('change', () => {
      clearStatus();
      validateField(wrap);
    });
    input.addEventListener('input', () => {
      clearStatus();
      if (wrap.dataset.invalid === 'true') validateField(wrap);
    });
  });

  form.elements.consent?.addEventListener('change', () => {
    clearStatus();
    validateConsent();
  });

  form.elements.message?.addEventListener('input', updateCounter);
  updateCounter();
  prefillUser();

  form.addEventListener('submit', event => {
    event.preventDefault();

    const results = fields.map(validateField);
    const consentOk = validateConsent();
    const firstInvalid = fields.find((wrap, index) => !results[index]) || (!consentOk ? form.querySelector('.form-consent') : null);

    if (firstInvalid) {
      if (status) {
        status.textContent = 'Please check the highlighted fields.';
        status.className = 'form-status error';
      }
      const focusTarget = getInput(firstInvalid) || firstInvalid;
      focusTarget?.focus?.();
      return;
    }

    const data = new FormData(form);
    const record = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      topic: String(data.get('topic') || '').trim(),
      order: String(data.get('order') || '').trim(),
      message: String(data.get('message') || '').trim(),
      date: new Date().toISOString()
    };

    saveMessage(record);
    form.reset();
    prefillUser();
    fields.forEach(wrap => setError(wrap, ''));
    const consentWrap = form.querySelector('.form-consent');
    if (consentWrap) consentWrap.dataset.invalid = 'false';
    const consentError = getError('consent');
    if (consentError) consentError.textContent = '';
    form.elements.consent?.removeAttribute('aria-invalid');
    updateCounter();

    if (status) {
      status.textContent = `Thanks, ${record.name}. Your note is saved in this browser.`;
      status.className = 'form-status success';
    }
    const notify = typeof toast === 'function' ? toast : window.toast;
    if (typeof notify === 'function') notify('Message saved. Thanks for reaching out.');
  });

  const topicParam = new URLSearchParams(location.search).get('topic')?.trim().toLowerCase();
  const topicSelect = form.elements.topic;
  if (topicParam && topicSelect?.options && [...topicSelect.options].some(option => option.value === topicParam)) {
    topicSelect.value = topicParam;
  }
})();