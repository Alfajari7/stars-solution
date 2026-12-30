/* Pita "DEMO" Stars Solution. Hanya untuk demo di etalase; hapus baris <script src="../banner.js"> di versi klien. */
(function () {
  var css = '#ss-demo{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:10px;' +
    'background:#17191E;color:#F2EDE4;font:600 13px/1.3 "Plus Jakarta Sans",system-ui,sans-serif;padding:8px 12px 8px 14px;border-radius:999px;' +
    'box-shadow:0 10px 30px #0006;max-width:calc(100vw - 20px)}' +
    '#ss-demo b{color:#F2C14E;letter-spacing:.08em;font-size:11px;white-space:nowrap}' +
    '#ss-demo span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#ss-demo a{flex:none;background:#F2C14E;color:#17191E;text-decoration:none;font-weight:800;padding:7px 12px;border-radius:999px}' +
    '#ss-demo button{flex:none;background:none;border:0;color:#F2EDE4;opacity:.6;font-size:16px;cursor:pointer;padding:0 4px}' +
    '@media(max-width:520px){#ss-demo span{display:none}}' +
    'body[data-banner=atas] #ss-demo{bottom:auto;top:12px}' +
    'body[data-banner=kiri] #ss-demo{left:16px;transform:none}';
  function pasang() {
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    var d = document.createElement('div'); d.id = 'ss-demo';
    d.innerHTML = '<b>★ DEMO</b><span>Data contoh, tersimpan di browsermu saja</span>' +
      '<a href="../../#pesan">Pesan versimu</a><button aria-label="Tutup">×</button>';
    d.querySelector('button').onclick = function () { d.remove(); };
    document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
})();
