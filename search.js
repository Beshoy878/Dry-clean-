/* ============================================
   Dry Clean الألماني - Search JavaScript
   Price search functionality for prices page
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  const searchInput = document.getElementById('priceSearch');
  if (!searchInput) return;

  searchInput.addEventListener('input', function () {
    const query = this.value.trim().toLowerCase();

    // Get all price items (accordion or service cards)
    const accordionItems = document.querySelectorAll('.accordion-item, .tab-content .service-card, .tab-content tr');

    accordionItems.forEach(function (item) {
      const text = item.textContent.toLowerCase();
      if (query === '' || text.includes(query)) {
        item.style.display = '';
        item.style.opacity = '1';
        item.style.transform = 'scale(1)';
      } else {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';
        setTimeout(function () {
          if (!item.textContent.toLowerCase().includes(searchInput.value.trim().toLowerCase())) {
            item.style.display = 'none';
          }
        }, 300);
      }
    });

    // If searching, show all tabs content
    if (query !== '') {
      const allTabContents = document.querySelectorAll('.tab-content');
      allTabContents.forEach(function (tc) {
        tc.style.display = 'block';
        tc.classList.add('active');
      });
      // Also activate all tab buttons visually
      const allTabBtns = document.querySelectorAll('.tab-btn');
      allTabBtns.forEach(function (btn) {
        btn.classList.add('active');
      });
    }
  });

  // Reset search and tabs when clearing
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      this.value = '';
      this.dispatchEvent(new Event('input'));
      // Reset tabs to first
      const firstTab = document.querySelector('.tab-btn');
      if (firstTab) firstTab.click();
    }
  });
});
