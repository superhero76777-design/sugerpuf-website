/* ==========================================================================
   sugerpuf — Storefront Interactivity
   Handles: Promo Countdown, Minimal Nav/Footer, Direct Payhip Checkout,
            All-5 Grid, Inside-Look Lightbox, Product Gallery & Sticky Bar,
            Accessible Carousel, FAQ Accordion, Modal Focus, and Toasts
   ========================================================================== */

(function () {
  let currentSlide = 0;
  let carouselTimer = null;
  let carouselPaused = false;
  let lastFocusedEl = null;

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hasPrice(item) {
    return typeof item.price === 'number' && !Number.isNaN(item.price);
  }

  function hasSavings(item) {
    return hasPrice(item) && typeof item.originalPrice === 'number' && item.originalPrice > item.price;
  }

  function formatMoney(amount) {
    if (typeof amount !== 'number' || Number.isNaN(amount)) return 'Price TBD';
    return `${STORE_CONFIG.currencySymbol}${Number(amount).toFixed(2).replace(/\.00$/, '')}`;
  }

  function savingsBadgeText(item) {
    if (!hasSavings(item)) return '';
    // Rule of 100: percentage off under $100, dollar amount off at $100+
    const pct = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
    const diff = item.originalPrice - item.price;
    return item.originalPrice < 100 ? `Save ${pct}%` : `Save ${formatMoney(diff)}`;
  }

  function priceRowHTML(item) {
    if (!hasPrice(item)) {
      return `<span class="price-pending">Price coming soon</span>`;
    }
    const badge = savingsBadgeText(item);
    return `
      <span class="price-current">${formatMoney(item.price)}</span>
      ${hasSavings(item) ? `<span class="price-original">${formatMoney(item.originalPrice)}</span>` : ''}
      ${badge ? `<span class="price-save">${badge}</span>` : ''}
    `;
  }

  function isPayhipLive(item) {
    return Boolean(item && item.payhipUrl && item.payhipProductId && !item.payhipProductId.startsWith('PENDING-'));
  }

  function buyLabel(item, prefix = 'Buy on Payhip') {
    return hasPrice(item) ? `${prefix} — ${formatMoney(item.price)}` : prefix;
  }

  function buyButtonHTML(item, { prefix = 'Buy on Payhip', className = 'btn btn--primary btn--sm', modalAttr = '' } = {}) {
    const label = buyLabel(item, prefix);
    if (isPayhipLive(item)) {
      return `<a href="${item.payhipUrl}" class="${className} payhip-buy-button" data-theme="none" data-product="${item.payhipProductId}">${label}</a>`;
    }
    const attr = modalAttr || `data-buy-id="${item.id}"`;
    return `<button type="button" class="${className}" ${attr}>${label}</button>`;
  }

  function trackEvent(eventName, params = {}) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  }

  function findProduct(id) {
    if (id === BUNDLE_PRODUCT.id) return BUNDLE_PRODUCT;
    return EBOOKS.find((b) => b.id === id) || null;
  }

  function findProductByPayhipId(payhipId) {
    if (BUNDLE_PRODUCT.payhipProductId === payhipId) return BUNDLE_PRODUCT;
    return EBOOKS.find((b) => b.payhipProductId === payhipId) || null;
  }

  function getActivePage() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    return path.toLowerCase();
  }

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */
  let toastTimeout;
  function showToast(message) {
    let toast = document.getElementById('sp-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'sp-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     Header, Promo Bar, Modal Shell & Footer
     ------------------------------------------------------------------------ */
  function renderChrome() {
    const active = getActivePage();
    const isHome = active === 'index.html' || active === '';

    const promoMount = document.getElementById('site-promo-bar');
    if (promoMount && STORE_CONFIG.promoBar.enabled) {
      const ctaHref = isHome ? STORE_CONFIG.promoBar.ctaHref : 'index.html#bundle';
      const countdownHTML = STORE_CONFIG.promoBar.showCountdown
        ? `<span class="countdown" id="launch-countdown" aria-label="Offer countdown">
              <span class="countdown__unit" id="cd-days">02d</span>
              <span class="countdown__unit" id="cd-hours">14h</span>
              <span class="countdown__unit" id="cd-mins">32m</span>
              <span class="countdown__unit" id="cd-secs">45s</span>
            </span>`
        : '';
      promoMount.innerHTML = `
        <div class="promo-bar" role="region" aria-label="Bundle promotion">
          <div class="promo-bar__inner">
            <span class="promo-bar__badge">${STORE_CONFIG.promoBar.badge}</span>
            <span>${STORE_CONFIG.promoBar.text}</span>
            ${countdownHTML}
            <a class="promo-bar__cta" href="${ctaHref}">${STORE_CONFIG.promoBar.ctaText}</a>
          </div>
        </div>
      `;
    }

    const headerMount = document.getElementById('site-header');
    if (headerMount) {
      const prefix = isHome ? '' : 'index.html';
      const links = [
        { href: `${prefix}#ebooks`, label: 'Ebooks' },
        { href: `${prefix}#inside-look`, label: 'Inside look' },
        { href: `${prefix}#reviews`, label: 'Reviews' },
        { href: `${prefix}#faq`, label: 'FAQ' }
      ];
      headerMount.innerHTML = `
        <header class="site-header">
          <div class="container site-header__inner">
            <a href="index.html" class="brand-logo" aria-label="sugerpuf home">
              ${STORE_CONFIG.name}<span class="brand-logo__dot" aria-hidden="true"></span>
            </a>
            <nav class="site-nav" id="site-nav" aria-label="Main navigation">
              ${links
                .map((link) => `<a href="${link.href}" class="site-nav__link">${link.label}</a>`)
                .join('')}
            </nav>
            <div class="header-actions">
              <a href="${prefix}#bundle" class="btn btn--primary btn--sm">Get the bundle</a>
              <button class="mobile-menu-btn" id="mobile-menu-btn" type="button" aria-label="Toggle menu" aria-expanded="false" aria-controls="site-nav">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <line x1="3" y1="7" x2="21" y2="7"></line>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="17" x2="21" y2="17"></line>
                </svg>
              </button>
            </div>
          </div>
        </header>
      `;
    }

    const footerMount = document.getElementById('site-footer');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer__grid">
              <div class="footer__brand">
                <a href="index.html" class="brand-logo">${STORE_CONFIG.name}<span class="brand-logo__dot" aria-hidden="true"></span></a>
                <p>Five digital dessert recipe ebooks with 200 tested recipes, delivered as instant printable PDFs through Payhip.</p>
              </div>
              <div>
                <div class="footer__heading">Browse</div>
                <ul class="footer__links">
                  <li><a href="index.html#ebooks">All 5 ebooks</a></li>
                  <li><a href="index.html#inside-look">Inside the pages</a></li>
                  <li><a href="recipes.html">Sample recipes</a></li>
                  <li><a href="faq.html">FAQ</a></li>
                </ul>
              </div>
              <div>
                <div class="footer__heading">Checkout</div>
                <div class="footer__payhip-card">
                  <strong>Secure Payhip checkout</strong>
                  <p>One-time purchase with instant encrypted PDF delivery right after payment.</p>
                </div>
              </div>
            </div>
            <div class="footer__bottom">
              <span>&copy; 2026 ${STORE_CONFIG.name}. All rights reserved.</span>
              <span>Digital PDF Recipe Ebooks</span>
            </div>
          </div>
        </footer>
      `;
    }

    if (!document.getElementById('sp-modal')) {
      const shell = document.createElement('div');
      shell.innerHTML = `
        <div class="modal-overlay" id="sp-modal" role="dialog" aria-modal="true" aria-hidden="true">
          <div class="modal-dialog" id="sp-modal-dialog" tabindex="-1">
            <button class="modal-close" id="sp-modal-close" type="button" aria-label="Close preview">&times;</button>
            <div id="sp-modal-content"></div>
          </div>
        </div>
      `;
      document.body.appendChild(shell);
    }

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('site-nav');
    mobileBtn?.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    nav?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        mobileBtn?.setAttribute('aria-expanded', 'false');
      });
    });

    document.getElementById('sp-modal-close')?.addEventListener('click', closeModal);
    document.getElementById('sp-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'sp-modal') closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    // Track Payhip Buy button clicks in GA4 (begin_checkout)
    document.addEventListener('click', (e) => {
      const buyLink = e.target.closest('.payhip-buy-button');
      if (!buyLink) return;
      const product = findProductByPayhipId(buyLink.dataset.product);
      if (!product) return;
      trackEvent('begin_checkout', {
        currency: 'USD',
        value: hasPrice(product) ? product.price : undefined,
        items: [
          {
            item_id: product.payhipProductId,
            item_name: product.title,
            price: hasPrice(product) ? product.price : undefined,
            quantity: 1
          }
        ]
      });
    });
  }

  /* ------------------------------------------------------------------------
     Countdown Timer
     ------------------------------------------------------------------------ */
  function initCountdown() {
    const elDays = document.getElementById('cd-days');
    if (!elDays) return;

    let targetTime;
    if (STORE_CONFIG.promoBar.endDate) {
      targetTime = new Date(STORE_CONFIG.promoBar.endDate).getTime();
    } else {
      const storageKey = 'sugerpuf_demo_timer_end';
      const stored = Number(sessionStorage.getItem(storageKey));
      if (stored && stored > Date.now() + 60000) {
        targetTime = stored;
      } else {
        targetTime = Date.now() + (2 * 86400 + 14 * 3600 + 32 * 60 + 45) * 1000;
        sessionStorage.setItem(storageKey, String(targetTime));
      }
    }

    function tick() {
      const diff = Math.max(0, targetTime - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);

      document.getElementById('cd-days').textContent = `${String(d).padStart(2, '0')}d`;
      document.getElementById('cd-hours').textContent = `${String(h).padStart(2, '0')}h`;
      document.getElementById('cd-mins').textContent = `${String(m).padStart(2, '0')}m`;
      document.getElementById('cd-secs').textContent = `${String(s).padStart(2, '0')}s`;
    }

    tick();
    if (!prefersReducedMotion()) {
      setInterval(tick, 1000);
    }
  }

  /* ------------------------------------------------------------------------
     Direct Payhip Checkout
     ------------------------------------------------------------------------ */
  function triggerPayhipCheckout(productId) {
    const product = findProduct(productId);
    if (!product) return;

    if (!isPayhipLive(product)) {
      showToast(`Payhip link pending for "${product.title}"`);
      openPayhipDemoModal(product);
      return;
    }

    window.open(product.payhipUrl, '_blank', 'noopener,noreferrer');
  }

  /* ------------------------------------------------------------------------
     Modal with Focus Return
     ------------------------------------------------------------------------ */
  function openModal(html) {
    const modal = document.getElementById('sp-modal');
    const content = document.getElementById('sp-modal-content');
    const closeBtn = document.getElementById('sp-modal-close');
    if (!modal || !content) return;
    lastFocusedEl = document.activeElement;
    content.innerHTML = html;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
    closeBtn?.focus();
  }

  function closeModal() {
    const modal = document.getElementById('sp-modal');
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function openImageLightbox(preview) {
    trackEvent('preview_page', { book_title: preview.book, caption: preview.caption });
    openModal(`
      <div class="lightbox-body">
        <img src="${preview.src}" alt="${preview.book}: ${preview.caption}" class="lightbox-img">
        <div class="lightbox-caption">
          <strong>${preview.book}</strong>
          <span>${preview.caption}</span>
        </div>
      </div>
    `);
  }

  function openEbookPreview(ebookId) {
    const book = EBOOKS.find((b) => b.id === ebookId);
    if (!book) return;
    openModal(`
      <img src="${book.image}" alt="${book.title}" class="modal-hero-img">
      <div class="modal-body">
        <h2>${book.title}</h2>
        <p>${book.description}</p>
        <div class="modal-meta">
          <span class="meta-chip">${book.recipesCount} recipes</span>
          <span class="meta-chip">${book.pagesCount} pages</span>
          <span class="meta-chip">Instant PDF</span>
        </div>
        <div class="modal-section-title">Table of contents</div>
        <ul class="chapter-list">
          ${book.chapters
            .map((ch) => `<li><strong>${ch.name}</strong><span>${ch.count}</span></li>`)
            .join('')}
        </ul>
        <div class="modal-cta-bar">
          <div class="price-inline">${priceRowHTML(book)}</div>
          <div class="modal-cta-bar__buttons">
            <a href="product.html?id=${encodeURIComponent(book.id)}" class="btn btn--soft btn--sm">All 5 previews</a>
            ${buyButtonHTML(book, { modalAttr: `data-modal-buy="${book.id}"` })}
          </div>
        </div>
      </div>
    `);

    document.querySelector('[data-modal-buy]')?.addEventListener('click', () => {
      triggerPayhipCheckout(book.id);
    });
  }

  function openRecipeModal(recipeId) {
    const recipe = FREE_RECIPES.find((r) => r.id === recipeId);
    if (!recipe) return;
    trackEvent('view_recipe', { recipe_id: recipe.id, recipe_title: recipe.title });
    const paired = EBOOKS.find((b) => b.id === recipe.pairedEbookId);

    openModal(`
      <img src="${recipe.image}" alt="${recipe.title}" class="modal-hero-img">
      <div class="modal-body">
        <h2>${recipe.title}</h2>
        <p>${recipe.summary}</p>
        <div class="modal-meta">
          <span class="meta-chip">Prep: ${recipe.prepTime}</span>
          <span class="meta-chip">Chill: ${recipe.chillTime}</span>
          <span class="meta-chip">Makes: ${recipe.servings}</span>
        </div>
        <div class="modal-grid">
          <div>
            <div class="modal-section-title">Ingredients</div>
            <ul class="ingredient-list">
              ${recipe.ingredients.map((item) => `<li>${item}</li>`).join('')}
            </ul>
          </div>
          <div>
            <div class="modal-section-title">Steps</div>
            <ol class="steps-list">
              ${recipe.steps.map((step) => `<li>${step}</li>`).join('')}
            </ol>
          </div>
        </div>
        ${
          paired
            ? `<div class="modal-cta-bar">
                <div>
                  <div class="small-label">From the ebook</div>
                  <strong class="modal-paired-title">${paired.title}${hasPrice(paired) ? ` (${formatMoney(paired.price)})` : ''}</strong>
                </div>
                <div class="modal-cta-bar__buttons">
                  <a href="product.html?id=${encodeURIComponent(paired.id)}" class="btn btn--soft btn--sm">Preview pages</a>
                  ${buyButtonHTML(paired, { modalAttr: `data-modal-buy-paired="${paired.id}"` })}
                </div>
              </div>`
            : ''
        }
      </div>
    `);

    document.querySelector('[data-modal-buy-paired]')?.addEventListener('click', () => {
      triggerPayhipCheckout(paired.id);
    });
  }

  function openPayhipDemoModal(product) {
    openModal(`
      <div class="modal-body" style="text-align:center; padding-top:40px;">
        <h2>Payhip link not connected yet</h2>
        <p style="max-width:460px; margin:12px auto 22px;">
          Selected: <strong>${product.title}${hasPrice(product) ? ` (${formatMoney(product.price)})` : ''}</strong>.
          Once you share your prices and Payhip checkout links, this button will redirect straight to checkout.
        </p>
        <button type="button" class="btn btn--primary btn--sm" id="demo-modal-ok">Close preview</button>
      </div>
    `);
    document.getElementById('demo-modal-ok')?.addEventListener('click', closeModal);
  }

  /* ------------------------------------------------------------------------
     Inside Look Preview Strip (index.html)
     ------------------------------------------------------------------------ */
  function initInsidePreviews() {
    const grid = document.getElementById('inside-preview-grid');
    if (!grid || typeof INSIDE_PREVIEWS === 'undefined') return;

    grid.innerHTML = INSIDE_PREVIEWS.map(
      (item, idx) => `
      <button type="button" class="inside-card" data-inside-idx="${idx}" aria-label="Zoom preview of ${item.book}: ${item.caption}">
        <div class="inside-card__frame">
          <img src="${item.src}" alt="${item.book}: ${item.caption}" loading="lazy">
        </div>
        <div class="inside-card__meta">
          <strong>${item.book}</strong>
          <span>${item.caption}</span>
        </div>
      </button>
    `
    ).join('');

    grid.querySelectorAll('[data-inside-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preview = INSIDE_PREVIEWS[Number(btn.dataset.insideIdx)];
        if (preview) openImageLightbox(preview);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Ebook Cards, Filters & Bundle Comparison Pricing
     ------------------------------------------------------------------------ */
  function ebookCardHTML(book) {
    const productHref = `product.html?id=${encodeURIComponent(book.id)}`;
    return `
      <article class="ebook-card" data-category="${book.category}">
        <div class="ebook-card__media">
          <a href="${productHref}" class="ebook-card__media-link" aria-label="Preview ${book.title}">
            <img src="${book.image}" alt="${book.title}" loading="lazy">
          </a>
          <span class="ebook-card__badge">${book.badge}</span>
        </div>
        <div class="ebook-card__body">
          <div class="ebook-card__meta">${book.recipesCount} recipes, ${book.pagesCount} pages, PDF</div>
          <h3 class="ebook-card__title"><a href="${productHref}">${book.title}</a></h3>
          <p class="ebook-card__desc">${book.description}</p>
          <div class="ebook-card__price-row">
            ${priceRowHTML(book)}
          </div>
          <div class="ebook-card__actions">
            ${buyButtonHTML(book)}
            <div class="ebook-card__links">
              <a href="${productHref}" class="text-link">Preview pages</a>
              <button type="button" class="text-link text-link--muted" data-peek-id="${book.id}">Chapters</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductButtons(root) {
    root.querySelectorAll('[data-buy-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        triggerPayhipCheckout(btn.dataset.buyId);
      });
    });
    root.querySelectorAll('[data-peek-id]').forEach((btn) => {
      btn.addEventListener('click', () => openEbookPreview(btn.dataset.peekId));
    });
  }

  function initEbooksGrids() {
    const allGrid = document.getElementById('all-ebooks-grid');
    if (allGrid) {
      allGrid.innerHTML = EBOOKS.map(ebookCardHTML).join('');
      bindProductButtons(allGrid);
    }

    const featuredGrid = document.getElementById('featured-ebooks-grid');
    if (featuredGrid) {
      featuredGrid.innerHTML = EBOOKS.slice(0, 3).map(ebookCardHTML).join('');
      bindProductButtons(featuredGrid);
    }

    const catalogGrid = document.getElementById('catalog-ebooks-grid');
    if (catalogGrid) {
      function renderCatalog(filter) {
        const list = filter === 'all' ? EBOOKS : EBOOKS.filter((b) => b.category === filter);
        const upcomingCard =
          filter === 'all'
            ? `<div class="ebook-card ebook-card--upcoming">
                <h3>More editions coming</h3>
                <p>New seasonal dessert PDFs will appear here once released.</p>
              </div>`
            : '';
        catalogGrid.innerHTML = list.map(ebookCardHTML).join('') + upcomingCard;
        bindProductButtons(catalogGrid);
      }

      renderCatalog('all');

      document.querySelectorAll('.filter-pill[data-filter]').forEach((pill) => {
        pill.addEventListener('click', () => {
          document.querySelectorAll('.filter-pill[data-filter]').forEach((p) => {
            p.classList.remove('is-active');
            p.setAttribute('aria-selected', 'false');
          });
          pill.classList.add('is-active');
          pill.setAttribute('aria-selected', 'true');
          renderCatalog(pill.dataset.filter);
        });
      });
    }

    const pricedBooks = EBOOKS.filter(hasPrice);
    const singleHint = document.getElementById('single-price-hint');
    if (singleHint && pricedBooks.length) {
      const min = Math.min(...pricedBooks.map((b) => b.price));
      const max = Math.max(...pricedBooks.map((b) => b.price));
      singleHint.innerHTML = `<span class="price-current">${min === max ? formatMoney(min) : `${formatMoney(min)}–${formatMoney(max)}`}</span>`;
    }

    document.querySelectorAll('#home-bundle-price, #catalog-bundle-price').forEach((el) => {
      if (hasPrice(BUNDLE_PRODUCT)) {
        el.innerHTML = priceRowHTML(BUNDLE_PRODUCT);
      }
    });

    document.querySelectorAll('[data-bundle-buy]').forEach((btn) => {
      const label = buyLabel(BUNDLE_PRODUCT, 'Get the 5-book bundle');
      if (isPayhipLive(BUNDLE_PRODUCT)) {
        const link = document.createElement('a');
        link.href = BUNDLE_PRODUCT.payhipUrl;
        link.className = `${btn.className} payhip-buy-button`;
        link.dataset.theme = 'none';
        link.dataset.product = BUNDLE_PRODUCT.payhipProductId;
        link.textContent = label;
        btn.replaceWith(link);
      } else {
        btn.textContent = label;
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          triggerPayhipCheckout(BUNDLE_PRODUCT.id);
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Dedicated Product Page (product.html?id=...)
     ------------------------------------------------------------------------ */
  function initProductPage() {
    const mount = document.getElementById('product-page-mount');
    if (!mount) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const product = id ? findProduct(id) : null;

    if (!product) {
      mount.innerHTML = `
        <section class="product-not-found">
          <h1>Ebook not found</h1>
          <p style="margin:12px 0 26px;">We could not find that ebook in the current sugerpuf library.</p>
          <a href="index.html#ebooks" class="btn btn--primary">Browse all 5 ebooks</a>
        </section>
      `;
      return;
    }

    const isBundle = product.id === BUNDLE_PRODUCT.id;
    const gallery = Array.isArray(product.gallery) && product.gallery.length ? product.gallery : [product.image];
    document.title = `${product.title} — sugerpuf`;
    trackEvent('view_item', {
      currency: 'USD',
      value: hasPrice(product) ? product.price : undefined,
      items: [
        {
          item_id: product.payhipProductId,
          item_name: product.title,
          price: hasPrice(product) ? product.price : undefined
        }
      ]
    });

    const chapters = isBundle
      ? EBOOKS.map((b) => ({ name: b.title, count: `${b.recipesCount} recipes, ${b.pagesCount} pages` }))
      : product.chapters;

    const relatedBooks = EBOOKS.filter((b) => b.id !== product.id).slice(0, 3);

    function isPageSpread(src) {
      return /mockup-[34]\./i.test(src);
    }

    mount.innerHTML = `
      <section class="product-page-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="index.html">Home</a>
            <span aria-hidden="true">/</span>
            <a href="index.html#ebooks">Ebooks</a>
            <span aria-hidden="true">/</span>
            <span class="breadcrumb__current">${product.title}</span>
          </nav>

          <div class="product-showcase">
            <div class="product-gallery">
              <div class="product-gallery__frame ${isPageSpread(gallery[0]) ? 'is-page-spread' : ''}" id="product-gallery-frame">
                <button type="button" class="product-gallery__zoom-btn" id="product-zoom-btn" aria-label="Open full-size image of ${product.title}">
                  <img id="product-main-image" src="${gallery[0]}" alt="${product.title}">
                  <span class="product-gallery__zoom-hint" aria-hidden="true">Click to enlarge</span>
                </button>
                <span class="product-gallery__badge">${isBundle ? 'Best value bundle' : product.badge}</span>
              </div>
              ${
                gallery.length > 1
                  ? `<div class="product-thumbs" aria-label="Preview images">
                      ${gallery
                        .map(
                          (src, i) => `
                        <button type="button" class="product-thumb ${i === 0 ? 'is-active' : ''}" data-thumb-src="${src}" aria-label="View preview image ${i + 1}">
                          <img src="${src}" alt="${product.title} preview ${i + 1}" loading="lazy">
                        </button>`
                        )
                        .join('')}
                    </div>`
                  : ''
              }
            </div>

            <div class="product-info">
              <h1>${product.title}</h1>
              <div class="product-info__subtitle">${product.subtitle}</div>

              <div class="product-info__price-box">
                ${priceRowHTML(product)}
              </div>

              <p class="product-info__desc">${product.description}</p>

              <div class="product-specs">
                <div class="product-spec">
                  <span>Recipes</span>
                  <strong>${product.recipesCount} tested recipes</strong>
                </div>
                <div class="product-spec">
                  <span>Length</span>
                  <strong>${product.pagesCount} digital pages</strong>
                </div>
                <div class="product-spec">
                  <span>Format</span>
                  <strong>${isBundle ? '5 high-res PDFs' : 'Printable PDF ebook'}</strong>
                </div>
                <div class="product-spec">
                  <span>Delivery</span>
                  <strong>Instant via Payhip</strong>
                </div>
              </div>

              <div class="product-info__actions">
                ${buyButtonHTML(product, { className: 'btn btn--primary btn--full' })}
              </div>
              <p class="product-payhip-note">One-time purchase. Your download link opens right after Payhip checkout.</p>

              <ul class="product-highlights">
                <li>Clear numbered steps with exact prep and chill or bake times</li>
                <li>Reads cleanly on phones, tablets, laptops, and home printers</li>
                <li>Keep your downloaded PDF files with no subscription</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--blush">
        <div class="container product-details-grid">
          <div class="detail-panel">
            <h2>${isBundle ? 'Included ebooks' : 'Table of contents'}</h2>
            <p class="detail-panel__sub">
              ${isBundle ? 'All five launch editions in one discounted download.' : 'Organized into clear chapters so you can jump straight to a recipe.'}
            </p>
            <ul class="chapter-list">
              ${chapters
                .map((ch) => `<li><strong>${ch.name}</strong><span>${ch.count}</span></li>`)
                .join('')}
            </ul>
          </div>

          <div class="detail-panel">
            <h2>What you receive</h2>
            <ul class="compare-list">
              <li>Instant download link on screen and by email after Payhip checkout</li>
              <li>High-resolution PDF formatted for phone, tablet, and print</li>
              <li>Practical ingredient measurements, storage notes, and swap tips</li>
              <li>One-time payment with lifetime file access</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header section-header--left">
            <h2>More from the collection</h2>
            <p>Browse another edition or grab all five together in the bundle.</p>
          </div>
          <div class="ebooks-grid">
            ${relatedBooks.map(ebookCardHTML).join('')}
          </div>
        </div>
      </section>

      <div class="mobile-buy-bar" aria-label="Quick purchase bar">
        <div class="mobile-buy-bar__info">
          <strong>${product.title}</strong>
          <span>${hasPrice(product) ? formatMoney(product.price) : 'Instant PDF'}</span>
        </div>
        ${buyButtonHTML(product)}
      </div>
    `;

    document.body.classList.add('has-mobile-buy-bar');
    bindProductButtons(mount);

    const mainImg = document.getElementById('product-main-image');
    const frame = document.getElementById('product-gallery-frame');
    const zoomBtn = document.getElementById('product-zoom-btn');
    const thumbs = mount.querySelectorAll('.product-thumb');
    let currentIdx = 0;

    thumbs.forEach((thumb, idx) => {
      thumb.addEventListener('click', () => {
        currentIdx = idx;
        const src = thumb.dataset.thumbSrc;
        if (mainImg) mainImg.src = src;
        if (frame) frame.classList.toggle('is-page-spread', isPageSpread(src));
        thumbs.forEach((t) => t.classList.remove('is-active'));
        thumb.classList.add('is-active');
      });
    });

    zoomBtn?.addEventListener('click', () => {
      const src = mainImg ? mainImg.src : gallery[0];
      const label = isPageSpread(src)
        ? (src.includes('mockup-3') ? 'Table of contents (full size)' : 'Sample recipe page (full size)')
        : `Preview image ${currentIdx + 1} of ${gallery.length}`;
      openImageLightbox({ src, book: product.title, caption: label });
    });
  }

  /* ------------------------------------------------------------------------
     Sample Recipes
     ------------------------------------------------------------------------ */
  function initRecipes() {
    const grid = document.getElementById('recipes-grid');
    if (!grid) return;

    grid.innerHTML = FREE_RECIPES.map(
      (r) => `
      <article class="recipe-card">
        <div class="recipe-card__media">
          <img src="${r.image}" alt="${r.title}" loading="lazy">
          <span class="recipe-card__tag">${r.tag}</span>
        </div>
        <div class="recipe-card__body">
          <div class="recipe-card__meta">Prep ${r.prepTime}, makes ${r.servings}</div>
          <h3>${r.title}</h3>
          <p>${r.summary}</p>
          <button type="button" class="btn btn--soft btn--sm" data-recipe-id="${r.id}">
            Read full recipe
          </button>
        </div>
      </article>
    `
    ).join('');

    grid.querySelectorAll('[data-recipe-id]').forEach((btn) => {
      btn.addEventListener('click', () => openRecipeModal(btn.dataset.recipeId));
    });
  }

  /* ------------------------------------------------------------------------
     Accessible Testimonials Carousel (pause on hover/focus/button + reduced motion)
     ------------------------------------------------------------------------ */
  function initCarousel() {
    const mount = document.getElementById('testimonials-carousel');
    if (!mount) return;

    carouselPaused = prefersReducedMotion();

    mount.innerHTML = `
      <div class="carousel" id="carousel-root">
        <div class="carousel__viewport">
          <div class="carousel__track" id="carousel-track">
            ${TESTIMONIALS.map(
              (t, i) => `
              <div class="testimonial-slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${TESTIMONIALS.length}">
                <blockquote class="testimonial-slide__quote">&ldquo;${t.quote}&rdquo;</blockquote>
                <div class="testimonial-slide__author">${t.author}</div>
                <span class="testimonial-slide__label">${t.label}</span>
              </div>
            `
            ).join('')}
          </div>
        </div>
        <div class="carousel__controls">
          <button type="button" class="carousel__arrow" id="carousel-prev" aria-label="Previous review">&larr;</button>
          <div class="carousel__dots" id="carousel-dots">
            ${TESTIMONIALS.map(
              (_, i) =>
                `<button type="button" class="carousel__dot ${i === 0 ? 'is-active' : ''}" data-slide="${i}" aria-label="Show review ${i + 1}"></button>`
            ).join('')}
          </div>
          <button type="button" class="carousel__arrow" id="carousel-next" aria-label="Next review">&rarr;</button>
          <button type="button" class="carousel__pause" id="carousel-toggle" aria-pressed="${carouselPaused}">${carouselPaused ? 'Play' : 'Pause'}</button>
        </div>
        <span class="sr-only" id="carousel-status" aria-live="polite">Showing review 1 of ${TESTIMONIALS.length}</span>
      </div>
    `;

    const root = document.getElementById('carousel-root');
    const track = document.getElementById('carousel-track');
    const dots = mount.querySelectorAll('.carousel__dot');
    const status = document.getElementById('carousel-status');
    const toggleBtn = document.getElementById('carousel-toggle');

    function goToSlide(idx) {
      currentSlide = (idx + TESTIMONIALS.length) % TESTIMONIALS.length;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('is-active', i === currentSlide));
      if (status) status.textContent = `Showing review ${currentSlide + 1} of ${TESTIMONIALS.length}`;
    }

    function stopAuto() {
      clearInterval(carouselTimer);
      carouselTimer = null;
    }

    function startAuto() {
      stopAuto();
      if (!carouselPaused && !prefersReducedMotion()) {
        carouselTimer = setInterval(() => goToSlide(currentSlide + 1), 6500);
      }
    }

    document.getElementById('carousel-prev')?.addEventListener('click', () => {
      goToSlide(currentSlide - 1);
      startAuto();
    });
    document.getElementById('carousel-next')?.addEventListener('click', () => {
      goToSlide(currentSlide + 1);
      startAuto();
    });
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        goToSlide(Number(dot.dataset.slide));
        startAuto();
      });
    });
    toggleBtn?.addEventListener('click', () => {
      carouselPaused = !carouselPaused;
      toggleBtn.setAttribute('aria-pressed', String(carouselPaused));
      toggleBtn.textContent = carouselPaused ? 'Play' : 'Pause';
      if (carouselPaused) stopAuto();
      else startAuto();
    });

    root?.addEventListener('mouseenter', stopAuto);
    root?.addEventListener('mouseleave', startAuto);
    root?.addEventListener('focusin', stopAuto);
    root?.addEventListener('focusout', startAuto);

    startAuto();
  }

  /* ------------------------------------------------------------------------
     FAQ Accordion
     ------------------------------------------------------------------------ */
  function initFAQ() {
    const fullMount = document.getElementById('faq-full');
    const miniMount = document.getElementById('faq-preview');

    function accordionItemHTML(item, idKey) {
      return `
        <div class="faq-item" data-faq-key="${idKey}">
          <button type="button" class="faq-item__trigger" aria-expanded="false">
            <span>${item.q}</span>
            <span class="faq-item__icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-item__panel">
            <div class="faq-item__content">${item.a}</div>
          </div>
        </div>
      `;
    }

    if (fullMount) {
      fullMount.innerHTML = FAQ_GROUPS.map(
        (group, gi) => `
          <h3 class="faq-group-title">${group.group}</h3>
          ${group.items.map((item, ii) => accordionItemHTML(item, `${gi}-${ii}`)).join('')}
        `
      ).join('');
    }

    if (miniMount) {
      const topQuestions = [
        FAQ_GROUPS[0].items[0],
        FAQ_GROUPS[1].items[0],
        FAQ_GROUPS[1].items[1],
        FAQ_GROUPS[2].items[0]
      ];
      miniMount.innerHTML = topQuestions.map((item, i) => accordionItemHTML(item, `mini-${i}`)).join('');
    }

    document.querySelectorAll('.faq-item').forEach((item) => {
      const trigger = item.querySelector('.faq-item__trigger');
      const panel = item.querySelector('.faq-item__panel');
      trigger?.addEventListener('click', () => {
        const isOpen = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(isOpen));
        panel.style.maxHeight = isOpen ? `${panel.scrollHeight}px` : '0px';
      });
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    renderChrome();
    initCountdown();
    initInsidePreviews();
    initEbooksGrids();
    initProductPage();
    initRecipes();
    initCarousel();
    initFAQ();
  });
})();
