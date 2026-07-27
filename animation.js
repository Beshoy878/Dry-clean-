/* ============================================
   Dry Clean الألماني - Animation JavaScript
   Scroll-triggered animations, counters,
   and intersection observer effects
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  // ---- Scroll-Triggered Animations ----
  const animateElements = document.querySelectorAll(
    '.slide-up, .slide-right, .slide-left, .scale-in, .rotate-in, .flip-in, .stagger-item, .animate-on-scroll'
  );

  if ('IntersectionObserver' in window && animateElements.length > 0) {
    const animObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible', 'animated');
          animObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(function (el) {
      animObserver.observe(el);
    });
  }

  // ---- Animated Counter ----
  const counters = document.querySelectorAll('.stat-number[data-target]');

  if ('IntersectionObserver' in window && counters.length > 0) {
    let countersAnimated = false;

    const counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          animateCounters();
          counterObserver.disconnect();
        }
      });
    }, {
      threshold: 0.3
    });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
      counterObserver.observe(statsSection);
    }

    function animateCounters() {
      counters.forEach(function (counter) {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        const duration = 2500;
        const startTime = performance.now();
        const startValue = 0;

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);

          // Ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const currentValue = Math.floor(startValue + (target - startValue) * eased);

          counter.textContent = formatNumber(currentValue);

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = formatNumber(target);
          }
        }

        requestAnimationFrame(updateCounter);
      });
    }

    function formatNumber(num) {
      if (num >= 1000) {
        return num.toLocaleString('ar-EG');
      }
      return num.toString();
    }
  }

  // ---- Tilt Effect for Cards (Desktop Only) ----
  if (window.matchMedia('(hover: hover)').matches) {
    const tiltCards = document.querySelectorAll('.service-card, .glass-card, .why-card');
    tiltCards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = 'perspective(600px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-5px)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) translateY(0)';
      });
    });
  }

  // ---- Parallax Effect on Hero ----
  const hero = document.querySelector('.hero');
  if (hero && window.innerWidth > 768) {
    window.addEventListener('scroll', function () {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        hero.style.backgroundPositionY = scrolled * 0.3 + 'px';
        const heroContent = hero.querySelector('.hero-content');
        const heroImage = hero.querySelector('.hero-image');
        if (heroContent) heroContent.style.transform = 'translateY(' + (scrolled * 0.15) + 'px)';
        if (heroImage) heroImage.style.transform = 'translateY(' + (scrolled * 0.1) + 'px)';
      }
    });
  }

  // ---- Reveal Elements on Page Load ----
  setTimeout(function () {
    document.querySelectorAll('.hero-content, .hero-image').forEach(function (el) {
      el.style.opacity = '1';
    });
  }, 1500);
});
