// Compare only the selected release image. No network requests or persistent storage.
const input = document.querySelector('#file');
const expected = document.querySelector('#digest');
const filename = document.querySelector('#filename').textContent;
const result = document.querySelector('#result');

function report(message, state = '') {
  result.dataset.state = state;
  result.textContent = message;
}

if (window.crypto?.subtle && window.File?.prototype.arrayBuffer) {
  document.querySelector('#picker').hidden = false;
  report('');
  input.addEventListener('change', async () => {
    const file = input.files[0];
    if (!file) return report('');
    const mismatch = 'Stop. This file does not match ' + filename + '. Download a fresh copy from the official release.';
    // Check the known size first to bound how much memory the browser allocates.
    if (file.size !== Number(expected.dataset.bytes)) return report(mismatch, 'error');
    report('Checking SHA-256…');
    input.disabled = true;
    try {
      const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
      const hex = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
      if (hex === expected.textContent.trim()) {
        report('Checksum matches. Continue to step 2 if you trust the source.', 'match');
      } else {
        report(mismatch, 'error');
      }
    } catch {
      report('Couldn’t verify this file. Try the Terminal instructions before opening it.', 'error');
    } finally {
      input.disabled = false;
    }
  });
}
