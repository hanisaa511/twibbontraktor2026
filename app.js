(() => {
  const W = 3234;
  const H = 4306;
  const canvas = document.getElementById('result');
  const ctx = canvas.getContext('2d');
  const photoInput = document.getElementById('photo-input');
  const frameInput = document.getElementById('frame-input');
  const logoInput = document.getElementById('logo-input');
  const zoom = document.getElementById('zoom');
  const zoomValue = document.getElementById('zoom-value');
  const download = document.getElementById('download');
  const reset = document.getElementById('reset-photo');
  const empty = document.getElementById('empty-state');
  const toast = document.getElementById('toast');
  let photo = null;
  let frame = null;
  let photoUrl = null;
  let frameUrl = null;
  let scale = 1;
  let baseScale = 1;
  let offsetX = 0;
  let offsetY = 0;
  let drag = null;
  let toastTimer;

  function loadImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => resolve({ img, url });
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('File gambar tidak dapat dibuka.')); };
      img.src = url;
    });
  }
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }
  function setImage(file, type) {
    if (!file) return;
    loadImage(file).then(({ img, url }) => {
      if (type === 'photo') {
        if (photoUrl) URL.revokeObjectURL(photoUrl);
        photo = img; photoUrl = url;
        baseScale = Math.max(W / img.width, H / img.height) * 0.72;
        scale = baseScale; offsetX = 0; offsetY = 0;
        zoom.value = 100; zoom.disabled = false; reset.disabled = false; download.disabled = false;
        canvas.style.display = 'block'; empty.style.display = 'none';
        render();
      } else {
        if (frameUrl) URL.revokeObjectURL(frameUrl);
        frame = img; frameUrl = url; render();
      }
    }).catch(error => showToast(error.message));
  }
  function render() {
    ctx.clearRect(0, 0, W, H);
    if (photo) {
      const s = baseScale * scale;
      const width = photo.width * s;
      const height = photo.height * s;
      ctx.save();
      // The photo sits in the large central portrait opening in the supplied frame.
      ctx.beginPath();
      ctx.moveTo(W * .059, H * .294);
      ctx.quadraticCurveTo(W * .059, H * .245, W * .115, H * .244);
      ctx.lineTo(W * .475, H * .244);
      ctx.quadraticCurveTo(W * .518, H * .244, W * .535, H * .211);
      ctx.lineTo(W * .565, H * .171);
      ctx.quadraticCurveTo(W * .577, H * .169, W * .605, H * .169);
      ctx.lineTo(W * .879, H * .169);
      ctx.quadraticCurveTo(W * .944, H * .169, W * .944, H * .231);
      ctx.lineTo(W * .944, H * .823);
      ctx.quadraticCurveTo(W * .944, H * .883, W * .881, H * .883);
      ctx.lineTo(W * .19, H * .883);
      ctx.quadraticCurveTo(W * .059, H * .883, W * .059, H * .824);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(photo, (W - width) / 2 + offsetX, (H - height) / 2 + offsetY, width, height);
      ctx.restore();
    }
    if (frame) ctx.drawImage(frame, 0, 0, W, H);
  }
  photoInput.addEventListener('change', event => setImage(event.target.files[0], 'photo'));
  frameInput.addEventListener('change', event => setImage(event.target.files[0], 'frame'));
  zoom.addEventListener('input', () => {
    scale = Number(zoom.value) / 100;
    zoomValue.value = `${zoom.value}%`;
    render();
  });
  reset.addEventListener('click', () => {
    if (!photo) return;
    scale = 1; offsetX = 0; offsetY = 0; zoom.value = 100; zoomValue.value = '100%'; render();
  });
  canvas.addEventListener('pointerdown', event => {
    if (!photo) return;
    canvas.setPointerCapture(event.pointerId);
    drag = { x: event.clientX, y: event.clientY };
  });
  canvas.addEventListener('pointermove', event => {
    if (!drag) return;
    const rect = canvas.getBoundingClientRect();
    const factor = W / rect.width;
    offsetX += (event.clientX - drag.x) * factor;
    offsetY += (event.clientY - drag.y) * factor;
    drag = { x: event.clientX, y: event.clientY };
    render();
  });
  canvas.addEventListener('pointerup', () => { drag = null; });
  canvas.addEventListener('pointercancel', () => { drag = null; });
  download.addEventListener('click', () => {
    if (!photo) return;
    render();
    canvas.toBlob(blob => {
      if (!blob) { showToast('Gagal membuat gambar. Coba gunakan foto lain.'); return; }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url; link.download = 'twibbon-traktor-pkm-p2mw-2026.png';
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  });
  logoInput.addEventListener('change', async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      const { img, url } = await loadImage(file);
      const brandLogo = document.getElementById('brand-logo');
      brandLogo.src = url; brandLogo.hidden = false;
      document.querySelector('.brand-mark').hidden = true;
    } catch (error) { showToast(error.message); }
  });
  document.getElementById('copy-caption').addEventListener('click', async () => {
    const text = document.getElementById('caption').textContent;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Caption berhasil disalin!');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById('caption'));
      const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
      showToast('Caption dipilih — salin dengan tekan lama atau Ctrl+C.');
    }
  });
  // Optional repository assets are loaded automatically when present.
  const defaultFrame = new Image();
  defaultFrame.onload = () => { frame = defaultFrame; render(); };
  defaultFrame.src = 'assets/frame.png';
  const defaultLogo = document.getElementById('brand-logo');
  defaultLogo.onload = () => { defaultLogo.hidden = false; document.querySelector('.brand-mark').hidden = true; };
  defaultLogo.onerror = () => { defaultLogo.hidden = true; };
})();
