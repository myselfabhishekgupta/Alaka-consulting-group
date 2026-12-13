/* Alaka Capital Group: cookie consent banner.
 * Google Analytics and the Meta Pixel start in a restricted, cookie-free state
 * (set up in each page's <head>). This banner asks once, remembers the answer,
 * and adds a "Cookie settings" link to the footer so the choice can be changed. */
(function () {
  'use strict';
  const KEY = 'acgConsent';
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const set = (v) => { try { localStorage.setItem(KEY, v); } catch (e) { /* ignore */ } };

  function apply(granted) {
    const v = granted ? 'granted' : 'denied';
    try { if (window.gtag) window.gtag('consent', 'update', { analytics_storage: v, ad_storage: v, ad_user_data: v, ad_personalization: v }); } catch (e) { /* ignore */ }
    try {
      if (window.fbq) {
        window.fbq('consent', granted ? 'grant' : 'revoke');
        if (granted) window.fbq('track', 'PageView');
      }
    } catch (e) { /* ignore */ }
  }

  const css = `
  .acg-consent{position:fixed;left:20px;bottom:20px;z-index:10040;width:440px;max-width:calc(100vw - 40px);background:#0B1F3A;color:#DCE3EC;border-top:3px solid var(--gold-premium,#C69A3A);box-shadow:0 18px 48px rgba(11,31,58,.35);padding:20px 22px;font:400 13.5px/1.6 var(--font-body,Inter,system-ui,sans-serif);opacity:0;translate:0 16px;transition:opacity .3s ease,translate .3s ease}
  .acg-consent.show{opacity:1;translate:0 0}
  .acg-consent b{display:block;color:#FFFFFF;font-size:15px;margin-bottom:6px}
  .acg-consent a{color:#E4C982;text-decoration:underline;text-underline-offset:2px}
  .acg-consent-btns{display:flex;gap:10px;margin-top:14px}
  .acg-consent button{flex:1;border:1px solid rgba(255,255,255,.35);background:transparent;color:#FFFFFF;font:600 13px/1 var(--font-body,Inter,sans-serif);padding:11px 14px;cursor:pointer;transition:background .2s,color .2s}
  .acg-consent button:hover{background:rgba(255,255,255,.1)}
  .acg-consent button.ok{background:var(--gold-premium,#C69A3A);border-color:var(--gold-premium,#C69A3A);color:#0B1F3A}
  .acg-consent button.ok:hover{background:#FFFFFF;border-color:#FFFFFF}
  @media (max-width:520px){.acg-consent{left:0;bottom:0;width:100%;max-width:none;padding:18px}}
  @media (prefers-reduced-motion:reduce){.acg-consent{transition:none}}
  @media print{.acg-consent{display:none}}`;

  let banner = null;
  function show() {
    if (banner) { banner.classList.add('show'); return; }
    if (!document.getElementById('acg-consent-css')) {
      const st = document.createElement('style');
      st.id = 'acg-consent-css';
      st.textContent = css;
      document.head.appendChild(st);
    }
    banner = document.createElement('div');
    banner.className = 'acg-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.setAttribute('aria-label', 'Cookie preferences');
    banner.innerHTML =
      '<b>Your privacy</b>We use cookies for analytics and to measure our advertising. They stay off unless you accept. ' +
      'See our <a href="privacy.html#s3">Privacy Policy</a>.' +
      '<div class="acg-consent-btns"><button type="button" class="no">Decline</button><button type="button" class="ok">Accept</button></div>';
    document.body.appendChild(banner);
    const choose = (granted) => {
      set(granted ? 'granted' : 'denied');
      apply(granted);
      banner.classList.remove('show');
      try { if (window.gtag && granted) window.gtag('event', 'consent_granted', { event_category: 'consent' }); } catch (e) { /* ignore */ }
    };
    banner.querySelector('.ok').addEventListener('click', () => choose(true));
    banner.querySelector('.no').addEventListener('click', () => choose(false));
    requestAnimationFrame(() => requestAnimationFrame(() => banner.classList.add('show')));
  }

  // "Cookie settings" link next to the Privacy Policy link in the footer
  const privacyLink = document.querySelector('footer a[href="privacy.html"]');
  if (privacyLink) {
    const link = document.createElement('button');
    link.type = 'button';
    link.textContent = 'Cookie settings';
    link.className = privacyLink.className;
    link.setAttribute('style', (privacyLink.getAttribute('style') || '') + ';background:none;border:none;padding:0;cursor:pointer;font-family:inherit;');
    link.addEventListener('click', show);
    link.addEventListener('mouseenter', () => { link.style.color = '#C69A3A'; });
    link.addEventListener('mouseleave', () => { link.style.color = privacyLink.style.color; });
    // Place it after the last link in the same group, with a copy of the existing separator
    const group = privacyLink.parentElement;
    const links = group.querySelectorAll('a');
    const last = links[links.length - 1];
    const sep = privacyLink.nextElementSibling && privacyLink.nextElementSibling.tagName === 'SPAN' ? privacyLink.nextElementSibling.cloneNode(true) : null;
    last.after(link);
    if (sep) link.before(sep);
  }

  const choice = get();
  if (choice === 'granted' || choice === 'denied') return;
  setTimeout(show, 1500); // after the brand intro / page entrance
})();
