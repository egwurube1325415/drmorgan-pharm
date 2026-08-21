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
});
