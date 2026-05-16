/* ═════════════════ Elysium — shared partials & behaviour ═════════════════ */

/* SVG defs reused across pages (deco corners, crest, ornaments, icons). */
const ELYSIUM_DEFS = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <symbol id="deco-corner" viewBox="0 0 80 80">
      <g stroke="currentColor" stroke-width="1" fill="none">
        <path d="M0 80 L0 24 L24 0 L80 0"/>
        <path d="M0 60 L20 60 L20 40 L40 40 L40 20 L60 20 L60 0"/>
        <path d="M0 44 L36 44 L36 8"/>
        <circle cx="40" cy="40" r="2.5" fill="currentColor" stroke="none"/>
      </g>
    </symbol>
    <symbol id="deco-corner-sm" viewBox="0 0 36 36">
      <g stroke="currentColor" stroke-width="1" fill="none">
        <path d="M0 36 L0 12 L12 0 L36 0"/>
        <path d="M0 24 L12 24 L12 12 L24 12 L24 0"/>
        <circle cx="18" cy="18" r="1.5" fill="currentColor" stroke="none"/>
      </g>
    </symbol>
    <symbol id="crest" viewBox="0 0 80 80">
      <g stroke="currentColor" stroke-width="1" fill="none">
        <path d="M40 4 L72 40 L40 76 L8 40 Z"/>
        <path d="M40 12 L66 40 L40 68 L14 40 Z"/>
        <path d="M40 4 L40 14 M40 66 L40 76"/>
        <path d="M8 40 L20 40 M60 40 L72 40"/>
      </g>
      <text x="40" y="50" text-anchor="middle"
        font-family="Cormorant Garamond, serif" font-size="30" font-weight="300"
        letter-spacing=".05em" fill="currentColor">E</text>
    </symbol>
    <symbol id="rule-orn" viewBox="0 0 36 8">
      <g stroke="currentColor" stroke-width="1" fill="none">
        <line x1="0" y1="4" x2="14" y2="4"/>
        <line x1="22" y1="4" x2="36" y2="4"/>
        <path d="M14 4 L18 0 L22 4 L18 8 Z" fill="currentColor" stroke="none"/>
      </g>
    </symbol>
    <symbol id="icon-bespoke" viewBox="0 0 48 48">
      <g stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round">
        <path d="M24 6 C18 14, 18 22, 24 28 C30 22, 30 14, 24 6 Z"/>
        <path d="M24 28 L24 42"/>
        <path d="M18 42 L30 42"/>
        <circle cx="24" cy="18" r="2"/>
      </g>
    </symbol>
    <symbol id="icon-fleet" viewBox="0 0 48 48">
      <g stroke="currentColor" stroke-width="1.2" fill="none" stroke-linejoin="round">
        <path d="M8 8 L24 4 L40 8 L40 22 C40 32, 32 40, 24 44 C16 40, 8 32, 8 22 Z"/>
        <path d="M24 12 L24 30"/>
        <path d="M18 21 L30 21"/>
      </g>
    </symbol>
    <symbol id="icon-concierge" viewBox="0 0 48 48">
      <g stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round">
        <path d="M8 36 L40 36"/>
        <path d="M10 36 C10 24, 16 18, 24 18 C32 18, 38 24, 38 36"/>
        <circle cx="24" cy="12" r="3"/>
        <path d="M24 4 L24 9"/>
      </g>
    </symbol>
    <symbol id="icon-global" viewBox="0 0 48 48">
      <g stroke="currentColor" stroke-width="1.2" fill="none">
        <circle cx="24" cy="24" r="18"/>
        <ellipse cx="24" cy="24" rx="9" ry="18"/>
        <line x1="6" y1="24" x2="42" y2="24"/>
      </g>
    </symbol>
    <symbol id="icon-key" viewBox="0 0 48 48">
      <g stroke="currentColor" stroke-width="1.2" fill="none">
        <circle cx="14" cy="24" r="8"/>
        <path d="M22 24 L42 24 L42 30 M36 24 L36 30"/>
      </g>
    </symbol>
    <symbol id="icon-route" viewBox="0 0 48 48">
      <g stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round">
        <circle cx="12" cy="12" r="3"/>
        <circle cx="36" cy="36" r="3"/>
        <path d="M12 16 C12 28, 36 20, 36 32"/>
      </g>
    </symbol>
    <symbol id="icon-champagne" viewBox="0 0 48 48">
      <g stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round">
        <path d="M16 6 L32 6 L30 22 C30 28, 26 32, 24 32 C22 32, 18 28, 18 22 Z"/>
        <path d="M24 32 L24 42"/>
        <path d="M18 42 L30 42"/>
      </g>
    </symbol>
    <symbol id="art-nouveau-frame" viewBox="0 0 100 140">
      <g stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round">
        <path d="M50 5 Q35 8, 25 18 Q15 28, 12 50 Q10 70, 12 90 Q15 112, 25 122 Q35 132, 50 135"/>
        <path d="M50 5 Q65 8, 75 18 Q85 28, 88 50 Q90 70, 88 90 Q85 112, 75 122 Q65 132, 50 135"/>
        <circle cx="50" cy="70" r="3" fill="currentColor"/>
      </g>
    </symbol>
  </defs>
</svg>`;

function navHTML(active){
  const isA = name => active === name ? 'active' : '';
  return `
<nav class="nav" id="nav" data-screen-label="Nav">
  <button class="nav-toggle" id="nav-toggle" aria-label="Open menu">
    <span></span><span></span><span></span>
  </button>
  <div class="left">
    <a class="link ${isA('fleet')}" href="fleet.html">Fleet</a>
    <a class="link ${isA('rental')}" href="rental.html">Rental</a>
    <a class="link ${isA('membership')}" href="membership.html">Membership</a>
    <a class="link ${isA('events')}" href="events.html">Events</a>
  </div>
  <a class="center" href="index.html" aria-label="Elysium home">
    <svg><use href="#crest"/></svg>
    <span class="wordmark">ELYSIUM</span>
  </a>
  <div class="right">
    <a class="link ${isA('blog')}" href="blog.html">Journal</a>
    <a class="link ${isA('about')}" href="about.html">House</a>
    <a class="link ${isA('contact')}" href="contact.html">Contact</a>
    <a class="btn-deco" href="contact.html">Reserve</a>
  </div>
</nav>

<div class="nav-drawer" id="nav-drawer" aria-hidden="true">
  <button class="nav-close" id="nav-close" aria-label="Close menu">×</button>
  <div class="drawer-inner">
    <a class="drawer-brand" href="index.html">
      <svg width="60" height="60"><use href="#crest"/></svg>
      <span>ELYSIUM</span>
    </a>
    <nav class="drawer-links">
      <a class="${isA('fleet')}" href="fleet.html">Fleet</a>
      <a class="${isA('rental')}" href="rental.html">Rental &amp; Lease</a>
      <a class="${isA('membership')}" href="membership.html">Membership</a>
      <a class="${isA('events')}" href="events.html">Events</a>
      <a class="${isA('blog')}" href="blog.html">Journal</a>
      <a class="${isA('about')}" href="about.html">The House</a>
      <a class="${isA('contact')}" href="contact.html">Contact</a>
    </nav>
    <a class="btn-solid" href="contact.html" style="margin-top:32px">Reserve a motorcar</a>
    <div class="drawer-foot">
      <a href="tel:+442070000000">+44 20 7000 0000</a>
      <span>·</span>
      <a href="mailto:concierge@elysium.co">concierge@elysium.co</a>
    </div>
  </div>
</div>`;
}

const FOOTER_HTML = `
<footer data-screen-label="Footer">
  <div class="deco-frame deco-frame--section" aria-hidden="true">
    <svg class="corner tl"><use href="#deco-corner"/></svg>
    <svg class="corner tr"><use href="#deco-corner"/></svg>
    <svg class="corner bl"><use href="#deco-corner"/></svg>
    <svg class="corner br"><use href="#deco-corner"/></svg>
  </div>
  <div class="container">
    <div class="top">
      <div class="brand">
        <div class="display">ELYSIUM</div>
        <div class="tag">Luxury Car Rentals</div>
        <p class="desc">A private house for the connoisseur driver. By appointment, in confidence, across the United Kingdom.</p>
      </div>
      <div>
        <h4>House</h4>
        <ul>
          <li><a href="about.html">Our story</a></li>
          <li><a href="membership.html">Membership</a></li>
          <li><a href="fleet.html">The fleet</a></li>
          <li><a href="rental.html">Daily rental</a></li>
          <li><a href="events.html">Events</a></li>
          <li><a href="blog.html">Journal</a></li>
        </ul>
      </div>
      <div>
        <h4>Legal</h4>
        <ul>
          <li><a href="privacy.html">Privacy policy</a></li>
          <li><a href="terms.html">Terms of hire</a></li>
          <li><a href="cookies.html">Cookies</a></li>
          <li><a href="modern-slavery.html">Modern slavery</a></li>
          <li><a href="imprint.html">Imprint &amp; company</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul>
          <li><a href="mailto:concierge@elysium.co">concierge@elysium.co</a></li>
          <li><a href="tel:+442070000000">+44 20 7000 0000</a></li>
          <li><a href="contact.html">Press &amp; partnerships</a></li>
          <li><a href="membership.html">Become a member</a></li>
        </ul>
      </div>
    </div>
    <div class="bottom">
      <span>© 2026 Elysium Motorcars Ltd. · Reg. England 14872003</span>
      <span>Drive Beyond · Arrive Elevated</span>
      <span>VAT GB 433 9921 88</span>
    </div>
  </div>
</footer>`;

function mountPartials(activeNav){
  document.body.insertAdjacentHTML('afterbegin', ELYSIUM_DEFS);
  const navHost = document.getElementById('nav-host');
  if (navHost) navHost.outerHTML = navHTML(activeNav);
  const footHost = document.getElementById('footer-host');
  if (footHost) footHost.outerHTML = FOOTER_HTML;

  // scroll style
  const nav = document.getElementById('nav');
  const updateNav = () => nav && nav.classList.toggle('scrolled', window.scrollY > 40);
  document.addEventListener('scroll', updateNav, {passive:true});
  updateNav();

  // Mobile drawer
  const drawer = document.getElementById('nav-drawer');
  const toggle = document.getElementById('nav-toggle');
  const close  = document.getElementById('nav-close');
  const openD  = () => { drawer.classList.add('open'); drawer.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; };
  const closeD = () => { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden','true'); document.body.style.overflow=''; };
  if (toggle) toggle.addEventListener('click', openD);
  if (close)  close.addEventListener('click', closeD);
  if (drawer) drawer.addEventListener('click', (e) => { if (e.target === drawer) closeD(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeD(); });
}
