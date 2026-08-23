// Small site script: set year and simple form validation
document.addEventListener('DOMContentLoaded',function(){
  const y = new Date().getFullYear();
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = y;

  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',function(e){
      const email = document.getElementById('email');
      if(email && !email.value.includes('@')){
        e.preventDefault();
        alert('Please enter a valid email address.');
      }
    });
  }
  // add loaded class for CSS entrance animations
  document.body.classList.add('is-loaded');
  // smooth scrolling for in-page links
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
    anchor.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href && href.startsWith('#')){
        const target = document.querySelector(href);
        if(target){
          e.preventDefault();
          target.scrollIntoView({behavior:'smooth',block:'start'});
        }
      }
    });
  });

  // close offcanvas after clicking a side link (Bootstrap offcanvas)
  const sideLinks = document.querySelectorAll('.offcanvas .nav-link');
  sideLinks.forEach(link => {
    link.addEventListener('click', function(){
      const off = document.getElementById('sideNav');
      if(off){
        const bsOff = bootstrap.Offcanvas.getInstance(off) || new bootstrap.Offcanvas(off);
        bsOff.hide();
      }
    });
  });

  // keyboard support: allow side navigation items to be focused and activated with Enter
  document.querySelectorAll('.side-item').forEach(el => {
    el.setAttribute('tabindex','0');
    el.addEventListener('keydown', e => {
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        el.click();
      }
    });
  });

  // Mobile drawer toggle (custom offcanvas replacement)
  const mobileNav = document.getElementById('mobileNav');
  const mobileOpenBtns = document.querySelectorAll('.side-menu-btn');
  const mobileCloseBtn = mobileNav && mobileNav.querySelector('.mobile-close');
  function openMobileNav(){
    if(!mobileNav) return;
    // make visible then add open class for transition
    mobileNav.style.display = 'block';
    // allow a tick for transition
    requestAnimationFrame(() => {
      mobileNav.classList.add('open');
      mobileNav.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    });
  }
  function closeMobileNav(){
    if(!mobileNav) return;
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    // hide after transition
    setTimeout(() => { mobileNav.style.display = 'none'; }, 320);
  }
  mobileOpenBtns.forEach(b => b.addEventListener('click', openMobileNav));
  if(mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileNav);
  // close when link clicked
  document.querySelectorAll('#mobileNav .nav-link').forEach(l => l.addEventListener('click', closeMobileNav));
  // close on ESC
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMobileNav(); });

  // Fullscreen hamburger menu overlay
  const hamburger = document.getElementById('hamburger');
  const menuOverlay = document.getElementById('menuOverlay');
  const menuClose = document.getElementById('menuClose');
  const overlayLinks = document.querySelectorAll('.overlay-link');

  function openOverlay(){
    if(!menuOverlay) return;
    menuOverlay.classList.add('open');
    menuOverlay.setAttribute('aria-hidden','false');
    if(hamburger) hamburger.setAttribute('aria-expanded','true');
    document.body.style.overflow = 'hidden';
    // add class to shift layout on large screens
    document.body.classList.add('menu-open');
    // focus first link
    setTimeout(()=>{ if(overlayLinks[0]) overlayLinks[0].focus(); }, 120);
  }
  function closeOverlay(){
    if(!menuOverlay) return;
    menuOverlay.classList.remove('open');
    menuOverlay.setAttribute('aria-hidden','true');
    if(hamburger) hamburger.setAttribute('aria-expanded','false');
    document.body.style.overflow = '';
    // remove layout class
    document.body.classList.remove('menu-open');
    if(hamburger) hamburger.focus();
  }
  if(hamburger) hamburger.addEventListener('click', openOverlay);
  if(menuClose) menuClose.addEventListener('click', closeOverlay);
  overlayLinks.forEach(l=> l.addEventListener('click', closeOverlay));
  document.addEventListener('keydown', e => { if(e.key === 'Escape') { closeOverlay(); closeMobileNav(); } });
});
