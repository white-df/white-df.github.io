/**
* Template Name: Personal - v4.10.0
* Template URL: https://bootstrapmade.com/personal-free-resume-bootstrap-template/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)

    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  const age = document.getElementById('bio-age');
  if (age) {
    const [year, month, day] = age.previousElementSibling.dateTime.split('-').map(Number);
    const now = new Date();
    const monthNow = now.getMonth() + 1;
    const beforeBirthday = monthNow < month || (monthNow === month && now.getDate() < day);
    age.textContent = ' (' + (now.getFullYear() - year - Number(beforeBirthday)) + ')';
  }

  const navLinks = select('#navbar .nav-link', true);
  const header = select('#header');
  if (header && navLinks.length) {
    const sections = select('body > section', true);
    const home = select('#home-index');
    const showPage = () => {
      const target = document.getElementById(location.hash.slice(1));
      const group = target && target.matches('#resume .cv-group-title') ? target : null;
      const page = group ? group.closest('#resume') : sections.find(item => item === target);
      header.classList.toggle('header-top', Boolean(page));
      if (home) home.hidden = Boolean(page);
      sections.forEach(item => {
        item.classList.toggle('section-show', item === page);
        if (item !== page) item.querySelectorAll('video').forEach(video => video.pause());
      });
      navLinks.forEach(link => {
        const active = link.hash === (page ? '#' + page.id : '#header');
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
      if (group) {
        group.focus({ preventScroll: true });
        group.scrollIntoView();
      } else {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('hashchange', showPage);
    showPage();
  }

  const artFilters = select('#artworks .artwork-filters');
  if (artFilters) {
    const works = select('#artworks .artwork-item', true);
    const years = select('#artworks .artwork-year', true);
    const status = select('#artwork-status');
    const matchesRole = (work, role) => role === 'all' || work.dataset.role === role;
    const updateWorks = () => {
      const role = artFilters.querySelector('input:checked').value;
      let visible = 0;
      works.forEach(work => {
        work.hidden = !matchesRole(work, role);
        if (work.hidden) {
          work.querySelectorAll('video').forEach(video => video.pause());
        } else {
          visible++;
        }
      });
      years.forEach(year => {
        year.hidden = !year.querySelector('.artwork-item:not([hidden])');
      });
      status.textContent = visible + (visible === 1 ? ' work shown' : ' works shown');
    };
    artFilters.querySelectorAll('label').forEach(label => {
      const role = label.querySelector('input').value;
      label.querySelector('small').textContent = works.filter(work => matchesRole(work, role)).length;
    });
    artFilters.addEventListener('change', updateWorks);
    select('#artworks').addEventListener('toggle', event => {
      if (event.target instanceof HTMLDetailsElement && !event.target.open) {
        event.target.querySelectorAll('video').forEach(video => video.pause());
      }
    }, true);
    updateWorks();
    artFilters.hidden = false;
  }

  /**
   * Testimonials slider
   */
  if (select('.testimonials-slider') && typeof Swiper !== 'undefined') new Swiper('.testimonials-slider', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 20
      },

      1200: {
        slidesPerView: 3,
        spaceBetween: 20
      }
    }
  });

  /**
   * Porfolio isotope and filter
   */
  window.addEventListener('load', () => {
    let portfolioContainer = select('.portfolio-container');
    if (portfolioContainer && typeof Isotope !== 'undefined') {
      let portfolioIsotope = new Isotope(portfolioContainer, {
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
      });

      let portfolioFilters = select('#portfolio-flters li', true);

      on('click', '#portfolio-flters li', function(e) {
        e.preventDefault();
        portfolioFilters.forEach(function(el) {
          el.classList.remove('filter-active');
        });
        this.classList.add('filter-active');

        portfolioIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
      }, true);
    }

  });

  /**
   * Initiate portfolio lightbox 
   */
  if (select('.portfolio-lightbox') && typeof GLightbox !== 'undefined') GLightbox({
    selector: '.portfolio-lightbox'
  });

  if (select('.research-figure') && typeof GLightbox !== 'undefined') GLightbox({
    selector: '.research-figure'
  });

  /**
   * Initiate portfolio details lightbox 
   */
  if (select('.portfolio-details-lightbox') && typeof GLightbox !== 'undefined') GLightbox({
    selector: '.portfolio-details-lightbox',
    width: '90%',
    height: '90vh'
  });

  /**
   * Portfolio details slider
   */
  if (select('.portfolio-details-slider') && typeof Swiper !== 'undefined') new Swiper('.portfolio-details-slider', {
    speed: 400,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Initiate Pure Counter 
   */
  if (select('.purecounter') && typeof PureCounter !== 'undefined') new PureCounter();

})()
