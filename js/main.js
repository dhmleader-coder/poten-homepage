/* 포텐협동조합 - 홈페이지 JavaScript */

(function () {
  'use strict';

  // ===== Mobile Menu =====
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
      }
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // ===== Active Nav =====
  function setActiveNav() {
    const path = window.location.pathname;
    document.querySelectorAll('.nav-link, .dropdown a, .mobile-menu a').forEach(link => {
      const href = link.getAttribute('href');
      if (href && path.endsWith(href)) {
        link.classList.add('active');
      }
    });
  }
  setActiveNav();

  // ===== Scroll: Navbar shadow =====
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.style.boxShadow = window.scrollY > 20
        ? '0 2px 20px rgba(0,0,0,0.15)'
        : '0 2px 8px rgba(0,0,0,0.08)';
    });
  }

  // ===== Counter Animation =====
  function animateCounter(el, target, suffix) {
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + (suffix || '');
    }, step);
  }

  // Intersection Observer for counters
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count);
          const suffix = el.dataset.suffix || '';
          animateCounter(el, target, suffix);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  // ===== Fade In on Scroll =====
  const fadeEls = document.querySelectorAll('.card, .stat-card, .news-card, .member-card, .article');
  if (fadeEls.length > 0) {
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    fadeEls.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      fadeObserver.observe(el);
    });
  }

  // ===== Charter Nav Active =====
  const charterNav = document.querySelector('.charter-nav');
  if (charterNav) {
    const chapters = document.querySelectorAll('.charter-chapter');
    const navLinks = charterNav.querySelectorAll('a');

    const chapObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });

    chapters.forEach(ch => chapObserver.observe(ch));
  }

  // ===== Join Form Validation =====
  const joinForm = document.getElementById('joinForm');
  if (joinForm) {
    joinForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const required = joinForm.querySelectorAll('[required]');
      let valid = true;

      required.forEach(field => {
        const parent = field.closest('.form-group');
        const err = parent && parent.querySelector('.field-error');

        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = '#e74c3c';
          if (err) err.style.display = 'block';
        } else {
          field.style.borderColor = '';
          if (err) err.style.display = 'none';
        }
      });

      // Checkbox consents
      const consents = joinForm.querySelectorAll('input[type="checkbox"][required]');
      consents.forEach(cb => {
        if (!cb.checked) {
          valid = false;
          cb.parentElement.style.color = '#e74c3c';
        } else {
          cb.parentElement.style.color = '';
        }
      });

      if (valid) {
        showSuccess();
      }
    });

    function showSuccess() {
      const wrap = document.querySelector('.form-section');
      if (!wrap) return;
      wrap.innerHTML = `
        <div style="text-align:center; padding: 60px 20px;">
          <div style="font-size:64px; margin-bottom:20px;">✅</div>
          <h2 style="color:var(--primary); margin-bottom:12px;">가입 신청이 완료되었습니다!</h2>
          <p style="color:var(--text-muted); line-height:1.8; margin-bottom:28px;">
            포텐협동조합에 관심을 가져주셔서 감사합니다.<br>
            담당자가 확인 후 <strong>2주 이내</strong>에 연락드리겠습니다.<br>
            문의: <a href="tel:042-716-5696" style="color:var(--primary);">042-716-5696</a>
          </p>
          <a href="../index.html" class="btn btn-dark">홈으로 돌아가기</a>
        </div>
      `;
    }

    // Real-time validation
    joinForm.querySelectorAll('.form-control').forEach(field => {
      field.addEventListener('input', () => {
        if (field.value.trim()) {
          field.style.borderColor = '';
          const parent = field.closest('.form-group');
          const err = parent && parent.querySelector('.field-error');
          if (err) err.style.display = 'none';
        }
      });
    });
  }

  // ===== Smooth Scroll for anchor links =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

})();
