/* ============================================
   Dry Clean الألماني - Main JavaScript
   Core functionality, dark mode, navigation,
   loading screen, scroll to top, WhatsApp
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  // ---- Loading Screen ----
  const loadingScreen = document.querySelector('.loading-screen');
  if (loadingScreen) {
    window.addEventListener('load', function () {
      setTimeout(function () {
        loadingScreen.classList.add('hidden');
        document.body.classList.add('loaded');
      }, 1200);
    });
    // Fallback: hide loading after 4 seconds max
    setTimeout(function () {
      if (loadingScreen && !loadingScreen.classList.contains('hidden')) {
        loadingScreen.classList.add('hidden');
        document.body.classList.add('loaded');
      }
    }, 4000);
  }

  // ---- Navbar Scroll Effect ----
  const navbar = document.querySelector('.navbar');
  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  if (navbar) {
    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();
  }

  // ---- Active Nav Link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- Mobile Navigation Toggle ----
  const navToggle = document.querySelector('.nav-toggle');
  const navLinksContainer = document.querySelector('.nav-links');
  const navOverlay = document.querySelector('.nav-overlay');

  if (navToggle && navLinksContainer) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('active');
      navLinksContainer.classList.toggle('open');
      if (navOverlay) navOverlay.classList.toggle('active');
      document.body.style.overflow = navLinksContainer.classList.contains('open') ? 'hidden' : '';
    });

    // Close nav on overlay click
    if (navOverlay) {
      navOverlay.addEventListener('click', function () {
        navToggle.classList.remove('active');
        navLinksContainer.classList.remove('open');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    // Close nav on link click
    navLinksContainer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('active');
        navLinksContainer.classList.remove('open');
        if (navOverlay) navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Dark Mode Toggle ----
  const darkToggle = document.querySelector('.dark-toggle');
  const isDarkMode = localStorage.getItem('darkMode') === 'true';

  function applyDarkMode(dark) {
    if (dark) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
    updateDarkToggleIcon(dark);
    localStorage.setItem('darkMode', dark);
  }

  function updateDarkToggleIcon(dark) {
    if (darkToggle) {
      darkToggle.innerHTML = dark ? '&#9728;' : '&#9790;';
      darkToggle.setAttribute('title', dark ? 'الوضع النهاري' : 'الوضع الليلي');
    }
  }

  // Apply saved dark mode preference
  if (isDarkMode) {
    document.body.classList.add('dark-mode');
    updateDarkToggleIcon(true);
  }

  if (darkToggle) {
    darkToggle.addEventListener('click', function () {
      const currentDark = document.body.classList.contains('dark-mode');
      applyDarkMode(!currentDark);
    });
  }

  // ---- Scroll to Top Button ----
  const scrollTopBtn = document.querySelector('.scroll-top');
  function handleScrollTopVisibility() {
    if (scrollTopBtn) {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }
  }
  if (scrollTopBtn) {
    window.addEventListener('scroll', handleScrollTopVisibility);
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Accordion Functionality ----
  const accordionItems = document.querySelectorAll('.accordion-item');
  accordionItems.forEach(function (item) {
    const header = item.querySelector('.accordion-header');
    if (header) {
      header.addEventListener('click', function () {
        // Close other open items
        accordionItems.forEach(function (other) {
          if (other !== item && other.classList.contains('open')) {
            other.classList.remove('open');
          }
        });
        item.classList.toggle('open');
      });
    }
  });

  // ---- Tabs Functionality ----
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-tab');

      // Remove active from all
      tabBtns.forEach(function (b) { b.classList.remove('active'); });
      tabContents.forEach(function (c) { c.classList.remove('active'); });

      // Add active to clicked
      btn.classList.add('active');
      const targetContent = document.getElementById(target);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });

  // ---- Contact Form Handling ----
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var submitBtn = contactForm.querySelector('button[type="submit"]');
      var origText = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
      }

      var formData = {
        name: contactForm.querySelector('[name="name"]').value.trim(),
        email: contactForm.querySelector('[name="email"]').value.trim(),
        phone: (contactForm.querySelector('[name="phone"]') || {}).value || '',
        subject: (contactForm.querySelector('[name="subject"]') || {}).value || '',
        message: contactForm.querySelector('[name="message"]').value.trim()
      };

      fetch('api/public/index.php?action=contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      .then(function(r) { return r.json(); })
      .then(function(res) {
        if (res.success) {
          showNotification(res.message || 'تم إرسال رسالتك بنجاح!', 'success');
          contactForm.reset();
        } else {
          showNotification(res.message || 'حدث خطأ أثناء الإرسال', 'error');
        }
      })
      .catch(function() {
        showNotification('تعذر الاتصال بالخادم. حاول مرة أخرى.', 'error');
      })
      .finally(function() {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origText;
        }
      });
    });
  }

  // ---- Order Form Handling ----
  var orderForm = document.getElementById('orderForm');
  if (orderForm) {
    orderForm.addEventListener('submit', function (e) {
      e.preventDefault();
      showNotification('تم استلام طلبك! للطلب الرسمي يرجى التواصل عبر واتساب.', 'success');
      orderForm.reset();
    });
  }

  // ---- Tracking Form Handling (orders.html - single field) ----
  var trackingForm = document.getElementById('trackingForm');
  if (trackingForm) {
    trackingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var orderInput = trackingForm.querySelector('input[name="orderNumber"]');
      if (orderInput && orderInput.value.trim()) {
        fetchTrackingResult(orderInput.value.trim());
      } else {
        showNotification('يرجى إدخال رقم الطلب', 'warning');
      }
    });
  }

  // ---- Tracking Form Handling (tracking.html - order + email) ----
  var trackingForm2 = document.getElementById('trackingForm2');
  if (trackingForm2) {
    trackingForm2.addEventListener('submit', function (e) {
      e.preventDefault();
      var orderInput = document.getElementById('orderNumber2');
      var emailInput = document.getElementById('email2');
      if (orderInput && orderInput.value.trim()) {
        fetchTrackingDetail(orderInput.value.trim(), emailInput ? emailInput.value.trim() : '');
      } else {
        showNotification('يرجى إدخال رقم الطلب', 'warning');
      }
    });
  }

  function fetchTrackingResult(orderNumber) {
    var resultDiv = document.querySelector('.tracking-result');
    if (!resultDiv) return;

    var statusEl = document.getElementById('resultStatus');
    if (statusEl) statusEl.textContent = 'جاري البحث...';

    resultDiv.classList.add('show');

    fetch('api/public/index.php?action=track&order_number=' + encodeURIComponent(orderNumber))
    .then(function(r) { return r.json(); })
    .then(function(res) {
      if (!res.success) {
        showNotification(res.message || 'الطلب غير موجود', 'error');
        resultDiv.classList.remove('show');
        return;
      }
      var d = res.data;

      var elOrderId = document.getElementById('resultOrderId');
      var elStatus = document.getElementById('resultStatus');
      var elPickup = document.getElementById('resultPickup');
      var elDelivery = document.getElementById('resultDelivery');
      var elAmount = document.getElementById('resultAmount');
      var elDelegate = document.getElementById('resultDelegate');

      if (elOrderId) elOrderId.textContent = d.order_number;
      if (elStatus) {
        elStatus.textContent = d.status_label;
        elStatus.className = 'tracking-status status-' + d.status;
      }
      if (elPickup) elPickup.textContent = d.pickup_date || '-';
      if (elDelivery) elDelivery.textContent = d.delivery_date || '-';
      if (elAmount) elAmount.textContent = d.total_price + ' ج.م';
      if (elDelegate) elDelegate.textContent = d.driver_name || 'لم يحدد بعد';

      // Update progress steps based on status
      var statusOrder = ['pending', 'picked_up', 'processing', 'ready', 'out_for_delivery', 'delivered'];
      var currentIdx = statusOrder.indexOf(d.status);
      if (currentIdx === -1) currentIdx = 0;

      var steps = resultDiv.querySelectorAll('.progress-steps .step');
      var stepMap = [0, 0, 1, 2, 2, 3];
      steps.forEach(function(step, idx) {
        step.classList.remove('active', 'completed');
        if (idx < stepMap[currentIdx]) step.classList.add('completed');
        else if (idx === stepMap[currentIdx]) step.classList.add('active');
      });

      resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    })
    .catch(function() {
      showNotification('تعذر الاتصال بالخادم', 'error');
      resultDiv.classList.remove('show');
    });
  }

  function fetchTrackingDetail(orderNumber, email) {
    var resultDiv = document.getElementById('trackingResult2');
    if (!resultDiv) return;

    var statusEl = document.getElementById('resultStatus2');
    if (statusEl) statusEl.textContent = 'جاري البحث...';
    resultDiv.classList.add('show');

    fetch('api/public/index.php?action=track-detail', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ order_number: orderNumber, email: email })
    })
    .then(function(r) { return r.json(); })
    .then(function(res) {
      if (!res.success) {
        showNotification(res.message || 'الطلب غير موجود', 'error');
        resultDiv.classList.remove('show');
        return;
      }
      var d = res.data;

      var elOrderId = document.getElementById('resultOrderId2');
      var elStatus = document.getElementById('resultStatus2');
      var elPickup = document.getElementById('resultPickup2');
      var elDelivery = document.getElementById('resultDelivery2');
      var elAmount = document.getElementById('resultAmount2');
      var elDelegate = document.getElementById('resultDelegate2');

      if (elOrderId) elOrderId.textContent = d.order_number;
      if (elStatus) {
        elStatus.textContent = d.status_label;
        elStatus.className = 'tracking-status status-' + d.status;
      }
      if (elPickup) elPickup.textContent = d.pickup_date || '-';
      if (elDelivery) elDelivery.textContent = d.delivery_date || '-';
      if (elAmount) elAmount.textContent = d.total_price + ' ج.م';
      if (elDelegate) elDelegate.textContent = d.driver_name || 'لم يحدد بعد';

      // Update detailed progress steps
      if (d.steps) {
        var steps = resultDiv.querySelectorAll('.progress-steps .step');
        d.steps.forEach(function(stepData, idx) {
          if (steps[idx]) {
            steps[idx].classList.remove('active', 'completed');
            if (stepData.completed) steps[idx].classList.add('completed');
            if (stepData.active) steps[idx].classList.add('active');
          }
        });
      }

      resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    })
    .catch(function() {
      showNotification('تعذر الاتصال بالخادم', 'error');
      resultDiv.classList.remove('show');
    });
  }

  // ---- Notification System ----
  function showNotification(message, type) {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = 'notification ' + (type || 'success');
    notification.innerHTML = '<span>' + getNotificationIcon(type) + '</span><span>' + message + '</span>';
    document.body.appendChild(notification);

    // Show
    setTimeout(function () {
      notification.classList.add('show');
    }, 100);

    // Hide after 4 seconds
    setTimeout(function () {
      notification.classList.remove('show');
      setTimeout(function () {
        notification.remove();
      }, 400);
    }, 4000);
  }

  function getNotificationIcon(type) {
    if (type === 'success') return '&#10004;';
    if (type === 'error') return '&#10006;';
    if (type === 'warning') return '&#9888;';
    return '&#10004;';
  }

  // ---- Smooth Scroll for Anchor Links ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- Add Ripple Effect to Buttons ----
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.classList.add('ripple');
  });

  // ---- Keyboard Accessibility ----
  document.addEventListener('keydown', function (e) {
    // ESC key closes mobile nav
    if (e.key === 'Escape') {
      if (navToggle && navLinksContainer) {
        navToggle.classList.remove('active');
        navLinksContainer.classList.remove('open');
        if (navOverlay) navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    }
  });

  // ---- Lazy Loading for Images ----
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          imageObserver.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(function (img) {
      imageObserver.observe(img);
    });
  }

  // ---- Highlight today in work hours table ----
  const hoursTable = document.querySelector('.hours-table');
  if (hoursTable) {
    const days = hoursTable.querySelectorAll('tr');
    const today = new Date().getDay(); // 0=Sun, 1=Mon...
    // Map JS day (0=Sun) to table rows (0=Sat, 1=Sun...) => offset by +1
    const todayIndex = today === 6 ? 0 : today + 1;
    if (days[todayIndex]) {
      days[todayIndex].classList.add('today');
    }
  }

  // Expose notification globally
  window.showNotification = showNotification;
});
