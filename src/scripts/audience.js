// Shared consent UI. Zaraz owns the decision and its expiry, including refusals.
(() => {
  if (location.hostname !== 'navi.training' || document.getElementById('audience-choice')) return;
  const id = 'amuB', key = 'cf_consent';
  const copy = {
    en: ['We use essential cookies to remember your choices. With your permission, Google Analytics helps us understand which pages you visit and how often you send enquiries.', 'You can change your choice at any time in the cookie settings at the bottom of the page.', 'Accept all', 'Only necessary', 'Manage preferences', 'Save preferences', 'Privacy policy'],
    fr: ['Les cookies nécessaires permettent de mémoriser vos choix. Avec votre accord, Google Analytics nous aide à mesurer la fréquentation des pages et le nombre de demandes envoyées.', 'Vous pouvez modifier votre choix à tout moment en bas de page, dans les réglages des cookies.', 'Tout accepter', 'Nécessaires uniquement', 'Gérer mes préférences', 'Enregistrer mes choix', 'Confidentialité'],
    uk: ['Необхідні файли cookie запам’ятовують ваш вибір. З вашого дозволу Google Analytics допомагає нам дізнатися, які сторінки частіше читають і скільки заявок надсилають.', 'Ви можете будь-коли змінити свій вибір у налаштуваннях cookie внизу сторінки.', 'Прийняти всі', 'Лише необхідні', 'Налаштувати cookie', 'Зберегти вибір', 'Конфіденційність'],
    ru: ['Необходимые cookie запоминают ваш выбор. С вашего разрешения мы используем Google Analytics, чтобы узнать, какие страницы чаще читают и сколько заявок отправляют.', 'Изменить решение можно в любой момент в настройках cookie внизу страницы.', 'Принять все', 'Только необходимые', 'Настроить cookie', 'Сохранить выбор', 'Конфиденциальность'],
    de: ['Notwendige Cookies speichern Ihre Auswahl. Mit Ihrer Zustimmung messen wir mit Google Analytics, welche Seiten häufig besucht und wie viele Anfragen gesendet werden.', 'Sie können Ihre Auswahl jederzeit in den Cookie-Einstellungen am Seitenende ändern.', 'Alle akzeptieren', 'Nur notwendige', 'Einstellungen verwalten', 'Auswahl speichern', 'Datenschutz'],
  };
  const prefix = location.pathname.split('/')[1];
  const routeLanguage = prefix === 'ua' ? 'uk' : prefix;
  const pageLanguage = document.documentElement.lang.split('-')[0];
  const lang = Object.hasOwn(copy, routeLanguage) ? routeLanguage : Object.hasOwn(copy, pageLanguage) ? pageLanguage : 'en';
  const [question, note, yes, no, settings, save, info] = copy[lang];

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
      :host{display:contents}
      :host([hidden]){display:none!important}
      dialog{position:fixed;inset:0;margin:auto;box-sizing:border-box;width:min(730px,calc(100% - 32px));max-width:none;
        max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow:auto;padding:64px 50px 50px;
        border:0;border-radius:16px;background:#fff;color:#161616;box-shadow:0 12px 40px #0002;
        font:400 15px/1.48 Arial,Helvetica,sans-serif;text-align:left;color-scheme:light}
      dialog::backdrop{background:rgb(0 0 0 / 20%)}
      p{margin:0 0 20px;font:inherit;color:inherit}
      a{color:inherit;text-decoration:underline;text-underline-offset:2px}
      div{display:grid;gap:8px;max-width:230px;margin:24px auto 0}
      button{box-sizing:border-box;width:100%;min-height:48px;color:white;background:#262626;border:1px solid #262626;
        border-radius:8px;font:600 16px/1.3 Arial,Helvetica,sans-serif;padding:10px;cursor:pointer;overflow-wrap:anywhere}
      button:hover{background:#101010}
      button[data-manage]{background:white;border-color:#cbd2db;color:#404040;font-weight:400}
      button[data-manage]:hover{background:#f4f6f8}
      label{display:flex;align-items:center;gap:10px;min-height:44px;cursor:pointer}
      input{width:20px;height:20px;accent-color:#262626}
      [hidden]{display:none!important}
      :focus-visible{outline:3px solid #1261a3;outline-offset:3px}
      @media(max-width:600px),(max-height:540px){
        dialog{padding:28px 22px 24px;font-size:14px}
        p{margin-bottom:14px}
        div{margin-top:16px;max-width:100%}
      }
    </style><dialog aria-label="${settings}">
      <p>${question}</p><p>${note} <a target="_blank" rel="noopener">${info}</a></p>
      <label hidden><input type="checkbox">Google Analytics</label>
      <div>
        <button type="button" data-choice="yes" autofocus>${yes}</button>
        <button type="button" data-choice="no">${no}</button>
        <button type="button" data-manage>${settings}</button>
        <button type="button" data-choice="save" hidden>${save}</button>
      </div>
    </dialog>`;
    root.querySelector('a').href = url;
    const change = document.createElement('button');
    change.setAttribute('aria-controls', panel.id);
    change.setAttribute('aria-expanded', 'false');
    change.type = 'button';
    change.textContent = settings;
    change.style.cssText = 'background:transparent;color:inherit;border:0;text-decoration:underline;font:inherit;cursor:pointer;min-height:44px';
    (policy?.parentElement || footer || document.body).append(change);
    document.body.append(panel);
    const dialog = root.querySelector('dialog');
    const toggle = root.querySelector('input');
    const manage = root.querySelector('[data-manage]');
    function preferences(edit) {
      toggle.checked = api.getAll()[id] === true;
      toggle.parentElement.hidden = !edit;
      manage.hidden = edit;
      for (const button of root.querySelectorAll('[data-choice]'))
        button.hidden = (button.dataset.choice === 'save') !== edit;
      if (edit) toggle.focus({preventScroll:true});
    }
    function openSettings() {
      panel.hidden = false;
      preferences(false);
      change.setAttribute('aria-expanded', 'true');
      dialog.showModal();
    }
    function closeSettings() {
      dialog.close();
      panel.hidden = true;
      change.setAttribute('aria-expanded', 'false');
    }
    change.onclick = openSettings;
    manage.onclick = () => preferences(true);
    dialog.oncancel = event => {
      event.preventDefault();
      if (manage.hidden) {
        preferences(false);
        manage.focus();
      } else if (stored()) closeSettings();
    };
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
    if (!panel.hidden) openSettings();
    root.querySelectorAll('[data-choice]').forEach(button => button.onclick = () => {
      const allow = button.dataset.choice === 'save' ? toggle.checked : button.dataset.choice === 'yes';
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
