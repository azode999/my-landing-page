  
    (function() {
      "use strict";

      // ---------- MOBILE MENU TOGGLE (advanced) ----------
      const menuToggle = document.getElementById('menuToggle');
      const navLinks = document.getElementById('navLinks');

      if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', (e) => {
          e.stopPropagation();
          navLinks.classList.toggle('show');
          // change icon (optional)
          const icon = menuToggle.querySelector('i');
          if (navLinks.classList.contains('show')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
          } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
          }
        });

        // close on clicking outside (advanced)
        document.addEventListener('click', (event) => {
          if (!navLinks.contains(event.target) && !menuToggle.contains(event.target) && navLinks.classList.contains('show')) {
            navLinks.classList.remove('show');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
          }
        });
      }

      // ---------- SCROLL-ACTIVATED COUNTERS (advanced) ----------
      const statNumbers = [
        { element: document.getElementById('stat1'), target: 85, current: 0, animated: false },
        { element: document.getElementById('stat2'), target: 80, current: 0, animated: false },
        { element: document.getElementById('stat3'), target: 60, current: 0, animated: false },
        { element: document.getElementById('stat4'), target: 60, current: 0, animated: false }
      ];

      // clean numbers (from data-target)
      statNumbers.forEach(item => {
        if (item.element) {
          const targetAttr = item.element.getAttribute('data-target');
          if (targetAttr) item.target = parseInt(targetAttr, 10);
          item.element.innerText = '0';
        }
      });

      function isElementInViewport(el) {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= (window.innerHeight * 0.8) && rect.bottom >= 60;
      }

      function animateNumber(item, duration = 2000) {
        if (!item.element || item.animated) return;
        item.animated = true; // prevent re-trigger
        const start = 0;
        const end = item.target;
        const range = end - start;
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          let progress = Math.min(elapsed / duration, 1);
          // easing easeOutQuart
          progress = 1 - Math.pow(1 - progress, 3);
          const value = Math.floor(progress * range + start);
          item.element.innerText = value;
          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            item.element.innerText = end; // final
          }
        }
        requestAnimationFrame(updateCounter);
      }

      function checkCounters() {
        statNumbers.forEach(item => {
          if (!item.animated && isElementInViewport(item.element)) {
            animateNumber(item);
          }
        });
      }

      // initial check after a tiny delay (ensures numbers visible)
      window.addEventListener('load', () => {
        setTimeout(checkCounters, 300);
      });
      window.addEventListener('scroll', () => {
        requestAnimationFrame(checkCounters);
      });

      // ---------- CTA BUTTON INTERACTION (advanced) ----------
      const ctaBtn = document.getElementById('ctaButton');
      const msgDiv = document.getElementById('clickMessage');
      if (ctaBtn && msgDiv) {
        ctaBtn.addEventListener('click', (e) => {
          e.preventDefault();
          msgDiv.textContent = '🎉 Thanks for your interest!';
          msgDiv.style.opacity = '0.9';
          setTimeout(() => {
            msgDiv.style.opacity = '0.7';
          }, 300);
        });
      }

      // ---------- SMOOTH SCROLL FOR ANCHOR LINKS (advanced) ----------
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
          const href = this.getAttribute('href');
          if (href === '#') return;
          const targetEl = document.querySelector(href);
          if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // close mobile menu if open
            if (navLinks && navLinks.classList.contains('show')) {
              navLinks.classList.remove('show');
              const icon = menuToggle.querySelector('i');
              if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
              }
            }
          }
        });
      });

    })();
  