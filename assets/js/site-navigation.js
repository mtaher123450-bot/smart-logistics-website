(function(root){
  const nav=document.getElementById('nav');
  const menu=document.getElementById('menu');
  const scrollBar=document.getElementById('scrollBar');
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let scrollFrame=0;
  let targetTimer=0;

  function updateMenuAccess(open){
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',document.documentElement.lang==='ar'
      ?(open?'إغلاق قائمة التنقل':'فتح قائمة التنقل')
      :(open?'Close navigation menu':'Open navigation menu'));
  }

  function closeMenu(){
    nav.classList.remove('open');
    updateMenuAccess(false);
  }

  function updateActiveNav(){
    const marker=window.scrollY+150;
    const sections=Array.from(document.querySelectorAll('main section[id]'))
      .filter(section=>section.offsetTop<=marker);
    const active=sections.length?sections[sections.length-1].id:'';
    document.querySelectorAll('.nav a[href^="#"]').forEach(link=>{
      const selected=link.getAttribute('href')==='#'+active;
      link.classList.toggle('active',selected);
      if(selected)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }

  function animateTarget(target){
    window.clearTimeout(targetTimer);
    target.classList.remove('nav-target');
    void target.offsetWidth;
    target.classList.add('nav-target');
    targetTimer=window.setTimeout(()=>target.classList.remove('nav-target'),620);
  }

  function navigateToHash(hash,updateHistory=true){
    const id=decodeURIComponent(hash.slice(1));
    const target=document.getElementById(id);
    if(!target)return;
    const run=(smooth)=>{
      if(updateHistory&&window.location.hash!==hash)window.history.pushState(null,'',hash);
      target.scrollIntoView({behavior:smooth&&!reduceMotion.matches?'smooth':'auto',block:'start'});
      animateTarget(target);
      updateActiveNav();
    };
    if(updateHistory&&!reduceMotion.matches&&document.startViewTransition){
      document.startViewTransition(()=>run(false));
    }else{
      run(true);
    }
  }

  function onInternalLinkClick(event){
    const link=event.currentTarget;
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.dataset.skipNavigation==='true')return;
    const hash=link.getAttribute('href');
    if(!hash||!hash.startsWith('#'))return;
    event.preventDefault();
    closeMenu();
    navigateToHash(hash);
  }

  menu.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    updateMenuAccess(open);
  });

  document.querySelectorAll('.nav a[href^="#"], .brand[href^="#"], .head-actions > a[href^="#"]').forEach(link=>{
    link.addEventListener('click',onInternalLinkClick);
  });

  window.addEventListener('scroll',()=>{
    if(scrollFrame)return;
    scrollFrame=requestAnimationFrame(()=>{
      scrollFrame=0;
      const rootElement=document.documentElement;
      const progress=window.scrollY/Math.max(1,rootElement.scrollHeight-rootElement.clientHeight);
      scrollBar.style.transform='scaleX('+progress+')';
      updateActiveNav();
    });
  },{passive:true});

  window.addEventListener('hashchange',()=>{
    navigateToHash(window.location.hash,false);
  });

  window.addEventListener('popstate',()=>{
    navigateToHash(window.location.hash,false);
  });

  root.SLSNavigation=Object.freeze({updateActiveNav,updateMenuAccess,closeMenu,navigateToHash});
  updateMenuAccess(nav.classList.contains('open'));
  updateActiveNav();
})(window);
