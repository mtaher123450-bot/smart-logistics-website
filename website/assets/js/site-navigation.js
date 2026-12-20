(function(root){
  const nav=document.getElementById('nav');
  const menu=document.getElementById('menu');
  const scrollBar=document.getElementById('scrollBar');
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const PAGE_MAP={
    home:'index.html',
    about:'about.html',
    strength:'strength.html',
    tracking:'tracking.html',
    solutions:'solutions.html',
    services:'services.html',
    tools:'tools.html',
    'world-map':'world-map.html',
    insights:'insights.html',
    quote:'quote.html'
  };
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
    const currentPage=document.body.dataset.page||'home';
    const currentFile=PAGE_MAP[currentPage]||'index.html';
    document.querySelectorAll('.nav a[href$=".html"]').forEach(link=>{
      const selected=link.getAttribute('href')===currentFile;
      link.classList.toggle('active',selected);
      if(selected)link.setAttribute('aria-current','page');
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

  function navigateToPage(page){
    const file=PAGE_MAP[page]||page;
    if(!file||file===location.pathname.split('/').pop())return;
    if(reduceMotion.matches){
      location.href=file;
      return;
    }
    const transition=document.createElement('div');
    transition.className='page-transition';
    transition.innerHTML='<span class="transition-panel transition-left"></span><span class="transition-panel transition-right"></span><div class="transition-brand"><img src="./assets/sls-logo-transparent.png" alt="" aria-hidden="true"><strong>SMART LOGISTICS SOLUTIONS (SLS)</strong></div><div class="transition-route"><i></i></div><small>OPENING '+file.replace('.html','').toUpperCase()+'</small>';
    document.body.appendChild(transition);
    document.body.classList.add('page-leave');
    requestAnimationFrame(()=>transition.classList.add('active'));
    window.setTimeout(()=>{location.href=file;},520);
  }

  function navigateToHash(hash,updateHistory=true){
    const id=decodeURIComponent(hash.slice(1));
    if(PAGE_MAP[id]){
      navigateToPage(id);
      return;
    }
    const target=document.getElementById(id);
    if(!target)return;
    const run=(smooth)=>{
      if(updateHistory&&window.location.hash!==hash)window.history.pushState(null,'',hash);
      target.scrollIntoView({behavior:smooth&&!reduceMotion.matches?'smooth':'auto',block:'start'});
      animateTarget(target);
    };
    if(updateHistory&&!reduceMotion.matches&&document.startViewTransition){
      document.startViewTransition(()=>run(false));
    }else{
      run(true);
    }
  }

  function onInternalLinkClick(event,link=event.currentTarget){
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.dataset.skipNavigation==='true')return;
    const href=link.getAttribute('href');
    if(!href)return;
    if(href.startsWith('#')){
      event.preventDefault();
      closeMenu();
      navigateToHash(href);
      return;
    }
    if(href.endsWith('.html')){
      event.preventDefault();
      closeMenu();
      navigateToPage(href);
    }
  }

  menu.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    updateMenuAccess(open);
  });

  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href]');
    if(!link)return;
    onInternalLinkClick(event,link);
  });

  window.addEventListener('scroll',()=>{
    if(scrollFrame)return;
    scrollFrame=requestAnimationFrame(()=>{
      scrollFrame=0;
      const rootElement=document.documentElement;
      const progress=window.scrollY/Math.max(1,rootElement.scrollHeight-rootElement.clientHeight);
      scrollBar.style.transform='scaleX('+progress+')';
    });
  },{passive:true});

  window.addEventListener('hashchange',()=>{
    navigateToHash(window.location.hash,false);
  });

  root.SLSNavigation=Object.freeze({updateActiveNav,updateMenuAccess,closeMenu,navigateToPage,navigateToHash});
  updateMenuAccess(nav.classList.contains('open'));
  updateActiveNav();
  requestAnimationFrame(()=>document.body.classList.add('page-enter'));
  window.setTimeout(()=>document.body.classList.remove('page-enter'),850);
})(window);
