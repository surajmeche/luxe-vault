
      // template loading //
  document.addEventListener("DOMContentLoaded", () => {
    function loadHTML(file, elementId) {
      return fetch(file)
        .then(res => res.text())
        .then(html => {
          const el = document.getElementById(elementId);
          if (el) el.innerHTML = html;
        })
        .catch(err => console.error(`Error loading ${file}`, err));
    }

    // Inject a hidden div for components if it doesn't exist yet
    let templatesDiv = document.getElementById('js-templates');
    if (!templatesDiv) {
      templatesDiv = document.createElement('div');
      templatesDiv.id = 'js-templates';
      templatesDiv.style.display = 'none';
      document.body.appendChild(templatesDiv);
    }

    Promise.all([
      loadHTML('navbar.html', 'navbar'),
      loadHTML('footer.html', 'footer'),
      loadHTML('navigation.html', 'navigation-image'),
      loadHTML('components.html', 'js-templates')
    ]).then(() => {
      // Dispatch an event to signal that all templates are loaded
      document.dispatchEvent(new Event('templatesLoaded'));

      // ── Category Slider scroll logic ──
      initCategorySlider();
    });

    function initCategorySlider() {
      const slider = document.getElementById('catagorySlider');
      const leftBtn = document.getElementById('catArrowLeft');
      const rightBtn = document.getElementById('catArrowRight');

      if (!slider || !leftBtn || !rightBtn) return;

      const SCROLL_AMOUNT = 200;
      const SCROLL_SPEED = 0.5;            // pixels per frame — slow smooth glide
      const RESUME_DELAY = 4000;           // resume auto-slide after 4s of no interaction
      let animFrameId = null;
      let resumeTimer = null;
      let autoDirection = 1; // 1 = right, -1 = left

      // ── Arrow visibility ──
      function updateArrows() {
        const isScrollable = slider.scrollWidth > slider.clientWidth + 1;
        if (!isScrollable) {
          leftBtn.style.display = 'none';
          rightBtn.style.display = 'none';
          slider.style.justifyContent = 'center';
          return;
        }
        slider.style.justifyContent = '';
        leftBtn.style.display = slider.scrollLeft > 2 ? 'flex' : 'none';
        rightBtn.style.display =
          slider.scrollLeft + slider.clientWidth < slider.scrollWidth - 2 ? 'flex' : 'none';
      }

      // ── Smooth continuous auto-slide at ~100fps ──
      function smoothScroll() {
        const isScrollable = slider.scrollWidth > slider.clientWidth + 1;
        if (!isScrollable) return;

        const atEnd = slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 1;
        const atStart = slider.scrollLeft <= 1;

        if (atEnd) autoDirection = -1;
        if (atStart) autoDirection = 1;

        slider.scrollLeft += SCROLL_SPEED * autoDirection;
        updateArrows();
      }

      function startAutoSlide() {
        stopAutoSlide();
        animFrameId = setInterval(smoothScroll, 10); // ~100fps
      }

      function stopAutoSlide() {
        if (animFrameId) {
          clearInterval(animFrameId);
          animFrameId = null;
        }
        // Re-enable smooth scroll for manual interactions
        slider.style.scrollBehavior = 'smooth';
      }

      function pauseAndResume() {
        stopAutoSlide();
        clearTimeout(resumeTimer);
        resumeTimer = setTimeout(startAutoSlide, RESUME_DELAY);
      }

      // ── Arrow clicks ──
      leftBtn.addEventListener('click', function () {
        slider.scrollBy({ left: -SCROLL_AMOUNT, behavior: 'smooth' });
        pauseAndResume();
      });
      rightBtn.addEventListener('click', function () {
        slider.scrollBy({ left: SCROLL_AMOUNT, behavior: 'smooth' });
        pauseAndResume();
      });

      // ── Touch / swipe drag (mobile) ──
      let touchStartX = 0;
      let touchScrollLeft = 0;

      slider.addEventListener('touchstart', function (e) {
        touchStartX = e.touches[0].pageX;
        touchScrollLeft = slider.scrollLeft;
        pauseAndResume();
      }, { passive: true });

      slider.addEventListener('touchmove', function (e) {
        const dx = e.touches[0].pageX - touchStartX;
        slider.scrollLeft = touchScrollLeft - dx;
      }, { passive: true });

      // ── Mouse drag (desktop) ──
      let isMouseDown = false;
      let mouseStartX = 0;
      let mouseScrollLeft = 0;

      slider.addEventListener('mousedown', function (e) {
        isMouseDown = true;
        slider.style.cursor = 'grabbing';
        mouseStartX = e.pageX;
        mouseScrollLeft = slider.scrollLeft;
        pauseAndResume();
        e.preventDefault();
      });

      slider.addEventListener('mousemove', function (e) {
        if (!isMouseDown) return;
        const dx = e.pageX - mouseStartX;
        slider.scrollLeft = mouseScrollLeft - dx;
      });

      slider.addEventListener('mouseup', function () {
        isMouseDown = false;
        slider.style.cursor = 'grab';
      });

      slider.addEventListener('mouseleave', function () {
        isMouseDown = false;
        slider.style.cursor = 'grab';
      });

      // ── Listeners ──
      slider.addEventListener('scroll', updateArrows);
      window.addEventListener('resize', function () {
        updateArrows();
        // restart auto-slide in case scrollability changed
        pauseAndResume();
      });

      // ── Init ──
      slider.style.cursor = 'grab';
      setTimeout(function () {
        updateArrows();
        startAutoSlide();
      }, 100);
    }
  });