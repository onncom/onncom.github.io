/* On & Company — Programs page interactions (2026-12, v5 요약 카드 + 모달)
   · sticky 프로그램 트랙 탭: 스크롤 위치에 따라 활성 탭 표시
   · #common · #team · #course-07 같은 앵커로 들어오면 해당 위치로 이동
   · 카드의 '커리큘럼 보기'(또는 카드 자체)를 누르면 모달이 열리고,
     카드 안에 hidden 으로 들어 있던 상세(운영 정보 · 학습 목표 · 모듈별 타임테이블)를
     모달 본문으로 옮겨 보여 준다.
   · ESC · 닫기 버튼 · 배경 클릭으로 닫힌다.
   · #course-xx 딥링크로 들어오면 그 과정의 모달이 자동으로 열린다.
*/
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.oc3-prog-tabs a'));
  var areas = Array.prototype.slice.call(document.querySelectorAll('.oc3-prog-area'));
  var modal = document.getElementById('oc3-course-modal');

  /* ---------- sticky tabs ---------- */

  function setActive(id) {
    tabs.forEach(function (t) {
      t.classList.toggle('is-active', t.getAttribute('href') === '#' + id);
    });
  }

  if ('IntersectionObserver' in window && areas.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) setActive(e.target.id);
      });
    }, { rootMargin: '-150px 0px -62% 0px', threshold: 0 });
    areas.forEach(function (a) { io.observe(a); });
    var hashEl = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if (!hashEl || (hashEl.closest && hashEl.closest('.oc3-prog-area'))) {
      setActive(areas[0].id);
    }
  }

  function alignTo(el) {
    var bar = document.querySelector('.oc3-prog-tabs-wrap');
    var nav = document.querySelector('nav.navbar');
    var offset = (nav ? nav.getBoundingClientRect().height : 0) + 12;
    if (bar && el.closest && el.closest('.oc3-prog-area')) {
      var stickyTop = parseFloat(getComputedStyle(bar).top) || 0;
      offset = stickyTop + bar.getBoundingClientRect().height + 12;
    }
    var top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: top < 0 ? 0 : top, behavior: 'smooth' });
  }

  /* ---------- modal ---------- */

  if (modal) {
    var dialog = modal.querySelector('.oc3-modal-dialog');
    var bodyEl = modal.querySelector('.oc3-modal-body');
    var tagEl = modal.querySelector('.oc3-modal-tag');
    var titleEl = modal.querySelector('.oc3-modal-title');
    var subEl = modal.querySelector('.oc3-modal-sub');
    var closeBtn = modal.querySelector('.oc3-modal-close');
    var lastFocus = null;
    var openCard = null;

    function courseFromHash() {
      var m = /^#(course-\d+)$/.exec(location.hash || '');
      return m ? document.getElementById(m[1]) : null;
    }

    function show(card, pushHash) {
      if (!card) return;
      var detail = card.querySelector('.oc3-ccard-detail');
      var tag = card.querySelector('.oc3-ccard-tag');
      var title = card.querySelector('.oc3-ccard-title');
      var sub = card.querySelector('.oc3-ccard-sub');

      tagEl.textContent = tag ? tag.textContent : '';
      titleEl.textContent = title ? title.textContent : '';
      subEl.textContent = sub ? sub.textContent : '';
      bodyEl.innerHTML = detail ? detail.innerHTML : '';

      lastFocus = document.activeElement;
      openCard = card;
      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('oc3-modal-open');
      bodyEl.scrollTop = 0;
      if (dialog) dialog.scrollTop = 0;

      if (pushHash && history.replaceState) {
        history.replaceState(null, '', '#' + card.id);
      }
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function hide(clearHash) {
      if (modal.hidden) return;
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('oc3-modal-open');
      bodyEl.innerHTML = '';
      if (clearHash && /^#course-\d+$/.test(location.hash || '') && history.replaceState) {
        history.replaceState(null, '', location.pathname + location.search);
      }
      var back = openCard ? openCard.querySelector('[data-course-open]') : null;
      if (back && back.focus) back.focus({ preventScroll: true });
      else if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
      openCard = null;
    }

    document.addEventListener('click', function (e) {
      var closer = e.target.closest ? e.target.closest('[data-modal-close]') : null;
      if (closer && modal.contains(closer)) {
        e.preventDefault();
        hide(true);
        return;
      }
      var btn = e.target.closest ? e.target.closest('[data-course-open]') : null;
      if (btn) {
        e.preventDefault();
        show(btn.closest('.oc3-ccard'), true);
        return;
      }
      var card = e.target.closest ? e.target.closest('.oc3-ccard--summary') : null;
      if (card && !modal.contains(card)) {
        e.preventDefault();
        show(card, true);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Esc') {
        if (!modal.hidden) {
          e.preventDefault();
          hide(true);
        }
        return;
      }
      if (e.key === 'Tab' && !modal.hidden) {
        var focusables = dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('hashchange', function () {
      var card = courseFromHash();
      if (card) show(card, false);
      else if (!modal.hidden) hide(false);
    });

    document.documentElement.classList.add('oc3-modal-ready');
  }

  /* ---------- anchors ---------- */

  function goFromHash() {
    var id = decodeURIComponent((location.hash || '').replace('#', ''));
    if (!id || /^course-\d+$/.test(id)) return;
    var el = document.getElementById(id);
    if (el && el.closest && el.closest('.oc3-prog-area, .oc3-axes')) alignTo(el);
  }

  window.addEventListener('hashchange', goFromHash);

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href*="#"]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var i = href.indexOf('#');
    if (i < 0) return;
    var el = document.getElementById(href.slice(i + 1));
    if (el && el.closest && el.closest('.oc3-prog-area, .oc3-axes')) {
      e.preventDefault();
      alignTo(el);
      setActive(el.closest('.oc3-prog-area') ? el.closest('.oc3-prog-area').id : '');
      history.replaceState(null, '', '#' + href.slice(i + 1));
    }
  });

  function boot() {
    if (!location.hash) return;
    if (modal) {
      var card = courseFromHash();
      if (card) {
        var detail = card.querySelector('.oc3-ccard-detail');
        var opener = card.querySelector('[data-course-open]');
        if (detail && opener) {
          /* 딥링크로 바로 들어온 경우: 모달만 열고 배경은 그대로 둔다 */
          opener.click();
          return;
        }
      }
    }
    goFromHash();
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { setTimeout(boot, 40); });
  }
  window.addEventListener('load', function () { setTimeout(boot, 80); });
  setTimeout(boot, 150);
})();
