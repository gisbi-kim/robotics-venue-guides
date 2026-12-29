(() => {
  const STORAGE_KEY = 'robotics-venue-guide-language';
  const docEl = document.documentElement;

  function normalizeLang(value) {
    return value === 'en' ? 'en' : 'ko';
  }

  function applyLang(lang, updateUrl = true) {
    const next = normalizeLang(lang);
    docEl.dataset.lang = next;
    docEl.lang = next;

    const titleNode = document.querySelector('title');
    if (titleNode) {
      const nextTitle = titleNode.getAttribute(next === 'en' ? 'data-title-en' : 'data-title-ko');
      if (nextTitle) document.title = nextTitle;
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isCurrent = btn.dataset.setLang === next;
      btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    });

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {}

    if (updateUrl) {
      try {
        const url = new URL(window.location.href);
        if (next === 'en') url.searchParams.set('lang', 'en');
        else url.searchParams.delete('lang');
        history.replaceState(null, '', url);
      } catch (_) {}
    }

    syncInternalLinks(next);
  }

  function syncInternalLinks(lang) {
    document.querySelectorAll('a[data-keep-lang="true"]').forEach((link) => {
      const rawHref = link.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || /^https?:\/\//i.test(rawHref)) return;
      try {
        const basePath = rawHref.split('#')[0].split('?')[0];
        const hashPart = rawHref.includes('#') ? '#' + rawHref.split('#')[1] : '';
        const params = new URLSearchParams(rawHref.includes('?') ? rawHref.split('?')[1].split('#')[0] : '');
        if (lang === 'en') params.set('lang', 'en');
        else params.delete('lang');
        const qs = params.toString();
        link.setAttribute('href', `${basePath}${qs ? '?' + qs : ''}${hashPart}`);
      } catch (_) {}
    });
  }

  // Initial language state (matches synchronous head init)
  const initialLang = normalizeLang(docEl.dataset.lang || 'ko');
  applyLang(initialLang, false);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLang(btn.dataset.setLang, true);
    });
  });

  // Hub comparison table filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const tableRows = document.querySelectorAll('#venue-compare-table tbody tr');
  if (filterButtons.length && tableRows.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.filter || 'all';
        filterButtons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        tableRows.forEach((row) => {
          const cat = row.dataset.category;
          row.hidden = target !== 'all' && cat !== target;
        });
      });
    });
  }

  // Active TOC highlight on guide pages
  const tocLinks = Array.from(document.querySelectorAll('.toc-list a[href^="#"]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const sections = tocLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          const id = '#' + visible[0].target.id;
          tocLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === id);
          });
        }
      },
      { rootMargin: '-110px 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
})();
