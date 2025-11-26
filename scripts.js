// Typing (headline)
(function(){
  const name = "Jorethy Otero";
  const el = document.querySelector('.hero-text h1') || document.querySelector('#typing');
  if(el){
    el.innerHTML = ""; // we'll type into it
    let i=0;
    function step(){
      if(i <= name.length){
        el.innerHTML = "Hello — I'm <span class='accent'>" + name.slice(0,i) + "</span>";
        i++;
        setTimeout(step, 90);
      }
    }
    step();
  }
})();

// Dark mode toggle
(function(){
  const toggle = document.getElementById('themeToggle') || document.getElementById('themeToggle') || document.querySelector('.toggle');
  const root = document.documentElement;
  const body = document.body;
  // init from localStorage
  if(localStorage.getItem('theme') === 'dark'){ body.classList.add('dark'); }
  if(toggle){
    toggle.addEventListener('click', ()=>{
      body.classList.toggle('dark');
      if(body.classList.contains('dark')) localStorage.setItem('theme','dark');
      else localStorage.removeItem('theme');
    });
  }
})();

// Scroll reveal
(function(){
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, {threshold: 0.12});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
})();

// smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', ev=>{
    ev.preventDefault();
    const t = document.querySelector(a.getAttribute('href'));
    if(t) t.scrollIntoView({behavior:'smooth', block:'start'});
  });
});
