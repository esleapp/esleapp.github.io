// Masaüstü geniş ekranda yalnız giriş ekranının iki yanını doldurur; açılışta, girişten sonra ve pencere açıkken gizlenir.
(function () {
  var y = document.getElementById('yanlar'), r = document.getElementById('root');
  var g = matchMedia('(min-width:1220px) and (min-height:620px)'), k2 = matchMedia('(prefers-color-scheme: dark)');
  function oku(a) { try { return localStorage.getItem(a); } catch (e) { return null; } }
  function girisEkrani() {
    var t = null, w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (/^(Google ile devam et|Continue with Google)$/.test(n.textContent.trim())) { t = n.parentElement; break; }
    if (!t) return false;
    // Açılış animasyonu sürerken bu bölüm dokunulmaz ya da saydamdır.
    for (var e = t; e && e !== r; e = e.parentElement) if (parseFloat(getComputedStyle(e).opacity) < 0.95) return false;
    var b = t.getBoundingClientRect(), u = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
    return !!u && (u === t || u.contains(t) || t.contains(u) || (u.closest && !!u.closest('[role=button]') && u.closest('[role=button]').contains(t)));
  }
  function bak() {
    if (!g.matches) return;
    var t = oku('tema'); document.documentElement.toggleAttribute('data-koyu', t === 'koyu' || (t !== 'acik' && k2.matches));
    var d = oku('dil') === 'en' ? 'en' : 'tr'; if (y.getAttribute('data-dil') !== d) y.setAttribute('data-dil', d);
    if (girisEkrani()) { if (y.hidden) { y.hidden = false; setTimeout(function () { y.classList.add('acik'); }, 30); } }
    else if (!y.hidden) { y.classList.remove('acik'); y.hidden = true; }
  }
  setInterval(bak, 350); bak();
})();
