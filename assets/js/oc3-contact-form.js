/* On & Company — 교육문의 폼 (2026-12, /contact/)
   · 필수값 검증 → 요약 확인 모달 → '보내기'(Web3Forms 로 chloe@ask-us.co.kr 수신) / '메일 앱으로 열기'
   · form[data-endpoint] 에 Web3Forms·Formspree 주소를 넣으면 같은 모달에서 바로 전송한다.
     (Web3Forms 는 data-access-key 도 함께 넣는다.)
   · 화면에 노출되는 문의 메일 주소는 학교 메일(onncom@yonsei.ac.kr)이다.
   · 칩(체크·라디오)은 네이티브 input 을 라벨로 감싸 두어 자바스크립트 없이도 선택된다.
*/
(function () {
  var form = document.getElementById('oc3-inquiry-form');
  if (!form) return;

  var modal = document.getElementById('oc3-inquiry-modal');
  var dialog = modal ? modal.querySelector('.oc3-inq-dialog') : null;
  var summaryEl = document.getElementById('oc3-inq-summary');
  var draftEl = document.getElementById('oc3-inq-draft');
  var mailLink = document.getElementById('oc3-inq-mail');
  var sendBtn = document.getElementById('oc3-inq-send');
  var copyBtn = document.getElementById('oc3-inq-copy');
  var modalStatus = modal ? modal.querySelector('.oc3-inq-status') : null;
  var draftBlock = modal ? modal.querySelector('.oc3-inq-draft') : null;
  var formStatus = form.querySelector('.oc3-form-status');
  var endpoint = (form.getAttribute('data-endpoint') || '').trim();
  var accessKey = (form.getAttribute('data-access-key') || '').trim();
  var mailTo = (form.getAttribute('data-mailto') || 'onncom@yonsei.ac.kr').trim();
  var lastFocus = null;

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var TITLE_IDLE = '보내기 전에 확인해 주세요';

  var LABELS = {
    topics: '관심 교육',
    org: '기관·회사명',
    name: '담당자 성함',
    email: '이메일',
    phone: '연락처',
    audience: '교육 대상',
    size: '예상 인원',
    method: '진행 방식',
    schedule: '희망 일정·장소',
    budget: '예산',
    message: '문의 내용'
  };

  var ORDER = ['topics', 'org', 'name', 'email', 'phone', 'audience', 'size', 'method', 'schedule', 'budget', 'message'];

  /* ---------- 값 모으기 ---------- */

  function checked(name) {
    var nodes = form.querySelectorAll('[name="' + name + '"]:checked');
    var out = [];
    for (var i = 0; i < nodes.length; i++) out.push(nodes[i].value);
    return out;
  }

  function single(name) {
    var el = form.elements[name];
    if (!el) return '';
    if (typeof el.value === 'string') return el.value.trim();
    return '';
  }

  function collect() {
    var data = {};
    data.topics = checked('topics');
    data.org = single('org');
    data.name = single('name');
    data.email = single('email');
    data.phone = single('phone');
    data.audience = checked('audience')[0] || '';
    data.size = checked('size')[0] || '';
    data.method = checked('method')[0] || '';
    data.schedule = single('schedule');
    data.budget = single('budget');
    data.message = single('message');
    data.consent = !!(form.elements.consent && form.elements.consent.checked);
    return data;
  }

  function display(key, data) {
    var v = data[key];
    if (key === 'topics') return Array.isArray(v) && v.length ? v.join(', ') : '';
    return v || '';
  }

  /* ---------- 검증 ---------- */

  function setError(input, errId, on) {
    var err = document.getElementById(errId);
    if (!input) return;
    if (on) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
    if (err) err.hidden = !on;
  }

  function validate() {
    var data = collect();
    var bad = null;

    if (!data.org) { setError(form.elements.org, 'oc3-org-error', true); bad = bad || form.elements.org; }
    else setError(form.elements.org, 'oc3-org-error', false);

    if (!data.name) { setError(form.elements.name, 'oc3-name-error', true); bad = bad || form.elements.name; }
    else setError(form.elements.name, 'oc3-name-error', false);

    if (!data.email || !EMAIL_RE.test(data.email)) {
      setError(form.elements.email, 'oc3-email-error', true);
      bad = bad || form.elements.email;
    } else setError(form.elements.email, 'oc3-email-error', false);

    var consent = form.elements.consent;
    if (consent && !consent.checked) { setError(consent, 'oc3-consent-error', true); bad = bad || consent; }
    else setError(consent, 'oc3-consent-error', false);

    return bad;
  }

  /* ---------- 초안 만들기 ---------- */

  function subjectOf(data) {
    var head = data.org || '교육 문의';
    return '[교육 문의] ' + head + (data.name ? ' · ' + data.name : '');
  }

  function bodyOf(data) {
    var lines = ['[온앤컴퍼니 교육 문의]', ''];
    ORDER.forEach(function (key) {
      var v = display(key, data);
      if (v) lines.push('· ' + LABELS[key] + ': ' + v);
    });
    lines.push('', '위 내용으로 문의드립니다. 회신 부탁드립니다.');
    return lines.join('\n');
  }

  function renderSummary(data) {
    summaryEl.textContent = '';
    ORDER.forEach(function (key) {
      var v = display(key, data);
      if (!v) return;
      var row = document.createElement('div');
      var dt = document.createElement('dt');
      var dd = document.createElement('dd');
      dt.textContent = LABELS[key];
      dd.textContent = v;
      row.appendChild(dt);
      row.appendChild(dd);
      summaryEl.appendChild(row);
    });
  }

  function buildDraft() {
    var data = collect();
    var subject = subjectOf(data);
    var body = bodyOf(data);
    renderSummary(data);
    draftEl.textContent = '제목: ' + subject + '\n\n' + body;
    if (mailLink) {
      mailLink.href = 'mailto:' + mailTo +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
    }
    return { data: data, subject: subject, body: body };
  }

  /* ---------- 모달 ---------- */

  function resetModalState() {
    if (!modal) return;
    var olds = modal.querySelectorAll('.oc3-inq-success');
    for (var i = 0; i < olds.length; i++) olds[i].parentNode.removeChild(olds[i]);
    var bodyEl = modal.querySelector('.oc3-inq-body');
    if (bodyEl) bodyEl.hidden = false;
    var titleEl = modal.querySelector('.oc3-inq-title');
    if (titleEl) titleEl.textContent = TITLE_IDLE;
    var subEl = modal.querySelector('.oc3-inq-sub');
    if (subEl) subEl.hidden = false;
    if (sendBtn) { sendBtn.disabled = false; sendBtn.hidden = !endpoint; }
    if (mailLink) mailLink.hidden = !!endpoint;
    if (copyBtn) copyBtn.hidden = !!endpoint;
    if (draftBlock) draftBlock.hidden = !!endpoint;
  }

  function openModal() {
    if (!modal) return;
    resetModalState();
    buildDraft();
    lastFocus = document.activeElement;
    modal.hidden = false;
    modal.removeAttribute('aria-hidden');
    document.body.classList.add('oc3-modal-open');
    if (modalStatus) modalStatus.textContent = '';
    if (dialog) dialog.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('oc3-modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- 복사 ---------- */

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copied() {
    if (modalStatus) modalStatus.textContent = '복사했습니다. 메일 앱에 붙여 넣어 주세요.';
  }

  function copyFailed() {
    if (modalStatus) modalStatus.textContent = '복사가 되지 않았습니다. 초안을 직접 선택해 복사해 주세요.';
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = draftEl ? draftEl.textContent : '';
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(copied, function () {
          if (legacyCopy(text)) copied(); else copyFailed();
        });
      } else if (legacyCopy(text)) {
        copied();
      } else {
        copyFailed();
      }
      if (draftEl) {
        var range = document.createRange();
        range.selectNodeContents(draftEl);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  }

  /* ---------- 전송 (data-endpoint 가 있을 때) ---------- */

  function send() {
    var built = buildDraft();
    /* Web3Forms 는 multipart/form-data(FormData) 전송을 받는다.
       Content-Type 을 직접 지정하지 않아 preflight(OPTIONS) 없이 전송된다. */
    var payload = new FormData();
    if (accessKey) payload.append('access_key', accessKey);
    payload.append('subject', built.subject);
    payload.append('from_name', '온앤컴퍼니 홈페이지 문의폼');
    /* 필드명은 영문으로 둔다. 한글 필드명은 Web3Forms 알림 메일에서 깨져 보인다.
       email 은 Web3Forms 가 답장 주소로 쓰는 필드명이다. */
    payload.append('Topics', built.data.topics.join(', '));
    payload.append('Organization', built.data.org);
    payload.append('Contact name', built.data.name);
    payload.append('email', built.data.email);
    payload.append('Phone', built.data.phone);
    payload.append('Audience', built.data.audience);
    payload.append('Participants', built.data.size);
    payload.append('Format', built.data.method);
    payload.append('Schedule', built.data.schedule);
    payload.append('Budget', built.data.budget);
    payload.append('Message', built.data.message);
    payload.append('botcheck', '');

    if (modalStatus) modalStatus.textContent = '보내는 중입니다…';
    if (sendBtn) sendBtn.disabled = true;

    fetch(endpoint, {
      method: 'POST',
      body: payload
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json().catch(function () { return {}; });
    }).then(function (json) {
      if (json && json.success === false) throw new Error(json.message || 'rejected');
      if (modalStatus) modalStatus.textContent = '';
      var bodyEl = modal.querySelector('.oc3-inq-body');
      if (bodyEl) bodyEl.hidden = true;
      var ok = document.createElement('p');
      ok.className = 'oc3-inq-success';
      ok.setAttribute('role', 'status');
      ok.textContent = '문의가 접수되었습니다. 영업일 1~2일 안에 회신드립니다.';
      if (bodyEl && bodyEl.parentNode) bodyEl.parentNode.insertBefore(ok, bodyEl.nextSibling);
      var titleEl = modal.querySelector('.oc3-inq-title');
      if (titleEl) titleEl.textContent = '문의를 접수했습니다';
      var subEl = modal.querySelector('.oc3-inq-sub');
      if (subEl) subEl.hidden = true;
      if (sendBtn) sendBtn.hidden = true;
      if (mailLink) mailLink.hidden = true;
      if (copyBtn) copyBtn.hidden = true;
      form.reset();
      syncChips();
    }).catch(function () {
      if (sendBtn) sendBtn.disabled = false;
      if (modalStatus) modalStatus.textContent = '전송에 실패했습니다. 메일 앱으로 보내 주시면 접수됩니다.';
      if (mailLink) mailLink.hidden = false;
      if (copyBtn) copyBtn.hidden = false;
    });
  }

  /* ---------- 칩 상태 ---------- */

  function syncChips() {
    var chips = form.querySelectorAll('.oc3-chip');
    for (var i = 0; i < chips.length; i++) {
      var input = chips[i].querySelector('input');
      chips[i].classList.toggle('is-on', !!(input && input.checked));
    }
  }

  /* ---------- 이벤트 ---------- */

  form.addEventListener('change', function (e) {
    var t = e.target;
    if (t && (t.type === 'checkbox' || t.type === 'radio')) syncChips();
    if (t === form.elements.consent) setError(t, 'oc3-consent-error', !t.checked);
    if (t === form.elements.email) setError(t, 'oc3-email-error', form.elements.email.value.trim() !== '' && !EMAIL_RE.test(form.elements.email.value.trim()));
    if (t === form.elements.org && t.value.trim()) setError(t, 'oc3-org-error', false);
    if (t === form.elements.name && t.value.trim()) setError(t, 'oc3-name-error', false);
  });

  form.addEventListener('input', function (e) {
    var t = e.target;
    if (!t) return;
    if (t === form.elements.org) setError(t, 'oc3-org-error', t.value.trim() === '');
    if (t === form.elements.name) setError(t, 'oc3-name-error', t.value.trim() === '');
    if (t === form.elements.email) setError(t, 'oc3-email-error', t.value.trim() !== '' && !EMAIL_RE.test(t.value.trim()));
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = validate();
    if (bad) {
      if (formStatus) formStatus.textContent = '표시된 항목을 확인해 주세요.';
      bad.focus();
      return;
    }
    if (formStatus) formStatus.textContent = '';
    openModal();
  });

  if (modal) {
    var closers = modal.querySelectorAll('[data-inq-close]');
    for (var i = 0; i < closers.length; i++) closers[i].addEventListener('click', closeModal);

    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') { closeModal(); return; }
      if (e.key !== 'Tab' || !dialog) return;
      var focusables = dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]');
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  if (endpoint) {
    if (sendBtn) {
      sendBtn.hidden = false;
      sendBtn.addEventListener('click', send);
    }
    if (mailLink) mailLink.hidden = true;
    if (copyBtn) copyBtn.hidden = true;
    /* 바로 전송할 때는 위 요약으로 충분하므로 초안 미리보기는 감춘다. */
    if (draftBlock) draftBlock.hidden = true;
  } else if (sendBtn) {
    sendBtn.hidden = true;
  }

  syncChips();
})();
