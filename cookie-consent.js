/*!
 * HIcentrik Cookie Consent
 * Injects a GDPR-compliant cookie banner with Accept / Decline.
 * Stores preference in localStorage under 'hi_cookie_consent'.
 * Usage: <script src="cookie-consent.js"></script>  (already appended by nav.js)
 */
(function(){
  'use strict';

  var STORAGE_KEY = 'hi_cookie_consent';
  var existing = localStorage.getItem(STORAGE_KEY);

  // Already decided — honour it silently
  if(existing === 'accepted' || existing === 'declined') return;

  /* ── Styles ── */
  var style = document.createElement('style');
  style.textContent = [
    '#hi-cookie{',
      'position:fixed;bottom:0;left:0;right:0;z-index:99999;',
      'background:#0f172a;border-top:1px solid rgba(255,255,255,.08);',
      'padding:1.1rem 1.5rem;',
      'display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.75rem;',
      'font-family:\'Inter\',system-ui,sans-serif;font-size:.85rem;color:rgba(255,255,255,.75);',
      'transform:translateY(100%);transition:transform .35s cubic-bezier(.4,0,.2,1);',
      'box-shadow:0 -4px 32px rgba(0,0,0,.4);',
    '}',
    '#hi-cookie.hi-show{transform:translateY(0);}',
    '#hi-cookie,#hi-cookie p,#hi-cookie span{color:rgba(255,255,255,.88)!important;}',
    '#hi-cookie a{color:#a5b4fc!important;text-decoration:none;}',
    '#hi-cookie a:hover{text-decoration:underline;}',
    '#hi-cookie-btns{display:flex;gap:.6rem;flex-shrink:0;}',
    '.hi-cbtn{',
      'padding:.5rem 1.2rem;border-radius:9999px;font-size:.82rem;font-weight:600;',
      'cursor:pointer;border:none;font-family:inherit;transition:all .2s;',
    '}',
    '.hi-cbtn-accept{background:#6366F1;color:#fff;}',
    '.hi-cbtn-accept:hover{background:#4F46E5;transform:translateY(-1px);}',
    '.hi-cbtn-decline{background:transparent;color:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.18);}',
    '.hi-cbtn-decline:hover{border-color:rgba(255,255,255,.4);color:#fff;}',
    '@media(max-width:600px){',
      '#hi-cookie{flex-direction:column;align-items:flex-start;}',
      '#hi-cookie-btns{width:100%;}',
      '.hi-cbtn{flex:1;text-align:center;}',
    '}'
  ].join('');
  document.head.appendChild(style);

  /* ── Banner HTML ── */
  var banner = document.createElement('div');
  banner.id = 'hi-cookie';
  banner.setAttribute('role','dialog');
  banner.setAttribute('aria-live','polite');
  banner.setAttribute('aria-label','Cookie consent');
  banner.innerHTML =
    '<p style="margin:0;max-width:680px">'+
      '🍪 We use cookies to improve your experience and analyse site traffic. '+
      'Read our <a href="privacy.html">Privacy Policy</a>. '+
      'You can accept or decline non-essential cookies.'+
    '</p>'+
    '<div id="hi-cookie-btns">'+
      '<button class="hi-cbtn hi-cbtn-decline" id="hi-cookie-decline">Decline</button>'+
      '<button class="hi-cbtn hi-cbtn-accept" id="hi-cookie-accept">Accept Cookies</button>'+
    '</div>';

  document.body.appendChild(banner);

  // Slide in after a short delay
  requestAnimationFrame(function(){
    setTimeout(function(){ banner.classList.add('hi-show'); }, 300);
  });

  /* ── Helpers ── */
  function dismiss(choice){
    localStorage.setItem(STORAGE_KEY, choice);
    banner.style.transition = 'transform .3s cubic-bezier(.4,0,.2,1),opacity .3s';
    banner.style.opacity = '0';
    banner.style.transform = 'translateY(100%)';
    setTimeout(function(){ banner.remove(); style.remove(); }, 350);

    // Fire a custom event so analytics/tag manager can react
    try{
      window.dispatchEvent(new CustomEvent('hiCookieConsent', { detail:{ choice:choice } }));
    }catch(e){}
  }

  document.getElementById('hi-cookie-accept').addEventListener('click', function(){
    dismiss('accepted');
  });

  document.getElementById('hi-cookie-decline').addEventListener('click', function(){
    dismiss('declined');
  });

  // Keyboard: Escape = decline
  document.addEventListener('keydown', function handler(e){
    if(e.key === 'Escape'){ dismiss('declined'); document.removeEventListener('keydown', handler); }
  });

})();
