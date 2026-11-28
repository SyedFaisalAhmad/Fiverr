(function(){
  var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
  $('#y').textContent=new Date().getFullYear();
  var hd=$('#hd'),nv=$('#nv'),bg=$('#bg');
  function onScroll(){hd.classList.toggle('solid',scrollY>40)}onScroll();addEventListener('scroll',onScroll,{passive:true});
  function menu(o){nv.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');hd.classList.toggle('menu',o)}
  bg.onclick=function(){menu(!nv.classList.contains('open'))};
  $$('a',nv).forEach(function(a){a.onclick=function(){menu(false)}});
  addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
  /* product filter */
  function filter(f){$$('.tabs button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===f)});$$('.prod').forEach(function(p){p.hidden=f!=='all'&&p.dataset.c!==f})}
  $$('.tabs button').forEach(function(b){b.onclick=function(){filter(b.dataset.f)}});
  $$('[data-go]').forEach(function(t){t.addEventListener('click',function(){filter(t.dataset.go)})});
  /* reveal on scroll */
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});$$('.rv').forEach(function(el){io.observe(el)})}else{$$('.rv').forEach(function(el){el.classList.add('in')})}
  /* contact form validation */
  $('#f').addEventListener('submit',function(e){
    e.preventDefault();var ok=true;
    $$('[required]',this).forEach(function(el){
      var v=el.value.trim(),bad=!v||(el.type==='email'&&!/^\S+@\S+\.\S+$/.test(v));
      el.setAttribute('aria-invalid',bad);el.parentNode.querySelector('.err').textContent=bad?'Please enter a valid '+el.name+'.':'';if(bad)ok=false});
    if(!ok)return;
    /* TODO: send to Formspree/Netlify Forms: fetch(form.action,{method:'POST',body:new FormData(this)}) */
    $('#ok').classList.add('show');this.reset();
  });
  $('#nl').addEventListener('submit',function(e){e.preventDefault();this.innerHTML='<p>Thank you, you are subscribed.</p>'});
})();