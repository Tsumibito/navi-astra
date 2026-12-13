// Shared consent UI. Zaraz owns the decision and its expiry, including refusals.
(() => {
  if (location.hostname !== 'navi.training' || document.getElementById('audience-choice')) return;
  const id = 'amuB', key = 'cf_consent', ink = 'var(--ds-ink,#073746)', brand = 'Navi';
  const copy = {
    en: ['May we use Google Analytics cookies to measure visits and enquiries?', 'Privacy', 'Decline', 'Allow', 'Cookie settings'],
    fr: ['Acceptez-vous les cookies Google Analytics pour mesurer les visites et les demandes ?', 'Confidentialité', 'Refuser', 'Accepter', 'Gérer les cookies'],
    uk: ['Дозволити файли cookie Google Analytics для підрахунку відвідувань і звернень?', 'Докладніше', 'Відхилити', 'Дозволити', 'Налаштування cookie'],
    ru: ['Разрешить cookie Google Analytics для подсчёта посещений и заявок?', 'Подробнее', 'Отказаться', 'Разрешить', 'Настройки cookie'],
    de: ['Dürfen wir mit Google Analytics-Cookies Besuche und Anfragen zählen?', 'Datenschutz', 'Ablehnen', 'Zulassen', 'Cookie-Einstellungen'],
  };
  const prefix = location.pathname.split('/')[1];
  const routeLanguage = prefix === 'ua' ? 'uk' : prefix;
  const pageLanguage = document.documentElement.lang.split('-')[0];
  const lang = Object.hasOwn(copy, routeLanguage) ? routeLanguage : Object.hasOwn(copy, pageLanguage) ? pageLanguage : 'en';
  const [question, info, no, yes, settings] = copy[lang];

  function mount() {
    const api = window.zaraz?.consent;
    if (document.readyState === 'loading' || !document.body || !api?.APIReady || !api.purposes?.[id] || document.getElementById('audience-choice')) return;
    const footer = document.querySelector('footer');
    const policy = footer?.querySelector('a[href*="/privacy-policy/"]');
    const url = '/' + (lang === 'uk' ? 'ua' : lang) + '/privacy-policy/';
    const panel = document.createElement('aside');
    panel.id = 'audience-choice';
    panel.lang = lang;
    panel.setAttribute('aria-label', settings);
    panel.hidden = true;
    const root = panel.attachShadow({mode:'open'});
    root.innerHTML = `<style>
      :host{position:fixed;inset:auto 8px max(6px,env(safe-area-inset-bottom));margin:auto;z-index:10001;
        display:block;max-width:740px;font:normal 14px/1.4 system-ui,sans-serif;color:${ink};text-align:left}
      :host([data-prompt]){inset:50% 12px auto;transform:translateY(-50%);max-width:440px;font-size:16px}
      :host([data-prompt]) section{display:grid;gap:16px;padding:20px;max-height:76dvh;border:2px solid currentColor;box-shadow:0 12px 64px #0004,0 0 0 100vmax #10233340}
      :host([data-prompt]) button{min-width:0;padding:8px;overflow-wrap:anywhere}
      :host([hidden]){display:none!important}
      section{display:flex;align-items:center;gap:14px;padding:14px 16px;background:#fff;border:1px solid #0002;
        border-radius:14px;box-shadow:0 3px 22px #0002;max-height:42dvh;overflow:auto}
      a{color:inherit;text-underline-offset:3px}
      div{display:flex;gap:8px}
      button{flex:1;min-height:44px;background:white;color:inherit;border:1px solid currentColor;
        border-radius:8px;font:inherit;font-weight:600;padding:6px 12px;cursor:pointer}
      button:hover{background:${ink};color:white}
      :focus-visible{outline:2px solid currentColor;outline-offset:3px}
      @media(max-width:640px){section{display:grid;gap:6px;padding:8px 10px}button{padding:5px}}
    </style><section><span><b>${brand}</b> · ${question} <a>${info}</a></span><div><button>${no}</button><button>${yes}</button></div></section>`;
    root.querySelector('a').href = url;
    const change = document.createElement('button');
    change.setAttribute('aria-controls', panel.id);
    change.setAttribute('aria-expanded', 'false');
    change.type = 'button';
    change.textContent = settings;
    change.style.cssText = 'background:transparent;color:inherit;border:0;text-decoration:underline;font:inherit;cursor:pointer;min-height:44px';
    (policy?.parentElement || footer || document.body).append(change);
    document.body.append(panel);
    // Keep the bottom of the document and keyboard-focused controls reachable.
    const spacing = document.createElement('div');
    document.body.append(spacing);
    new ResizeObserver(() => {
      spacing.style.height = panel.hidden ? '0' : panel.offsetHeight + 24 + 'px';
    }).observe(panel);
    document.addEventListener('focusin', e => {
      if (!panel.hidden && !api.modal && e.target.matches('input, textarea, select, [contenteditable=true]') && e.target.getBoundingClientRect().bottom > panel.getBoundingClientRect().top)
        e.target.scrollIntoView({block:'center'});
    });
    const buttons = root.querySelectorAll('button');
    const closeSettings = () => {
      panel.hidden = true;
      change.setAttribute('aria-expanded', 'false');
      const bounds = change.getBoundingClientRect();
      if (bounds.top < innerHeight && bounds.bottom > 0) change.focus({preventScroll:true});
    };
    change.onclick = () => {
      panel.hidden = false;
      change.setAttribute('aria-expanded', 'true');
      buttons[0].focus({preventScroll:true});
    };
    root.addEventListener('keydown', event => {
      if (event.key === 'Escape' && change.getAttribute('aria-expanded') === 'true') closeSettings();
    });
    function stored() {
      try {
        const part = document.cookie.split(/; */).find(pair => pair.startsWith(key + '='));
        return typeof JSON.parse(decodeURIComponent(part.slice(key.length+1)))[id] === 'boolean';
      } catch { return false; }
    }
    function dismissNative() {
      if (api.modal) api.modal = false;
    }
    panel.hidden = stored();
    // Highlight the first choice without locking the page or treating dismissal as consent.
    if (!panel.hidden) {
      panel.dataset.prompt = '';
      const listeners = new AbortController();
      const compact = () => {
        delete panel.dataset.prompt;
        listeners.abort();
      };
      const options = {signal:listeners.signal, passive:true};
      document.addEventListener('pointerdown', e => {
        if (!e.composedPath().includes(panel)) compact();
      }, options);
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') compact();
      }, options);
      window.addEventListener('scroll', compact, options);
      panel.addEventListener('click', compact, options);
    }
    dismissNative();
    // Some Zaraz releases open their native dialog after the API-ready event.
    requestAnimationFrame(dismissNative);
    window.addEventListener('load', dismissNative, {once:true});
    buttons.forEach((button,index) => button.onclick = () => {
      const allow = index === 1;
      const previous = api.getAll();
      const grants = Object.fromEntries(Object.keys(api.purposes).map(k => [k, allow && k === id]));
      api.set(grants);
      closeSettings();
      if (allow && !previous[id]) api.sendQueuedEvents();
      if (!allow && previous[id]) {
        for (const pair of document.cookie.split(/; */)) {
          const name = pair.split('=')[0];
          if (!/^_ga(?:_[a-zA-Z0-9]+)?$/.test(name)) continue;
          for (const domain of ['', '; Domain=' + location.hostname])
            document.cookie = name + '=; Path=/; Max-Age=0' + domain;
        }
        const reload = () => location.reload();
        fetch('/api/privacy/clear-analytics', { method:'POST', keepalive:true, signal:AbortSignal.timeout(3000) })
          .then(reload, reload);
      }
    });
  }
  document.addEventListener('zarazConsentAPIReady', mount, {once:true});
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})();
