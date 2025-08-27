document.addEventListener('DOMContentLoaded', function() {
  // ヘッダーを読み込む
  fetch('header.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('header-placeholder').innerHTML = data;
      
      // ヘッダー読み込み完了後、各種機能を初期化する
      initializeHamburgerMenu(); // 1. ハンバーガーメニューを有効化
      initializeScrollEffects(); // 2. スクロール効果を有効化 (← この行を追加)
    });

  // フッターを読み込む
  fetch('footer.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('footer-placeholder').innerHTML = data;
    });
});

// ハンバーガーメニューのイベントリスナーを設定する関数
function initializeHamburgerMenu() {
  const hamburgerIcon = document.querySelector('.hb-icon');
  const closeIcon = document.querySelector('.close-icon');
  const hamburgerMenu = document.querySelector('.hamburger-menu');
  const navLinks = document.querySelectorAll('.hamburger-menu__nav-item');

  if (hamburgerIcon) {
    hamburgerIcon.addEventListener('click', function() {
      if (hamburgerMenu) {
        hamburgerMenu.classList.add('is-active');
      }
    });
  }

  if (closeIcon) {
    closeIcon.addEventListener('click', function() {
      if (hamburgerMenu) {
        hamburgerMenu.classList.remove('is-active');
      }
    });
  }
  
  navLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      if (hamburgerMenu) {
        hamburgerMenu.classList.remove('is-active');
      }
    });
  });
}