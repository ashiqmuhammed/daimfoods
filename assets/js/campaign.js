/* Daim Foods — Centralized 10-Day New Year 2027 Campaign & Expanded Scroll Animations */
(function () {
  // === CENTRAL CAMPAIGN WINDOW (CONSISTENT ACROSS ALL 4 WEBSITES) ===
  const NEW_YEAR_CAMPAIGN = {
    start: '2026-12-31T00:00:00Z',
    end:   '2027-01-10T23:59:59Z' // Automatically hides & restores original site after 10 days
  };

  const COPY = {
    en: {
      badge: 'New Year 2027',
      strip: 'Happy New Year 2027 from Daim Foods — wishing our clients and partners a prosperous year ahead!',
      kicker: 'Season Greetings • Daim Foods',
      title: 'Happy New Year 2027',
      desc: 'Wishing every family and partner a joyful, healthy, and successful 2027 — Dáim, with you every day.'
    },
    ar: {
      badge: 'عام سعيد ٢٠٢٧',
      strip: 'كل عام وأنتم بخير بمناسبة العام الجديد 2027 من دائم فودز — نتمنى لعملائنا وشركائنا عامًا حافلًا بالنجاح!',
      kicker: 'تهنئة العام الجديد • دائم فودز',
      title: 'عام جديد سعيد 2027',
      desc: 'نتمنى لجميع عملائنا وشركائنا عام 2027 سعيدًا ومليئًا بالخير والنجاح — دائم.. معك كل يوم.'
    }
  };

  function isCampaignActive() {
    const q = new URLSearchParams(window.location.search).get('ny');
    if (q === '1') return true;  // Preview active state
    if (q === '0') return false; // Preview post-campaign restored state
    const now = Date.now();
    return now >= Date.parse(NEW_YEAR_CAMPAIGN.start) && now <= Date.parse(NEW_YEAR_CAMPAIGN.end);
  }

  function renderCampaign() {
    if (!isCampaignActive()) return;
    const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
    const c = COPY[lang];

    // 1. Top Festive Announcement Strip (once, dismissible)
    if (!document.querySelector('.ny-strip') && !sessionStorage.getItem('ny_strip_closed')) {
      const strip = document.createElement('div');
      strip.className = 'ny-strip';
      strip.innerHTML = '<span class="ny-strip-badge" data-ny="badge"></span><span data-ny="strip"></span><button type="button" class="ny-strip-close" aria-label="Dismiss">&times;</button>';
      strip.querySelector('.ny-strip-close').addEventListener('click', () => {
        sessionStorage.setItem('ny_strip_closed', '1');
        strip.remove();
      });
      document.body.prepend(strip);
    }

    // 2. Homepage Dedicated New Year 2027 Banner (index.html only)
    const isHome = /\/$|index\.html$/i.test(window.location.pathname) || document.title.toLowerCase().includes('home') || document.querySelector('.hero-slider') || document.querySelector('.status-pill');
    const mainEl = document.querySelector('main');
    if (isHome && mainEl && !document.querySelector('.ny-banner')) {
      const banner = document.createElement('section');
      banner.className = 'ny-banner auto-reveal';
      banner.setAttribute('aria-label', 'Happy New Year 2027');
      const confetti = Array.from({ length: 14 }, (_, i) =>
        '<span style="inset-inline-start:' + (4 + i * 7) + '%;--dur:' + (5.5 + (i % 4) * 1.4) + 's;--delay:' + ((i % 5) * 0.7) + 's"></span>'
      ).join('');
      banner.innerHTML =
        '<svg class="ny-wave" viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true">' +
        '<path d="M0,90 C280,180 420,10 680,100 C920,180 1050,40 1200,110" fill="none" stroke="#e6c56e" stroke-width="2"/>' +
        '<path d="M0,210 C260,120 480,290 760,200 C980,130 1080,250 1200,190" fill="none" stroke="#e6c56e" stroke-width="1.5"/>' +
        '</svg>' +
        '<div class="ny-confetti" aria-hidden="true">' + confetti + '</div>' +
        '<div class="ny-inner ny-single">' +
          '<div>' +
            '<span class="ny-kicker" data-ny="kicker"></span>' +
            '<div class="ny-year">2027</div>' +
            '<h2 class="ny-title" data-ny="title"></h2>' +
            '<p class="ny-desc" data-ny="desc"></p>' +
          '</div>' +
          "" +
        '</div>';
      const firstSection = mainEl.querySelector('section');
      if (firstSection && firstSection.nextSibling) mainEl.insertBefore(banner, firstSection.nextSibling);
      else mainEl.appendChild(banner);
    }

    syncCopy();
  }

  function syncCopy() {
    const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
    const c = COPY[lang];
    document.querySelectorAll('[data-ny]').forEach((el) => {
      const k = el.getAttribute('data-ny');
      if (c[k] !== undefined) el.textContent = c[k];
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll progress bar
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.prepend(bar);
    const updateBar = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      bar.style.width = Math.min(100, (window.scrollY / max) * 100) + '%';
    };
    window.addEventListener('scroll', updateBar, { passive: true });
    updateBar();

    // 2. Render 10-day New Year 2027 Campaign
    renderCampaign();

    // Sync campaign text whenever user clicks EN / AR toggle
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => setTimeout(syncCopy, 20));
    });

    // 3. Expanded Scroll-Triggered Animations Across ALL Pages
    const targets = document.querySelectorAll('main h2, main .card, main .service-card, main .product-card, main .team-card, main .channel-card, main .info-tile, main .form-card, main .division-row, main .ny-banner, footer .footer-col');
    targets.forEach((el) => {
      if (!el.classList.contains('reveal') && !el.classList.contains('s-item')) {
        el.classList.add('auto-reveal');
      }
    });
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const autoEls = document.querySelectorAll('.auto-reveal');
    if (reduce || !('IntersectionObserver' in window)) {
      autoEls.forEach((el) => el.classList.add('in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      autoEls.forEach((el) => io.observe(el));
    }
  });
})();