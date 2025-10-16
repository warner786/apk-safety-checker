// script.js
const fileInput = document.getElementById('apk');
const btn = document.getElementById('checkBtn');
const result = document.getElementById('result');
const fnameEl = document.getElementById('fname');
const fsizeEl = document.getElementById('fsize');
const sha256El = document.getElementById('sha256');
const sha1El = document.getElementById('sha1');
const tipsEl = document.getElementById('tips');

function humanFileSize(bytes) {
  const thresh = 1024;
  if (Math.abs(bytes) < thresh) return bytes + ' B';
  const units = ['KB','MB','GB','TB','PB','EB','ZB','YB'];
  let u = -1;
  do {
    bytes /= thresh;
    ++u;
  } while (Math.abs(bytes) >= thresh && u < units.length - 1);
  return bytes.toFixed(2) + ' ' + units[u];
}

async function digestOf(buffer, algo) {
  try {
    const hashBuffer = await crypto.subtle.digest(algo, buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
  } catch (e) {
    return 'Not supported';
  }
}

btn.addEventListener('click', async () => {
  const file = fileInput.files[0];
  if (!file) {
    alert('Please choose an APK file first.');
    return;
  }

  result.style.display = 'none';
  fnameEl.textContent = file.name;
  fsizeEl.textContent = humanFileSize(file.size);
  sha256El.textContent = 'Calculating...';
  sha1El.textContent = 'Calculating...';
  tipsEl.textContent = '';

  const buffer = await file.arrayBuffer();

  const sha256 = await digestOf(buffer, 'SHA-256');
  const sha1 = await digestOf(buffer, 'SHA-1');

  sha256El.textContent = sha256;
  sha1El.textContent = sha1;

  tipsEl.innerHTML = `
    <strong>Quick tips:</strong>
    <ul>
      <li>Compare the SHA-256 with a trusted source before installing.</li>
      <li>If unknown, prefer official stores (Google Play).</li>
      <li>Consider scanning the APK on VirusTotal or with your antivirus.</li>
    </ul>
  `;

  result.style.display = 'block';
});
