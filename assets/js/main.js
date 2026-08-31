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

  // Flechas de la vitrina de vinos (solo escritorio)
  var tira=document.querySelector(".vitrina .tira");
  if(tira){
    var flechas=document.querySelectorAll(".vitrina .flecha");
    flechas.forEach(function(f){
      f.addEventListener("click",function(){
        tira.scrollBy({left:f.classList.contains("der")?tira.clientWidth:-tira.clientWidth,behavior:red?"auto":"smooth"});
      });
    });
    // atenuar la flecha del extremo alcanzado
    var marcarFlechas=function(){
      var max=tira.scrollWidth-tira.clientWidth;
      flechas.forEach(function(f){
        f.classList.toggle("apagada",f.classList.contains("izq")?tira.scrollLeft<=4:tira.scrollLeft>=max-4);
      });
    };
    tira.addEventListener("scroll",marcarFlechas,{passive:true});
    marcarFlechas();

    // Entrada simple: todas las tarjetas aparecen la primera vez que la sección entra
    var vitrina=tira.closest(".vitrina");
    var cartas=[].slice.call(tira.querySelectorAll(".vcard"));
    if(red){vitrina.classList.add("viva")}
    else{
      var vobs=new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(e.isIntersecting){vitrina.classList.add("viva");vobs.disconnect()}
        });
      },{threshold:.2});
      vobs.observe(vitrina);
    }

    // Tarjeta activa en móvil: la centrada por el snap dibuja su contorno
    if(!matchMedia("(min-width:768px)").matches){
      var aTick=false;
      var marcarActiva=function(){
        var centro=tira.scrollLeft+tira.clientWidth/2,mejor=null,dist=1e9;
        cartas.forEach(function(c){
          var d=Math.abs(c.offsetLeft+c.offsetWidth/2-centro);
          if(d<dist){dist=d;mejor=c}
        });
        cartas.forEach(function(c){c.classList.toggle("activa",c===mejor)});
      };
      tira.addEventListener("scroll",function(){
        if(!aTick){aTick=true;requestAnimationFrame(function(){aTick=false;marcarActiva()})}
      },{passive:true});
      marcarActiva();
    }

    // Auto-avance en móvil: se frena definitivamente al primer toque y no corre fuera de pantalla
    if(!red&&!matchMedia("(min-width:768px)").matches){
      var vivo=true,alaVista=false;
      ["pointerdown","touchstart","wheel"].forEach(function(ev){
        tira.addEventListener(ev,function(){vivo=false},{passive:true,once:true});
      });
      var vio=new IntersectionObserver(function(es){
        es.forEach(function(e){alaVista=e.isIntersecting});
      },{threshold:.4});
      vio.observe(tira);
      var auto=setInterval(function(){
        if(!vivo){clearInterval(auto);vio.disconnect();return}
        if(!alaVista)return;
        var c=tira.querySelector(".vcard");
        var paso=(c?c.getBoundingClientRect().width:280)+16;
        if(tira.scrollLeft>=tira.scrollWidth-tira.clientWidth-4)tira.scrollTo({left:0,behavior:"smooth"});
        else tira.scrollBy({left:paso,behavior:"smooth"});
      },4000);
    }
  }

  // Video del hero: carga solo la versión que corresponde; con reduced-motion queda el poster
  var hvid=document.querySelector(".hero-video");
  if(hvid&&!red){
    var hancho=matchMedia("(min-width:768px)").matches;
    hvid.poster="assets/img/poster-hero"+(hancho?"":"-movil")+".webp";
    var hio=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){var pr=hvid.play();if(pr)pr.catch(function(){})}
        else hvid.pause();
      });
    },{threshold:.15});
    hio.observe(hvid);
    hvid.addEventListener("playing",function(){hvid.classList.add("listo")},{once:true});
    // el src recién tras load: que el video no compita con el poster (LCP) por la red
    var hcargar=function(){
      hvid.src="assets/video/hero-collage"+(hancho?"":"-movil")+".mp4";
      var hp=hvid.play();if(hp)hp.catch(function(){});
    };
    var hprog=function(){setTimeout(hcargar,2000)};
    if(document.readyState==="complete")hprog();
    else addEventListener("load",hprog,{once:true});
  }

  // La experiencia: video de fondo (solo la versión que corresponde) + entrada escalonada
  var exp=document.querySelector(".experiencia"),evid=document.querySelector(".exp-video");
  if(exp){
    if(red){exp.classList.add("viva")}
    else{
      var eobs=new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(e.isIntersecting){exp.classList.add("viva");eobs.disconnect()}
        });
      },{threshold:.25});
      eobs.observe(exp);
    }
  }
  if(evid&&!red){
    var expVista=false;
    var eio=new IntersectionObserver(function(es){
      es.forEach(function(e){
        expVista=e.isIntersecting;
        if(e.isIntersecting){var ep=evid.play();if(ep)ep.catch(function(){})}
        else evid.pause();
      });
    },{threshold:.15});
    eio.observe(evid);
    evid.addEventListener("playing",function(){evid.classList.add("listo")},{once:true});
    // el src recién tras load, por la misma razón que el video del hero
    var ecargar=function(){
      evid.src="assets/video/"+(matchMedia("(min-width:768px)").matches?"experiencia.mp4":"experiencia-movil.mp4");
      if(expVista){var ep2=evid.play();if(ep2)ep2.catch(function(){})}
    };
    var eprog=function(){setTimeout(ecargar,2000)};
    if(document.readyState==="complete")eprog();
    else addEventListener("load",eprog,{once:true});
  }

  // Retrato flotante: aparece solo mientras la historia está a la vista
  var retrato=document.querySelector(".retrato"),historia=document.querySelector(".historia");
  if(retrato&&historia){
    var rvid=retrato.querySelector("video");
    if(rvid){
      var rcargar=function(){rvid.src="assets/video/fabricio-retrato.mp4"};
      if(document.readyState==="complete")rcargar();
      else addEventListener("load",rcargar,{once:true});
    }
    var hobs=new IntersectionObserver(function(es){
      es.forEach(function(e){
        retrato.classList.toggle("visible",e.isIntersecting);
        if(rvid){
          if(e.isIntersecting&&!red){var rp=rvid.play();if(rp)rp.catch(function(){})}
          else rvid.pause();
        }
      });
    },{threshold:.35});
    hobs.observe(historia);
  }

  // Demo de una sola página: la navegación queda visible pero inerte (solo en la home)
  if(document.querySelector(".hero")){
    document.querySelectorAll(".nav-desk a,.menu-mov a,.btn-tienda,.menu-mov .btn-p,.vcard,.vitrina .btn,.hero-cta a,.retrato").forEach(function(a){
      a.addEventListener("click",function(e){e.preventDefault()});
    });
  }

  // Coreografía de entrada de la historia: una sola vez
  if(historia){
    if(red){historia.classList.add("viva")}
    else{
      var cobs=new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(e.isIntersecting){historia.classList.add("viva");cobs.disconnect()}
        });
      },{threshold:.25});
      cobs.observe(historia);
    }
  }

  // Parallax sutil de la foto de la historia (solo PC): la foto va ~20px más lenta
  var fotoH=historia?historia.querySelector(".foto"):null;
  if(fotoH&&!red&&matchMedia("(min-width:900px)").matches){
    var pTick=false;
    var parallax=function(){
      pTick=false;
      var r=historia.getBoundingClientRect();
      var p=(r.top+r.height/2-innerHeight/2)/innerHeight;
      var y=Math.max(-20,Math.min(20,p*20));
      fotoH.style.setProperty("--par",y.toFixed(1)+"px");
    };
    addEventListener("scroll",function(){if(!pTick){pTick=true;requestAnimationFrame(parallax)}},{passive:true});
    parallax();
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
