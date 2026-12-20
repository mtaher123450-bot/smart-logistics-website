(function(){
  const loader=document.getElementById('siteLoader');
  if(!loader)return;
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const started=performance.now();
  const minimumDelay=reduceMotion?120:2200;
  const stage=document.getElementById('loaderStage');
  const progress=document.getElementById('loaderProgress');
  const percent=document.getElementById('loaderPercent');
  const stages=document.documentElement.lang==='ar'
    ?['نجهز مسارك','نراجع الميناء والجمارك','ننظم الشحن والتسليم','الموقع جاهز']
    :['Preparing your route','Checking port & customs','Coordinating freight & delivery','Website ready'];
  let stageIndex=0;
  let progressTimer=0;

  function updateProgress(value){
    const rounded=Math.round(value);
    progress.querySelector('i').style.transform='scaleX('+rounded/100+')';
    progress.setAttribute('aria-valuenow',String(rounded));
    percent.textContent=rounded+'%';
    const nextIndex=Math.min(stages.length-1,Math.floor(rounded/26));
    if(nextIndex!==stageIndex){
      stageIndex=nextIndex;
      stage.textContent=stages[stageIndex];
    }
  }

  function animateProgress(){
    const duration=reduceMotion?0:2400;
    const start=performance.now();
    const step=now=>{
      const ratio=duration?Math.min(1,(now-start)/duration):1;
      updateProgress(100*(1-Math.pow(1-ratio,2)));
      if(ratio<1)progressTimer=requestAnimationFrame(step);
    };
    progressTimer=requestAnimationFrame(step);
  }

  function finishLoading(){
    const remaining=Math.max(0,minimumDelay-(performance.now()-started));
    window.setTimeout(()=>{
      cancelAnimationFrame(progressTimer);
      updateProgress(100);
      document.body.classList.add('site-ready','is-sequencing');
      document.body.classList.remove('is-loading');
      loader.classList.add('is-leaving');
      Array.from(document.querySelectorAll('main section[id]')).forEach((section,index)=>{
        section.style.setProperty('--load-step',String(index));
      });
      window.setTimeout(()=>loader.remove(),reduceMotion?0:480);
      window.setTimeout(()=>document.body.classList.remove('is-sequencing'),reduceMotion?0:1450);
    },remaining);
  }

  animateProgress();
  let loaderSeen=false;
  try{loaderSeen=sessionStorage.getItem('sls-loader-seen')==='1';}
  catch(error){console.error('SLS opening-screen preference could not be read.',error);}
  if(loaderSeen){
    loader.remove();
    document.body.classList.remove('is-loading');
    document.body.classList.add('site-ready');
    return;
  }
  try{sessionStorage.setItem('sls-loader-seen','1');}
  catch(error){console.error('SLS opening-screen preference could not be saved.',error);}
  if(document.readyState==='complete')finishLoading();
  else window.addEventListener('load',finishLoading,{once:true});
})();
