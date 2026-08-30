// Demo FOW — MyM CustomIA Studio
(function(){
  var top=document.querySelector(".top");
  var marcar=function(){top.classList.toggle("solid",scrollY>(top.classList.contains("esconde")?40:30))};
  addEventListener("scroll",marcar,{passive:true});marcar();

  var burger=document.querySelector(".burger"),menu=document.querySelector(".menu-mov");
  if(burger){burger.addEventListener("click",function(){
    burger.classList.toggle("abierto");menu.classList.toggle("abierto");
    document.body.style.overflow=menu.classList.contains("abierto")?"hidden":"";
  });}

  var lang=document.querySelector(".lang");
  if(lang){
    lang.querySelectorAll("li button").forEach(function(b){
      b.addEventListener("click",function(){
        lang.querySelectorAll("li button").forEach(function(x){x.classList.remove("on")});
        b.classList.add("on");
        lang.querySelector(".lang-act").textContent=b.dataset.lang;
        lang.removeAttribute("open");
      });
    });
    document.addEventListener("click",function(e){
      if(!lang.contains(e.target))lang.removeAttribute("open");
    });
  }

  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vis");io.unobserve(e.target)}});
  },{threshold:.12});
  document.querySelectorAll(".rev").forEach(function(el){io.observe(el)});

  var red=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fmt=function(n){return n.toLocaleString("es-AR")};
  var cio=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      var el=e.target,fin=parseInt(el.dataset.count,10),t0=null;
      cio.unobserve(el);
      if(red){el.textContent=fmt(fin);return}
      var paso=function(ts){t0=t0||ts;var p=Math.min((ts-t0)/1300,1);
        el.textContent=fmt(Math.round(fin*(1-Math.pow(1-p,3))));
        if(p<1)requestAnimationFrame(paso)};
      requestAnimationFrame(paso);
    });
  },{threshold:.6});
  document.querySelectorAll("[data-count]").forEach(function(el){cio.observe(el)});

  // Video del hero: carga solo la versión que corresponde; con reduced-motion queda el poster
  var hvid=document.querySelector(".hero-video");
  if(hvid&&!red){
    hvid.src="assets/video/"+(matchMedia("(min-width:768px)").matches?"hero-collage.mp4":"hero-collage-movil.mp4");
    var hio=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){var pr=hvid.play();if(pr)pr.catch(function(){})}
        else hvid.pause();
      });
    },{threshold:.15});
    hio.observe(hvid);
    hvid.addEventListener("playing",function(){hvid.classList.add("listo")},{once:true});
  }

  // Si la foto real existe, se aplica y se borra la etiqueta punteada
  document.querySelectorAll("[data-img]").forEach(function(el){
    var src="assets/img/"+el.dataset.img;
    var im=new Image();
    im.onload=function(){
      el.style.backgroundImage="url('"+src+"')";
      var chip=el.querySelector(".chip");if(chip)chip.remove();
    };
    im.src=src;
  });
})();
