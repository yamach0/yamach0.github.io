// Akarie のサイトの動き
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // スクロールで見えたら、ふわっと出す
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }
  // 動きを減らす設定の人には、動画を自動で流さない
  var v = document.getElementById('pv');
  if (v && reduce) { v.removeAttribute('autoplay'); v.pause(); v.controls = true; }
  // 魔王：タップすると起きて、少したつとまた寝る
  document.querySelectorAll('.talker').forEach(function (t) {
    var img = t.querySelector('img'), line = t.querySelector('.bubble > span'), asleep = img.getAttribute('src'), zzz = line.textContent, timer;
    t.addEventListener('click', function () {
      clearTimeout(timer);
      img.src = asleep.replace('.svg', '-up.svg'); line.textContent = t.dataset.say;
      t.classList.remove('cheer'); void t.offsetWidth; t.classList.add('cheer');
      timer = setTimeout(function () { img.src = asleep; line.textContent = zzz; t.classList.remove('cheer'); }, 2200);
    });
  });
  // 丘のキャラクター：タップするとジャンプ
  document.querySelectorAll('.parade img').forEach(function (p) {
    var a = p.getAttribute('src'), b = p.dataset.happy;
    p.addEventListener('click', function () {
      if (b) { p.src = b; setTimeout(function () { p.src = a; }, 1200); }
      if (p.animate && !reduce) p.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-34px) scale(1.08)' }, { transform: 'translateY(0)' }], { duration: 520, easing: 'cubic-bezier(.2,1.4,.4,1)' });
    });
  });
  // スマホの下のボタン：最初の大きいボタンが見えなくなったら出す
  var bar = document.querySelector('.sticky-cta'), top = document.querySelector('.hero .cta');
  if (bar && top && 'IntersectionObserver' in window) new IntersectionObserver(function (es) {
    bar.classList.toggle('show', !es[0].isIntersecting && es[0].boundingClientRect.top < 0);
  }).observe(top);
})();
