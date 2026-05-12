/* ============================================================
   AOYAMA CONNECT — main.js
   Lenis 慣性スクロール + GSAP ScrollTrigger フェードイン
   dotlottie-player は Web Component なので JS 操作不要
   ============================================================ */

(() => {
  // ---------- GSAP ScrollTrigger ----------
  gsap.registerPlugin(ScrollTrigger);

  // ---------- Lenis: 慣性スクロール（GSAP ticker と連携） ----------
  const lenis = new Lenis({
    duration: 1.5,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  // debug 用に window へ公開（開発時にコンソールから lenis.scrollTo() できる）
  window.lenis = lenis;

  // Lenis のスクロールイベントで ScrollTrigger を更新
  lenis.on('scroll', ScrollTrigger.update);

  // GSAP の ticker で Lenis を駆動（独自 RAF より精度が出る）
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // 各セクション内の .fade-up を順番にフェードイン
  gsap.utils.toArray('section').forEach((section) => {
    const targets = section.querySelectorAll('.fade-up');
    if (!targets.length) return;

    gsap.to(targets, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
      },
    });
  });

  // ---------- Hero イントロ: Lottie 完了 → 各リードをふわっと順番に ----------
  const heroIntro = document.querySelectorAll('.hero-intro');
  if (heroIntro.length) {
    gsap.set(heroIntro, { opacity: 0, y: 20 });

    let played = false;
    const playIntro = () => {
      if (played) return;
      played = true;

      const tl = gsap.timeline();
      tl.to(heroIntro, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.4,
        delay: 0.5, // Lottie 完了からひと呼吸おく
      });

      // SCROLL のスクロール時フェードアウトはイントロ後に有効化
      tl.add(() => {
        const scrollIndicator = document.querySelector('#hero a[href="#about"]');
        if (scrollIndicator) {
          gsap.to(scrollIndicator, {
            opacity: 0,
            scrollTrigger: {
              trigger: '#hero',
              start: 'top top',
              end: 'bottom 80%',
              scrub: true,
            },
          });
        }
      });
    };

    const player = document.getElementById('lottie-logo');
    if (player) {
      player.addEventListener('complete', playIntro, { once: true });
    }
    // フォールバック: Lottie が再生されない/壊れている場合でも 6 秒で必ず出す
    setTimeout(playIntro, 6000);
  }

  // ---------- Contact フォーム: 送信を止めて Thank you 表示 ----------
  const form = document.getElementById('contact-form');
  const thanks = document.getElementById('form-thanks');
  if (form && thanks) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.querySelectorAll('input, textarea, button').forEach((el) => {
        el.disabled = true;
      });
      thanks.classList.remove('hidden');
    });
  }

  // ---------- アンカーリンクのスムーススクロールを Lenis に委譲 ----------
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: 0, duration: 1.6 });
    });
  });
})();
