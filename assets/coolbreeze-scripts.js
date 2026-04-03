/* CoolBreeze Custom Scripts */

// Scroll reveal animation
document.addEventListener('DOMContentLoaded', function() {
  const revealElements = document.querySelectorAll('.cb-reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(function(el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function(el) {
      el.classList.add('revealed');
    });
  }

  // Sticky add-to-cart on product pages
  initStickyCart();
});

function initStickyCart() {
  const addToCartBtn = document.querySelector('.product-form__submit');
  const stickyCart = document.querySelector('.cb-sticky-cart');

  if (!addToCartBtn || !stickyCart) return;

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        stickyCart.classList.remove('visible');
      } else {
        stickyCart.classList.add('visible');
      }
    });
  }, { threshold: 0 });

  observer.observe(addToCartBtn);

  // Sticky cart add-to-cart click
  const stickyBtn = stickyCart.querySelector('.cb-sticky-cart__btn');
  if (stickyBtn) {
    stickyBtn.addEventListener('click', function() {
      addToCartBtn.click();
    });
  }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function(e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
