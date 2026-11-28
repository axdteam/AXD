/* global AOS, GLightbox, PureCounter, imagesLoaded, Isotope, Swiper, initSwiperWithCustomPagination */
/**
* Template Name: Append
* Template URL: https://bootstrapmade.com/append-bootstrap-website-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.body;
    const selectHeader = document.querySelector('#header');
    if (!selectBody || !selectHeader) return;
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.body.classList.toggle('mobile-nav-active');
    if (mobileNavToggleBtn) {
      const iconEl = mobileNavToggleBtn.querySelector('i') || mobileNavToggleBtn;
      iconEl.classList.toggle('bi-list');
      iconEl.classList.toggle('bi-x');
      mobileNavToggleBtn.setAttribute(
        'aria-expanded',
        document.body.classList.contains('mobile-nav-active') ? 'true' : 'false'
      );
    }
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });
  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      const parent = this.parentNode;
      if (!parent || !parent.classList) return;
      parent.classList.toggle('active');
      if (parent.nextElementSibling) {
        parent.nextElementSibling.classList.toggle('dropdown-active');
      }
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  const scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  if (scrollTop) {
    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    if (typeof AOS === 'undefined') return;
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', aosInit);
  } else {
    aosInit();
  }

  /**
   * Initiate glightbox (if loaded)
   */
  if (typeof GLightbox !== 'undefined') {
    GLightbox({
      selector: '.glightbox'
    });
  }

  /**
   * Initiate Pure Counter (if loaded)
   */
  function initPureCounter() {
    if (typeof PureCounter !== 'undefined') {
      new PureCounter();
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPureCounter);
  } else {
    initPureCounter();
  }

  /**
   * Handle static forms cleanly without PHP backend 404s
   */
  document.querySelectorAll('form.axd-static-form').forEach((form) => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const errorBox = form.querySelector('.error-message');
      const sentBox = form.querySelector('.sent-message');
      if (errorBox) {
        errorBox.textContent = '';
        errorBox.classList.remove('d-block');
      }
      if (sentBox) {
        sentBox.classList.remove('d-block');
      }

      if (!form.checkValidity()) {
        if (errorBox) {
          errorBox.textContent = 'Please fill in all required fields with valid information.';
          errorBox.classList.add('d-block');
        }
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const email = String(data.get('email') || '').trim();
      const name = String(data.get('name') || '').trim();
      const subjectInput = String(data.get('subject') || '').trim();
      const message = String(data.get('message') || '').trim();

      let mailSubject = 'AXD Website Subscription Request';
      let mailBody = 'Subscriber email: ' + email;
      if (subjectInput || message || name) {
        mailSubject = subjectInput || 'AXD Website Inquiry';
        mailBody = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
      }

      if (sentBox) {
        sentBox.classList.add('d-block');
      }
      window.location.href =
        'mailto:info@axd.ltd?subject=' +
        encodeURIComponent(mailSubject) +
        '&body=' +
        encodeURIComponent(mailBody);
      form.reset();
    });
  });

  /**
   * Ensure background hero video plays inline on mobile browsers without triggering static HTML compat warnings
   */
  const heroVideo = document.querySelector('#hero .hero-video');
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.playsInline = true;
    heroVideo.setAttribute('playsinline', '');
    heroVideo.setAttribute('webkit-playsinline', '');
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && heroVideo.paused && typeof heroVideo.play === 'function') {
      const playPromise = heroVideo.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
  }

  /**
   * Init isotope layout and filters (if loaded)
   */
  if (typeof imagesLoaded !== 'undefined' && typeof Isotope !== 'undefined') {
    document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
      const container = isotopeItem.querySelector('.isotope-container');
      if (!container) return;
      const layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
      const filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
      const sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

      let initIsotope;
      imagesLoaded(container, function() {
        initIsotope = new Isotope(container, {
          itemSelector: '.isotope-item',
          layoutMode: layout,
          filter: filter,
          sortBy: sort
        });
      });

      isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
        filters.addEventListener('click', function() {
          const activeFilter = isotopeItem.querySelector('.isotope-filters .filter-active');
          if (activeFilter) activeFilter.classList.remove('filter-active');
          this.classList.add('filter-active');
          if (initIsotope) {
            initIsotope.arrange({
              filter: this.getAttribute('data-filter')
            });
          }
          aosInit();
        }, false);
      });
    });
  }

  /**
   * Frequently Asked Questions Toggle (accessible click + aria-expanded)
   */
  document.querySelectorAll('.faq-item').forEach((faqItem) => {
    const trigger = faqItem.querySelector('.faq-trigger') || faqItem.querySelector('h3');
    const toggleIcon = faqItem.querySelector('.faq-toggle');
    const toggleFaq = () => {
      const isActive = faqItem.classList.toggle('faq-active');
      if (trigger && trigger.tagName === 'BUTTON') {
        trigger.setAttribute('aria-expanded', isActive ? 'true' : 'false');
      }
    };
    if (trigger) {
      trigger.addEventListener('click', toggleFaq);
    }
    if (toggleIcon) {
      toggleIcon.addEventListener('click', toggleFaq);
    }
  });

  /**
   * Industries horizontal slider controls
   */
  const industriesSlider = document.querySelector('.industries-slider');
  const prevIndustryBtn = document.querySelector('.industries-slider-prev');
  const nextIndustryBtn = document.querySelector('.industries-slider-next');
  if (industriesSlider && prevIndustryBtn && nextIndustryBtn) {
    const scrollStep = () => Math.max(industriesSlider.clientWidth * 0.8, 300);
    prevIndustryBtn.addEventListener('click', () => {
      industriesSlider.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
    });
    nextIndustryBtn.addEventListener('click', () => {
      industriesSlider.scrollBy({ left: scrollStep(), behavior: 'smooth' });
    });
  }

  /**
   * Safely resolve an element by URL hash without selector-injection errors
   */
  function getElementByHash(hash) {
    if (!hash || hash === '#') return null;
    try {
      const id = decodeURIComponent(hash.slice(1));
      return id ? document.getElementById(id) : null;
    } catch {
      return null;
    }
  }

  /**
   * Init swiper sliders (if loaded)
   */
  function initSwiper() {
    if (typeof Swiper === 'undefined') return;
    document.querySelectorAll('.init-swiper').forEach(function(swiperElement) {
      const configEl = swiperElement.querySelector('.swiper-config');
      if (!configEl) return;
      let config;
      try {
        config = JSON.parse(configEl.innerHTML.trim());
      } catch {
        return;
      }
      if (swiperElement.classList.contains('swiper-tab') && typeof initSwiperWithCustomPagination === 'function') {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener('load', initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function() {
    if (window.location.hash) {
      const section = getElementByHash(window.location.hash);
      if (section) {
        setTimeout(() => {
          const scrollMarginTop = parseInt(getComputedStyle(section).scrollMarginTop, 10) || 0;
          window.scrollTo({
            top: section.offsetTop - scrollMarginTop,
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Highlight active topic link on page.html
   */
  const currentTopic = new URLSearchParams(window.location.search).get('topic');
  if (currentTopic) {
    document.querySelectorAll('#navmenu a[href*="?topic="]').forEach((link) => {
      try {
        const linkTopic = new URL(link.href, window.location.origin).searchParams.get('topic');
        if (linkTopic === currentTopic) {
          link.classList.add('active');
        }
      } catch {
        // Ignore malformed URLs
      }
    });
  }

  /**
   * Navmenu Scrollspy
   */
  const navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      const section = getElementByHash(navmenulink.hash);
      if (!section) return;
      const position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    });
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();