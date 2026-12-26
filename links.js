// サイト全体のリンク。空文字 '' のあいだは「準備中」と表示されます。
// 公開したら URL を入れるだけで、全ページのボタンが切り替わります。
window.AKARIE_LINKS = {
  demo: '',      // 体験版（置いたら 'https://yamach0.github.io/maou/play/'）
  appstore: '',  // 魔王が起きるまで App Store
  gplay: '',     // 魔王が起きるまで Google Play
  steam: ''      // 魔王が起きるまで Steam
};
document.querySelectorAll('[data-link]').forEach(function (a) {
  var url = window.AKARIE_LINKS[a.dataset.link];
  if (url) { a.href = url; a.textContent = a.dataset.label; a.classList.remove('soon'); }
});
