(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  var $=function(s){return document.querySelector(s);},$$=function(s){return [].slice.call(document.querySelectorAll(s));};
  $('#year').textContent=new Date().getFullYear();

  /* nav: active section + close mobile menu on tap */
  var links=$$('.nav-link'),map={};
  links.forEach(function(l){map[l.getAttribute('href').slice(1)]=l;});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){links.forEach(function(l){l.classList.remove('active');});
      if(map[e.target.id])map[e.target.id].classList.add('active');}});},{rootMargin:'-45% 0px -50% 0px'});
  Object.keys(map).forEach(function(id){var s=document.getElementById(id);if(s)io.observe(s);});
  var menu=$('#menu');
  links.forEach(function(l){l.addEventListener('click',function(){
    if(menu.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(menu).hide();});});

  /* scroll progress, sticky nav style, back-to-top, hero parallax */
  var nav=$('.site-nav'),bar=$('#progress'),topBtn=$('#toTop'),heroImg=$('#heroImg'),mx=0,my=0,queued=false;
  function frame(){queued=false;
    var y=window.scrollY,max=document.documentElement.scrollHeight-innerHeight;
    bar.style.transform='scaleX('+(max>0?y/max:0)+')';
    nav.classList.toggle('scrolled',y>40);
    topBtn.classList.toggle('show',y>600);
    if(!reduce&&y<innerHeight*1.3)heroImg.style.transform='translate3d('+mx+'px,'+(y*.18+my)+'px,0)';}
  function queue(){if(!queued){queued=true;requestAnimationFrame(frame);}}
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);frame();
  topBtn.addEventListener('click',function(){scrollTo({top:0,behavior:reduce?'auto':'smooth'});});
  if(!reduce&&fine)$('#home').addEventListener('mousemove',function(e){
    mx=(e.clientX/innerWidth-.5)*-18;my=(e.clientY/innerHeight-.5)*-12;queue();});

  /* typing line in hero */
  var words=['performance marketing','paid social campaigns','data-driven reporting','audience and funnel analysis'];
  var el=$('#typed'),wi=0,ci=words[0].length,del=true;
  function type(){
    var w=words[wi],t=del?35:70;
    ci+=del?-1:1;el.textContent=w.slice(0,ci);
    if(!del&&ci===w.length){del=true;t=1700;}
    else if(del&&ci===0){del=false;wi=(wi+1)%words.length;t=350;}
    setTimeout(type,t);}
  if(!reduce)setTimeout(type,2200);

  /* scroll reveal with stagger; classes are removed afterwards so hover transitions stay snappy */
  if(!reduce){
    var sel=['.section-head','#about .col-lg-7>*','.about-img','.skill-card','.chips>span','.t-item','.project-card','.cta-band','#contact .col-lg-6:first-child>*','.contact-form'];
    var obs=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return;var t=e.target;t.classList.add('in');obs.unobserve(t);
      var d=parseFloat(t.style.getPropertyValue('--d'))||0;
      setTimeout(function(){t.classList.remove('reveal','reveal-img','in');t.style.removeProperty('--d');},1300+d*1000);});},{threshold:.12});
    sel.forEach(function(s){$$(s).forEach(function(n,i){
      if(!n.classList.contains('reveal-img'))n.classList.add('reveal');
      n.style.setProperty('--d',((i%4)*.09)+'s');obs.observe(n);});});
  }

  /* cursor spotlight on skill cards, tilt on project cards */
  if(fine&&!reduce){
    $$('.skill-card').forEach(function(c){c.addEventListener('mousemove',function(e){
      var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');});});
    $$('.tilt').forEach(function(c){
      c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();
        var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        c.style.transform='perspective(900px) rotateX('+(-y*5)+'deg) rotateY('+(x*6)+'deg) translateY(-4px)';});
      c.addEventListener('mouseleave',function(){c.style.transform='';});});
  }

  /* project image preview */
  var modal=bootstrap.Modal.getOrCreateInstance($('#previewModal'));
  $$('.p-thumb').forEach(function(b){b.addEventListener('click',function(){
    $('#previewImg').src=b.dataset.preview;$('#previewImg').alt=b.dataset.title;
    $('#previewTitle').textContent=b.dataset.title;modal.show();});});

  /* contact form: opens WhatsApp with a prefilled message (no backend needed) */
  var form=$('#contactForm'),note=$('#formNote'),WA='918089481605';
  form.addEventListener('submit',function(e){
    e.preventDefault();var ok=true;
    $$('#contactForm input,#contactForm textarea').forEach(function(f){
      var v=f.value.trim(),bad=(f.required&&!v)||(f.type==='email'&&v&&!/^\S+@\S+\.\S+$/.test(v));
      f.classList.toggle('is-invalid',bad);if(bad)ok=false;});
    if(!ok){note.textContent='Please add your name and message, and check the email address if you entered one.';return;}
    var n=form.name.value.trim(),m=form.msg.value.trim(),em=form.email.value.trim();
    var text='Hi Ansif, I found your portfolio website.\n\nName: '+n+(em?'\nEmail: '+em:'')+'\n\nMessage: '+m;
    var url='https://wa.me/'+WA+'?text='+encodeURIComponent(text);
    var w=window.open(url,'_blank','noopener');if(!w)location.href=url;
    note.textContent='Opening WhatsApp with your message. Just press send there.';
  });
})();
