AOS.init({
  once: true,
  disable: 'phone',
  duration: 700,
  easing: 'ease-out-cubic',
});

const footerYearEl = document.querySelector('#footer-year');
if (footerYearEl) {
  footerYearEl.textContent = new Date().getFullYear();
}

const carouselEl = document.querySelectorAll('.carousel');
if (carouselEl.length > 0) {
  const carousel = new Swiper('.carousel', {
    breakpoints: {
      320: {
        slidesPerView: 1
      },
      640: {
        slidesPerView: 2
      },
      1024: {
        slidesPerView: 4
      }
    },
    grabCursor: true,
    loop: false,
    centeredSlides: false,
    initialSlide: 0,
    spaceBetween: 24,
    watchSlidesProgress: true,
    navigation: {
      nextEl: '.carousel-next',
      prevEl: '.carousel-prev',
    },
  });
}

const portfolioEl = document.querySelector('[data-portfolio]');
if (portfolioEl) {
  const buttons = Array.from(portfolioEl.querySelectorAll('[data-category-button]'));
  const items = Array.from(portfolioEl.querySelectorAll('[data-portfolio-item]'));
  const loadMoreButton = portfolioEl.querySelector('[data-portfolio-load-more]');
  const emptyMessage = portfolioEl.querySelector('[data-portfolio-empty]');
  const initialVisible = Number(portfolioEl.dataset.initialVisible || '9');

  let currentCategory = 'all';
  let visibleCount = initialVisible;

  const setActiveButton = () => {
    buttons.forEach((button) => {
      const isActive = button.dataset.categoryButton === currentCategory;
      button.classList.toggle('bg-blue-100', isActive);
      button.classList.toggle('border-blue-300', isActive);
      button.classList.toggle('bg-white', !isActive);
      button.classList.toggle('border-gray-200', !isActive);
      button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  };

  const renderPortfolio = () => {
    let shownItems = 0;
    let totalMatching = 0;

    items.forEach((item) => {
      const matches = currentCategory === 'all' || item.dataset.category === currentCategory;
      if (matches) {
        totalMatching += 1;
      }

      const shouldShow = matches && shownItems < visibleCount;
      item.toggleAttribute('hidden', !shouldShow);

      if (shouldShow) {
        shownItems += 1;
      }
    });

    if (emptyMessage) {
      emptyMessage.classList.toggle('hidden', totalMatching > 0);
    }

    if (loadMoreButton) {
      loadMoreButton.classList.toggle('hidden', shownItems >= totalMatching);
    }
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      currentCategory = button.dataset.categoryButton;
      visibleCount = initialVisible;
      setActiveButton();
      renderPortfolio();
    });
  });

  if (loadMoreButton) {
    loadMoreButton.addEventListener('click', () => {
      visibleCount += initialVisible;
      renderPortfolio();
    });
  }

  setActiveButton();
  renderPortfolio();
}

const deferredVideos = document.querySelectorAll('[data-deferred-video]');
deferredVideos.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const source = trigger.dataset.videoSrc;
    const poster = trigger.dataset.videoPoster;

    if (!source) {
      return;
    }

    let replacement;
    if (/\.(mp4|webm|ogg)$/i.test(source)) {
      replacement = document.createElement('video');
      replacement.controls = true;
      replacement.preload = 'metadata';
      replacement.playsInline = true;
      replacement.className = 'w-full aspect-square object-cover';
      if (poster) {
        replacement.poster = poster;
      }

      const sourceEl = document.createElement('source');
      sourceEl.src = source;
      replacement.appendChild(sourceEl);
    } else {
      replacement = document.createElement('iframe');
      replacement.src = source;
      replacement.title = trigger.getAttribute('aria-label') || 'Video';
      replacement.loading = 'lazy';
      replacement.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      replacement.allowFullscreen = true;
      replacement.className = 'w-full aspect-square';
    }

    trigger.replaceWith(replacement);
    if (replacement.tagName === 'VIDEO') {
      replacement.play().catch(() => {});
    }
  });
});
