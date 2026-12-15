document.querySelectorAll('form[data-ascend-inquiry]').forEach((form) => {
  let sending = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    const submit = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[role="status"]');
    const label = submit.textContent;
    sending = true; submit.disabled = true; submit.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Sending your inquiry…';
    try {
      const response = await fetch(form.action, { method:'POST', body:new FormData(form), headers:{ Accept:'application/json' } });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      status.textContent = 'Thank you. Your inquiry has been received by ASCEND.';
    } catch {
      status.textContent = 'We could not confirm delivery. Your message remains in the form. Please try again or email ' + form.dataset.fallbackEmail + '.';
    } finally {
      sending = false; submit.disabled = false; submit.textContent = label;
      form.removeAttribute('aria-busy');
    }
  });
});
