// Tema düğmesi ve dil seçimi uygulamayla aynı yerde saklanır.
(function () {
  var r = document.documentElement;
  function yaz(a, b) { try { localStorage.setItem(a, b); } catch (e) { /* boş */ } }
  var b = document.querySelector('.tema');
  if (b) b.addEventListener('click', function () { var k = !r.hasAttribute('data-koyu'); r.toggleAttribute('data-koyu', k); yaz('tema', k ? 'koyu' : 'acik'); });
  document.querySelectorAll('a[data-dil]').forEach(function (a) { a.addEventListener('click', function () { yaz('dil', a.getAttribute('data-dil')); }); });
  var m = document.querySelector('.mandal a[aria-current]');
  if (m && m.parentNode.scrollWidth > m.parentNode.clientWidth) m.parentNode.scrollLeft = m.offsetLeft - 40;
})();
