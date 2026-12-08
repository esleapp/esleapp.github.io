// Eşle başka bir sitenin içine gömülürse (gizli çerçeve tuzağı) görünmez olur ve kendi adresine çıkmayı dener.
(function () {
  if (window.top === window.self) return;
  document.documentElement.style.display = 'none';
  try { window.top.location = window.location.href; } catch (e) { /* tarayıcı izin vermezse sayfa boş kalır */ }
})();
