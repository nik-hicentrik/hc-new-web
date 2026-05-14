/**
 * HIcentrik Shared Navigation
 * Edit this file once — changes reflect across all pages automatically.
 * Usage: <script src="nav.js"></script> anywhere in <body>.
 * Clean URLs: all hrefs use extension-less paths (handled by .htaccess).
 */
(function(){
  var style = document.createElement('style');
  style.textContent = `
    #nav{position:fixed;top:0;left:0;right:0;z-index:1000;transition:all .3s ease;background:rgba(255,255,255,.95);border-bottom:1px solid rgba(0,0,0,.08)}
    #nav.scrolled{background:rgba(255,255,255,.98);box-shadow:0 4px 24px rgba(0,0,0,.07);backdrop-filter:blur(20px)}
    .nav-inner{max-width:1380px;margin:0 auto;padding:0 2rem;display:flex;align-items:center;height:72px}
    .nav-logo{display:flex;align-items:center;text-decoration:none;flex-shrink:0;margin-right:2.5rem}
    .nav-menu{display:flex;align-items:center;flex:1}
    .nav-item{position:relative}
    .nav-item>a,.nav-item>button{display:flex;align-items:center;gap:5px;padding:8px 14px;color:rgba(15,23,42,.6);font-size:.875rem;font-weight:500;text-decoration:none;background:none;border:none;cursor:pointer;font-family:'Inter',system-ui,sans-serif;transition:color .2s;white-space:nowrap}
    .nav-item>a:hover,.nav-item>button:hover{color:#0F172A}
    .nav-item>button svg{width:12px;height:12px;transition:transform .25s;flex-shrink:0}
    .nav-item:hover>button svg{transform:rotate(180deg)}
    .nav-cta{margin-left:auto;flex-shrink:0;display:flex;align-items:center;gap:12px}
    .btn-nav{display:inline-flex;align-items:center;gap:6px;background:linear-gradient(135deg,#4F46E5,#7C3AED);border:none;border-radius:9999px;padding:10px 22px;color:#fff!important;font-weight:600;font-size:.875rem;cursor:pointer;font-family:'Inter',system-ui,sans-serif;transition:all .2s;text-decoration:none}
    .btn-nav:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(79,70,229,.35)}
    .mega-drop{position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%) translateY(-8px);opacity:0;pointer-events:none;transition:all .25s cubic-bezier(.22,1,.36,1);min-width:680px;background:#fff;border:1px solid rgba(15,23,42,.08);border-radius:16px;box-shadow:0 32px 64px rgba(15,23,42,.12),0 4px 16px rgba(15,23,42,.06);padding:1.5rem;z-index:1001}
    .mega-drop.wide{min-width:820px}
    .nav-item:hover .mega-drop{opacity:1;pointer-events:auto;transform:translateX(-50%) translateY(0)}
    .mega-drop::before{content:'';position:absolute;top:-6px;left:50%;transform:translateX(-50%);width:12px;height:12px;background:#fff;border-left:1px solid rgba(15,23,42,.08);border-top:1px solid rgba(15,23,42,.08);rotate:45deg}
    .mega-grid{display:grid;gap:0}.mega-grid-2{grid-template-columns:1fr 1fr}.mega-grid-3{grid-template-columns:1fr 1fr 1fr}
    .mega-col-label{font-size:.7rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:rgba(15,23,42,.35);font-family:'JetBrains Mono',monospace;padding:0 .75rem .6rem;border-bottom:1px solid rgba(15,23,42,.06);margin-bottom:.5rem}
    .mega-link{display:flex;align-items:flex-start;gap:10px;padding:.55rem .75rem;border-radius:8px;text-decoration:none;transition:background .15s;color:#0F172A}
    .mega-link:hover{background:rgba(79,70,229,.05)}
    .mega-link-icon{width:28px;height:28px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:.9rem;flex-shrink:0;margin-top:1px}
    .mega-link-title{font-size:.85rem;font-weight:600;color:#0F172A;line-height:1.3}
    .mega-link-desc{font-size:.75rem;color:rgba(15,23,42,.5);margin-top:1px;line-height:1.4}
    .mega-featured{background:linear-gradient(135deg,rgba(79,70,229,.05),rgba(124,58,237,.04));border:1px solid rgba(79,70,229,.12);border-radius:10px;padding:1rem;margin-top:.5rem}
    .mega-featured-label{font-size:.7rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#4F46E5;margin-bottom:.4rem;font-family:'JetBrains Mono',monospace}
    .mega-featured-text{font-size:.82rem;color:rgba(15,23,42,.55);line-height:1.5}
    .mobile-menu-btn{display:none;background:none;border:1px solid rgba(15,23,42,.12);border-radius:8px;padding:7px 10px;color:#0F172A;cursor:pointer;font-family:'Inter',system-ui,sans-serif;font-size:.875rem}
    #mobileMenu{display:none;flex-direction:column;position:fixed;top:72px;left:0;right:0;background:#fff;border-top:1px solid #e2e8f0;padding:1.5rem 2rem;gap:.5rem;z-index:999;box-shadow:0 16px 40px rgba(0,0,0,.1)}
    #mobileMenu a{padding:.6rem .75rem;border-radius:8px;color:#0f172a;font-weight:500;font-size:.9rem;text-decoration:none;display:block}
    #mobileMenu a:hover{background:#f1f5f9}
    #mobileMenu .mob-section{font-size:.68rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#94a3b8;font-family:'JetBrains Mono',monospace;padding:.5rem .75rem .2rem;margin-top:.5rem}
    @media(max-width:1024px){.nav-menu{display:none!important}.mobile-menu-btn{display:flex!important}}
    @media(max-width:600px){.btn-nav{display:none!important}}
  `;
  document.head.appendChild(style);

  var nav = document.createElement('nav');
  nav.id = 'nav';
  nav.innerHTML = `
<div class="nav-inner">
  <a href="/" class="nav-logo">
    <img src="logo-color.svg" alt="HIcentrik — AI Marketing Agency" height="34" loading="eager" style="display:block">
  </a>
  <div class="nav-menu" id="navMenu">

    <!-- What We Do -->
    <div class="nav-item">
      <button>What We Do <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="mega-drop wide" style="left:0;transform:translateX(0) translateY(-8px)">
        <div class="mega-grid mega-grid-3" style="gap:1.5rem">
          <div>
            <div class="mega-col-label">🌐 Website Development</div>
            <a href="shopify.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(150,92,36,.12)">🛒</div><div><div class="mega-link-title">Shopify</div><div class="mega-link-desc">Stores that sell, not just look good</div></div></a>
            <a href="wordpress.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(37,99,235,.12)">📰</div><div><div class="mega-link-title">WordPress</div><div class="mega-link-desc">Content-first sites built to rank</div></div></a>
            <a href="custom-development.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(124,58,237,.12)">⚡</div><div><div class="mega-link-title">Custom Development</div><div class="mega-link-desc">Bespoke builds for unique needs</div></div></a>
          </div>
          <div>
            <div class="mega-col-label">📈 Growth & Performance</div>
            <a href="social-media-growth.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(16,185,129,.12)">📱</div><div><div class="mega-link-title">Social Media Growth</div><div class="mega-link-desc">Organic & paid across all platforms</div></div></a>
            <a href="growth-hacking.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(6,182,212,.12)">🚀</div><div><div class="mega-link-title">Growth Hacking</div><div class="mega-link-desc">Experiments that compound</div></div></a>
            <a href="seo-discoverability.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(249,115,22,.12)">🔍</div><div><div class="mega-link-title">SEO & Discoverability</div><div class="mega-link-desc">Rank, reach & organic domination</div></div></a>
          </div>
          <div>
            <div class="mega-col-label">🎨 Creative & Brand</div>
            <a href="ai-branding.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(249,115,22,.12)">🎨</div><div><div class="mega-link-title">AI-Powered Branding</div><div class="mega-link-desc">Identity, visuals & brand systems</div></div></a>
            <a href="content-strategy.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(37,99,235,.12)">✍️</div><div><div class="mega-link-title">Content Strategy</div><div class="mega-link-desc">Blog, video, newsletters & more</div></div></a>
            <a href="creative-campaigns.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(124,58,237,.12)">🎬</div><div><div class="mega-link-title">Creative Campaigns</div><div class="mega-link-desc">Ideation to execution</div></div></a>
          </div>
        </div>
      </div>
    </div>

    <!-- AI Services -->
    <div class="nav-item">
      <button>AI Services <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="mega-drop wide">
        <div class="mega-grid mega-grid-2" style="gap:1.5rem">
          <div>
            <div class="mega-col-label">Core AI</div>
            <a href="generative-ai.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(37,99,235,.12)">🧠</div><div><div class="mega-link-title">Generative AI for Brands</div><div class="mega-link-desc">AI-generated content, visuals & copy</div></div></a>
            <a href="predictive-targeting.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(124,58,237,.12)">🎯</div><div><div class="mega-link-title">Predictive Targeting</div><div class="mega-link-desc">Reach the right person at the right time</div></div></a>
            <a href="nlp-sentiment.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(6,182,212,.12)">🌐</div><div><div class="mega-link-title">NLP & Sentiment Analysis</div><div class="mega-link-desc">Understand what your audience feels</div></div></a>
            <a href="ai-visual-identity.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(16,185,129,.12)">🔮</div><div><div class="mega-link-title">AI Visual Identity</div><div class="mega-link-desc">Brand aesthetics powered by diffusion models</div></div></a>
          </div>
          <div>
            <div class="mega-col-label">AI Solutions</div>
            <a href="ai-ad-optimisation.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(249,115,22,.12)">📣</div><div><div class="mega-link-title">AI Ad Optimisation</div><div class="mega-link-desc">Self-improving paid campaigns</div></div></a>
            <a href="ai-agents-marketing.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(37,99,235,.12)">🤖</div><div><div class="mega-link-title">AI Agents for Marketing</div><div class="mega-link-desc">Autonomous agents that run campaigns</div></div></a>
            <a href="recommendation-engines.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(124,58,237,.12)">📈</div><div><div class="mega-link-title">Recommendation Engines</div><div class="mega-link-desc">Personalised journeys at scale</div></div></a>
            <div class="mega-featured">
              <div class="mega-featured-label">✦ New in 2025</div>
              <div class="mega-featured-text">HIcentrik Agentic Campaigns — fully autonomous AI-run marketing loops, supervised by our human strategists.</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Industries -->
    <div class="nav-item">
      <button>Industries <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="mega-drop">
        <div class="mega-grid mega-grid-2" style="gap:.25rem">
          <a href="retail-d2c.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(249,115,22,.12)">🛍️</div><div><div class="mega-link-title">Retail & D2C</div><div class="mega-link-desc">Growth for consumer brands</div></div></a>
          <a href="saas-tech.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(37,99,235,.12)">💻</div><div><div class="mega-link-title">SaaS & Tech</div><div class="mega-link-desc">PLG & demand generation</div></div></a>
          <a href="healthcare.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(16,185,129,.12)">🏥</div><div><div class="mega-link-title">Healthcare</div><div class="mega-link-desc">Compliant, trust-building marketing</div></div></a>
          <a href="finance-bfsi.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(6,182,212,.12)">🏦</div><div><div class="mega-link-title">Finance & BFSI</div><div class="mega-link-desc">Regulated industry specialists</div></div></a>
          <a href="real-estate.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(124,58,237,.12)">🏠</div><div><div class="mega-link-title">Real Estate</div><div class="mega-link-desc">High-intent lead generation</div></div></a>
          <a href="edtech-education.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(249,115,22,.12)">🎓</div><div><div class="mega-link-title">EdTech & Education</div><div class="mega-link-desc">Student acquisition funnels</div></div></a>
          <a href="food-hospitality.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(37,99,235,.12)">🍽️</div><div><div class="mega-link-title">Food & Hospitality</div><div class="mega-link-desc">Brand-building & repeat loyalty</div></div></a>
          <a href="startups-scaleups.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(16,185,129,.12)">⚡</div><div><div class="mega-link-title">Startups & Scale-ups</div><div class="mega-link-desc">Zero to brand hero</div></div></a>
        </div>
      </div>
    </div>

    <!-- Work -->
    <div class="nav-item">
      <button>Work <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="mega-drop" style="min-width:400px">
        <div class="mega-grid mega-grid-2" style="gap:.25rem">
          <a href="case-studies.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(37,99,235,.12)">📂</div><div><div class="mega-link-title">Case Studies</div><div class="mega-link-desc">Deep-dives into real results</div></div></a>
          <a href="portfolio.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(124,58,237,.12)">🎨</div><div><div class="mega-link-title">Portfolio</div><div class="mega-link-desc">Creative work we're proud of</div></div></a>
          <a href="client-stories.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(16,185,129,.12)">💬</div><div><div class="mega-link-title">Client Stories</div><div class="mega-link-desc">Humans behind the numbers</div></div></a>
          <a href="results.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(249,115,22,.12)">📊</div><div><div class="mega-link-title">Results Dashboard</div><div class="mega-link-desc">Live metrics & outcomes</div></div></a>
        </div>
      </div>
    </div>

    <!-- Company -->
    <div class="nav-item">
      <button>Company <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="mega-drop" style="min-width:380px">
        <div class="mega-grid mega-grid-2" style="gap:.25rem">
          <a href="about.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(37,99,235,.12)">🏢</div><div><div class="mega-link-title">About Us</div><div class="mega-link-desc">The HI behind HIcentrik</div></div></a>
          <a href="team.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(124,58,237,.12)">👥</div><div><div class="mega-link-title">Our Team</div><div class="mega-link-desc">Humans who make the magic</div></div></a>
          <a href="process.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(16,185,129,.12)">🔄</div><div><div class="mega-link-title">Our Process</div><div class="mega-link-desc">How HI + AI works in practice</div></div></a>
          <a href="blog.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(249,115,22,.12)">📝</div><div><div class="mega-link-title">Blog</div><div class="mega-link-desc">Marketing + AI insights</div></div></a>
          <a href="careers.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(6,182,212,.12)">💼</div><div><div class="mega-link-title">Careers</div><div class="mega-link-desc">Join the HI+AI mission</div></div></a>
          <a href="press.html" class="mega-link"><div class="mega-link-icon" style="background:rgba(37,99,235,.12)">📰</div><div><div class="mega-link-title">Press & Media</div><div class="mega-link-desc">HIcentrik in the news</div></div></a>
        </div>
      </div>
    </div>

  </div><!-- /nav-menu -->

  <div class="nav-cta">
    <button class="mobile-menu-btn" id="mobileBtn">☰ Menu</button>
    <a href="contact.html" class="btn-nav">Let's Talk →</a>
  </div>
</div>

<!-- Mobile menu -->
<div id="mobileMenu">
  <div class="mob-section">What We Do</div>
  <a href="shopify.html">🛒 Shopify</a>
  <a href="wordpress.html">📰 WordPress</a>
  <a href="custom-development.html">⚡ Custom Development</a>
  <a href="social-media-growth.html">📱 Social Media Growth</a>
  <a href="growth-hacking.html">🚀 Growth Hacking</a>
  <a href="seo-discoverability.html">🔍 SEO & Discoverability</a>
  <a href="ai-branding.html">🎨 AI-Powered Branding</a>
  <a href="content-strategy.html">✍️ Content Strategy</a>
  <a href="creative-campaigns.html">🎬 Creative Campaigns</a>
  <div class="mob-section">AI Services</div>
  <a href="generative-ai.html">🧠 Generative AI for Brands</a>
  <a href="predictive-targeting.html">🎯 Predictive Targeting</a>
  <a href="nlp-sentiment.html">🌐 NLP & Sentiment Analysis</a>
  <a href="ai-visual-identity.html">🔮 AI Visual Identity</a>
  <a href="ai-ad-optimisation.html">📣 AI Ad Optimisation</a>
  <a href="ai-agents-marketing.html">🤖 AI Agents for Marketing</a>
  <a href="recommendation-engines.html">📈 Recommendation Engines</a>
  <div class="mob-section">Industries</div>
  <a href="retail-d2c.html">🛍️ Retail & D2C</a>
  <a href="saas-tech.html">💻 SaaS & Tech</a>
  <a href="healthcare.html">🏥 Healthcare</a>
  <a href="finance-bfsi.html">🏦 Finance & BFSI</a>
  <a href="real-estate.html">🏠 Real Estate</a>
  <a href="edtech-education.html">🎓 EdTech & Education</a>
  <a href="food-hospitality.html">🍽️ Food & Hospitality</a>
  <a href="startups-scaleups.html">⚡ Startups & Scale-ups</a>
  <div class="mob-section">Company</div>
  <a href="about.html">🏢 About Us</a>
  <a href="blog.html">📝 Blog</a>
  <a href="careers.html">💼 Careers</a>
  <a href="contact.html">📩 Contact</a>
</div>
`;

  document.body.insertBefore(nav, document.body.firstChild);

  // Scroll behaviour
  window.addEventListener('scroll', function(){
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Mobile toggle
  document.getElementById('mobileBtn').addEventListener('click', function(){
    var m = document.getElementById('mobileMenu');
    m.style.display = m.style.display === 'flex' ? 'none' : 'flex';
  });
})();


// ── Cookie Consent ────────────────────────────────────────────
(function(){
  var s = document.createElement('script');
  s.src = 'cookie-consent.js';
  s.defer = true;
  document.head.appendChild(s);
})();
