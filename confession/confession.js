const endpoint = 'https://awmoqvvsnmcbcafncvbc.supabase.co/rest/v1/confessions';
const publicKey = 'sb_publishable_bELhant6AXu5rfRUbjO0bQ_UUcPCsq0';
const headers = { apikey: publicKey, 'Content-Type': 'application/json' };
const form = document.querySelector('#entry-form');
const message = document.querySelector('#form-message');
const submit = form.querySelector('button[type=submit]');
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled || !form.reportValidity()) return;
  const category = document.querySelector('#entry-category').value;
  const confession = document.querySelector('#entry-text').value.trim();
  if (!confession || confession.length > 3000) { message.textContent = 'Please enter 1–3000 characters.'; return; }
  submit.disabled = true;
  message.textContent = 'Submitting…';
  try {
    const response = await fetch(endpoint, { method: 'POST', headers: {...headers, Prefer: 'return=minimal'}, body: JSON.stringify({category, confession}) });
    if (!response.ok) throw new Error('Submission failed');
    form.reset();
    message.textContent = 'Thank you. Your confession has been submitted for private review. It will only appear publicly if approved.';
  } catch { message.textContent = 'Submission could not be confirmed. Check your connection and try again later.'; }
  finally { submit.disabled = false; }
});
