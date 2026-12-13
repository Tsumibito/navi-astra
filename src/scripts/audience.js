// Shared consent UI. Zaraz owns the decision and its expiry, including refusals.
(() => {
  if (location.hostname !== 'navi.training' || document.getElementById('audience-choice')) return;
  const id = 'amuB', key = 'cf_consent', ink = 'var(--ds-ink,#073746)';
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
      :host{display:block;position:sticky;top:var(--nav-height,0px);z-index:10001;
        color:white;background:${ink};border-bottom:3px solid var(--ds-action,#ffb052);
        box-shadow:0 6px 16px #07374630;font:normal 16px/1.45 Arial,Helvetica,sans-serif;text-align:left}
      :host([hidden]){display:none!important}
      section{display:flex;align-items:center;justify-content:center;gap:24px;
        max-width:1100px;margin:auto;padding:16px 24px;max-height:45dvh;overflow:auto}
      a{color:inherit;text-underline-offset:3px;white-space:nowrap}
      div{display:flex;gap:12px}
      button{flex:1;min-width:132px;min-height:48px;color:${ink};background:var(--ds-action,#ffb052);
        border:0;border-radius:12px;font:inherit;font-weight:700;padding:10px 16px;cursor:pointer}
      button:hover{background:white}
      :focus-visible{outline:3px solid white;outline-offset:3px}
      a:focus-visible{outline-color:var(--ds-action,#ffb052)}
      @media(max-width:760px){section{display:grid;gap:12px;padding:14px 16px}
        button{min-width:0;padding:8px 4px;overflow-wrap:anywhere}div{gap:8px}}
      @media(max-height:480px){section{font-size:14px;padding:8px 16px;gap:8px}}
    </style><section><span>${question} <a>${info}</a></span><div><button type="button">${no}</button><button type="button">${yes}</button></div></section>`;
    root.querySelector('a').href = url;
    const change = document.createElement('button');
    change.setAttribute('aria-controls', panel.id);
    change.setAttribute('aria-expanded', 'false');
    change.type = 'button';
    change.textContent = settings;
    change.style.cssText = 'background:transparent;color:inherit;border:0;text-decoration:underline;font:inherit;cursor:pointer;min-height:44px';
    (policy?.parentElement || footer || document.body).append(change);
    const header = document.querySelector('.site-header, .navi-evo-header');
    if (header) {
      header.after(panel);
      const align = () => panel.style.setProperty('--nav-height', header.offsetHeight + 'px');
      align();
      new ResizeObserver(align).observe(header);
    } else document.body.prepend(panel);
    document.addEventListener('focusin', e => {
      if (!panel.hidden && e.target !== panel && !header?.contains(e.target) &&
          !e.target.closest('dialog') && e.target.getBoundingClientRect().top < panel.getBoundingClientRect().bottom)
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
