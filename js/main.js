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
  const items = Array.from(portfolioEl.querySelectorAll('[data-portfolio-item]'));
  const loadMoreButton = portfolioEl.querySelector('[data-portfolio-load-more]');
  const loadMoreWrap = portfolioEl.querySelector('[data-portfolio-load-more-wrap]');
  const emptyMessage = portfolioEl.querySelector('[data-portfolio-empty]');
  const videos = Array.from(portfolioEl.querySelectorAll('[data-portfolio-video]'));
  const lightbox = document.querySelector('[data-portfolio-lightbox]');
  const lightboxContent = lightbox ? lightbox.querySelector('[data-lightbox-content]') : null;
  const lightboxCloseButtons = lightbox ? Array.from(lightbox.querySelectorAll('[data-lightbox-close]')) : [];
  const lightboxTriggers = Array.from(portfolioEl.querySelectorAll('[data-lightbox-trigger]'));
  const initialVisible = Number(portfolioEl.dataset.initialVisible || '9');

  let visibleCount = initialVisible;

  const renderPortfolio = () => {
    let shownItems = 0;
    const totalItems = items.length;

    items.forEach((item) => {
      const shouldShow = shownItems < visibleCount;
      item.toggleAttribute('hidden', !shouldShow);

      if (shouldShow) {
        shownItems += 1;
      } else {
        const video = item.querySelector('[data-portfolio-video]');
        if (video) {
          video.pause();
        }
      }
    });

    if (emptyMessage) {
      emptyMessage.classList.toggle('hidden', totalItems > 0);
    }

    if (loadMoreButton) {
      loadMoreButton.classList.toggle('hidden', shownItems >= totalItems);
    }

    if (loadMoreWrap) {
      loadMoreWrap.classList.toggle('hidden', shownItems >= totalItems || totalItems === 0);
    }
  };

  if (loadMoreButton) {
    loadMoreButton.addEventListener('click', () => {
      visibleCount += initialVisible;
      renderPortfolio();
    });
  }

  renderPortfolio();

  if ('IntersectionObserver' in window && videos.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        const item = video.closest('[data-portfolio-item]');
        const isHidden = item ? item.hasAttribute('hidden') : false;

        if (entry.isIntersecting && !isHidden) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }, {
      threshold: 0.6,
    });

    videos.forEach((video) => {
      video.muted = true;
      video.defaultMuted = true;
      observer.observe(video);
    });
  }

  const closeLightbox = () => {
    if (!lightbox || !lightboxContent) {
      return;
    }

    const activeVideo = lightboxContent.querySelector('video');
    if (activeVideo) {
      activeVideo.pause();
    }

    lightboxContent.innerHTML = '';
    lightbox.setAttribute('hidden', '');
    document.body.classList.remove('portfolio-lightbox-open');
  };

  const openLightbox = (trigger) => {
    if (!lightbox || !lightboxContent) {
      return;
    }

    const mediaType = trigger.dataset.mediaType;
    const src = trigger.dataset.mediaSrc;
    const poster = trigger.dataset.mediaPoster;
    const alt = trigger.dataset.mediaAlt || 'Vista ampliada del portafolio';

    if (!src) {
      return;
    }

    let mediaElement;
    if (mediaType === 'video') {
      mediaElement = document.createElement('video');
      mediaElement.controls = true;
      mediaElement.autoplay = true;
      mediaElement.loop = true;
      mediaElement.playsInline = true;
      mediaElement.className = 'portfolio-lightbox-media';
      if (poster) {
        mediaElement.poster = poster;
      }

      const sourceEl = document.createElement('source');
      sourceEl.src = src;
      sourceEl.type = 'video/mp4';
      mediaElement.appendChild(sourceEl);
    } else {
      mediaElement = document.createElement('img');
      mediaElement.src = src;
      mediaElement.alt = alt;
      mediaElement.className = 'portfolio-lightbox-media';
      mediaElement.loading = 'eager';
      mediaElement.decoding = 'async';
    }

    lightboxContent.innerHTML = '';
    lightboxContent.appendChild(mediaElement);
    lightbox.removeAttribute('hidden');
    document.body.classList.add('portfolio-lightbox-open');
  };

  lightboxTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => openLightbox(trigger));
  });

  lightboxCloseButtons.forEach((button) => {
    button.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox && !lightbox.hasAttribute('hidden')) {
      closeLightbox();
    }
  });
}
