// ページの言語。上のプルダウンで選んだ言語を覚える（「まちかどバイト算数」のページと共通）。
// 日本語のページを外から開いたときだけ、選んだ言語、なければブラウザの言語に合わせる。
(function () {
  var page = document.documentElement.lang, saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var want = (saved || (navigator.languages && navigator.languages[0]) || navigator.language || 'ja').toLowerCase().slice(0, 2) === 'ja' ? 'ja' : 'en';
  var fromSite = document.referrer.indexOf(location.origin + '/') === 0;
  var nav = window.performance && performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
  if (page === 'ja' && want === 'en' && !fromSite && !(nav && nav.type === 'back_forward')) { location.replace('en.html' + location.hash); return; }
  document.addEventListener('change', function (e) {
    if (e.target.id !== 'lang-select') return;
    var o = e.target.options[e.target.selectedIndex];
    try { localStorage.setItem('lang', o.lang); } catch (err) {}
    location.href = o.value;
  });
  // 「戻る」で来たとき、プルダウンをこのページの言語に戻す
  window.addEventListener('pageshow', function () {
    var s = document.getElementById('lang-select');
    if (s) for (var i = 0; i < s.options.length; i++) if (s.options[i].lang === page) s.selectedIndex = i;
  });
})();
