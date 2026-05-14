/**
 * HIcentrik Shared Footer
 * Edit this file once — changes reflect across all pages automatically.
 * Usage: <script src="footer.js"></script> at end of <body>.
 * Self-contained: injects its own styles. Light theme. Clean URLs.
 */
(function(){
  var style = document.createElement('style');
  style.textContent = `
    #hic-footer{background:#f1f5f9;border-top:1px solid #e2e8f0;padding:5rem 0 0;font-family:'Inter',system-ui,sans-serif}
    .hic-footer-inner{max-width:1280px;margin:0 auto;padding:0 2rem}
    .hic-footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr 1fr;gap:3rem;padding-bottom:3.5rem}
    .hic-footer-brand p{color:#64748b;font-size:.875rem;line-height:1.7;max-width:240px;margin:1rem 0 1.5rem}
    .hic-footer-socials{display:flex;gap:8px}
    .hic-footer-social{width:34px;height:34px;border-radius:8px;background:#e2e8f0;border:1px solid #cbd5e1;display:flex;align-items:center;justify-content:center;color:#64748b;transition:all .2s;text-decoration:none}
    .hic-footer-social:hover{background:linear-gradient(135deg,#4F46E5,#7C3AED);border-color:transparent;color:#fff}
    .hic-footer-col-label{font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#94a3b8;font-family:'JetBrains Mono',monospace;margin-bottom:1rem}
    .hic-footer-link{display:block;color:#64748b;font-size:.875rem;text-decoration:none;padding:.28rem 0;transition:color .15s;line-height:1.5}
    .hic-footer-link:hover{color:#4F46E5}
    .hic-footer-contact-box{margin-top:1rem;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:1rem}
    .hic-footer-contact-box a{display:block;font-weight:600;font-size:.9rem;color:#4F46E5;text-decoration:none;margin-bottom:.4rem}
    .hic-footer-contact-box a:hover{color:#7C3AED}
    .hic-footer-contact-meta{font-size:.75rem;color:#94a3b8}
    .hic-footer-contact-badge{display:inline-flex;align-items:center;gap:5px;margin-top:.6rem;background:rgba(79,70,229,.08);border:1px solid rgba(79,70,229,.15);border-radius:9999px;padding:4px 10px;font-size:.72rem;font-weight:600;color:#4F46E5;font-family:'JetBrains Mono',monospace}
    .hic-footer-bottom{border-top:1px solid #e2e8f0;padding:1.5rem 0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem}
    .hic-footer-bottom p{color:#94a3b8;font-size:.8rem}
    .hic-footer-bottom-links{display:flex;gap:1.5rem}
    .hic-footer-bottom-links a{color:#94a3b8;font-size:.8rem;text-decoration:none;transition:color .15s}
    .hic-footer-bottom-links a:hover{color:#4F46E5}
    .hic-footer-made{font-family:'JetBrains Mono',monospace;font-size:.75rem;color:#94a3b8}
    .hic-footer-logo-wrap{display:inline-flex;text-decoration:none;margin-bottom:.5rem}
    @media(max-width:1024px){.hic-footer-grid{grid-template-columns:1fr 1fr;gap:2rem}}
    @media(max-width:640px){.hic-footer-grid{grid-template-columns:1fr}.hic-footer-bottom{flex-direction:column;text-align:center}.hic-footer-bottom-links{justify-content:center}.hic-footer-brand p{max-width:100%}}
  `;
  document.head.appendChild(style);

  var footer = document.createElement('footer');
  footer.id = 'hic-footer';
  footer.innerHTML = `
<div class="hic-footer-inner">
  <div class="hic-footer-grid">

    <!-- Brand -->
    <div class="hic-footer-brand">
      <a href="/" class="hic-footer-logo-wrap">
        <img src="logo-color.svg" alt="HIcentrik — AI Marketing Agency" height="30" loading="lazy" style="display:block">
      </a>
      <p>Built on Human Intelligence. Powered by AI. We help brands make wonders — from first click to loyal customer.</p>
      <div class="hic-footer-socials">
        <a href="https://twitter.com/hicentrik" class="hic-footer-social" title="Twitter / X" target="_blank" rel="noopener">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
        </a>
        <a href="https://linkedin.com/company/hicentrik" class="hic-footer-social" title="LinkedIn" target="_blank" rel="noopener">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
        </a>
        <a href="https://instagram.com/hicentrik" class="hic-footer-social" title="Instagram" target="_blank" rel="noopener">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
        </a>
        <a href="https://youtube.com/@hicentrik" class="hic-footer-social" title="YouTube" target="_blank" rel="noopener">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
        </a>
      </div>
    </div>

    <!-- Services -->
    <div>
      <div class="hic-footer-col-label">What We Do</div>
      <a href="shopify.html" class="hic-footer-link">Shopify Development</a>
      <a href="wordpress.html" class="hic-footer-link">WordPress</a>
      <a href="custom-development.html" class="hic-footer-link">Custom Development</a>
      <a href="social-media-growth.html" class="hic-footer-link">Social Media Growth</a>
      <a href="growth-hacking.html" class="hic-footer-link">Growth Hacking</a>
      <a href="seo-discoverability.html" class="hic-footer-link">SEO & Discoverability</a>
      <a href="ai-branding.html" class="hic-footer-link">AI-Powered Branding</a>
      <a href="content-strategy.html" class="hic-footer-link">Content Strategy</a>
      <a href="creative-campaigns.html" class="hic-footer-link">Creative Campaigns</a>
    </div>

    <!-- AI Services -->
    <div>
      <div class="hic-footer-col-label">AI Services</div>
      <a href="generative-ai.html" class="hic-footer-link">Generative AI for Brands</a>
      <a href="predictive-targeting.html" class="hic-footer-link">Predictive Targeting</a>
      <a href="nlp-sentiment.html" class="hic-footer-link">NLP & Sentiment Analysis</a>
      <a href="ai-visual-identity.html" class="hic-footer-link">AI Visual Identity</a>
      <a href="ai-ad-optimisation.html" class="hic-footer-link">AI Ad Optimisation</a>
      <a href="ai-agents-marketing.html" class="hic-footer-link">AI Agents for Marketing</a>
      <a href="recommendation-engines.html" class="hic-footer-link">Recommendation Engines</a>
      <div class="hic-footer-col-label" style="margin-top:1.25rem">Industries</div>
      <a href="retail-d2c.html" class="hic-footer-link">Retail & D2C</a>
      <a href="saas-tech.html" class="hic-footer-link">SaaS & Tech</a>
      <a href="healthcare.html" class="hic-footer-link">Healthcare</a>
      <a href="finance-bfsi.html" class="hic-footer-link">Finance & BFSI</a>
      <a href="real-estate.html" class="hic-footer-link">Real Estate</a>
      <a href="edtech-education.html" class="hic-footer-link">EdTech & Education</a>
      <a href="food-hospitality.html" class="hic-footer-link">Food & Hospitality</a>
      <a href="startups-scaleups.html" class="hic-footer-link">Startups & Scale-ups</a>
    </div>

    <!-- Company -->
    <div>
      <div class="hic-footer-col-label">Company</div>
      <a href="about.html" class="hic-footer-link">About Us</a>
      <a href="team.html" class="hic-footer-link">Our Team</a>
      <a href="process.html" class="hic-footer-link">Our Process</a>
      <a href="blog.html" class="hic-footer-link">Blog</a>
      <a href="careers.html" class="hic-footer-link">Careers</a>
      <a href="press.html" class="hic-footer-link">Press & Media</a>
      <div class="hic-footer-col-label" style="margin-top:1.25rem">Work</div>
      <a href="case-studies.html" class="hic-footer-link">Case Studies</a>
      <a href="portfolio.html" class="hic-footer-link">Portfolio</a>
      <a href="client-stories.html" class="hic-footer-link">Client Stories</a>
      <a href="results.html" class="hic-footer-link">Results Dashboard</a>
    </div>

    <!-- Contact -->
    <div>
      <div class="hic-footer-col-label">Get In Touch</div>
      <div class="hic-footer-contact-box">
        <a href="mailto:hello@hicentrik.com">hello@hicentrik.com</a>
        <div class="hic-footer-contact-meta">Drop us a line — we read every email.</div>
        <div class="hic-footer-contact-badge">⚡ Reply within 24 hrs</div>
      </div>
      <a href="contact.html" class="hic-footer-link" style="margin-top:1rem;font-weight:600;color:#4F46E5">Start a Project →</a>
      <a href="contact.html" class="hic-footer-link" style="font-weight:500">Book a Free Audit</a>
    </div>

  </div><!-- /grid -->

  <!-- Bottom bar -->
  <div class="hic-footer-bottom">
    <p>© 2025 HIcentrik. All rights reserved.</p>
    <div class="hic-footer-bottom-links">
      <a href="privacy.html">Privacy Policy</a>
      <a href="terms.html">Terms of Use</a>
      <a href="sitemap.html">Sitemap</a>
    </div>
    <p class="hic-footer-made">Made with 🧠 HI + 🤖 AI ✨</p>
  </div>
</div>
`;

  document.body.appendChild(footer);
})();
