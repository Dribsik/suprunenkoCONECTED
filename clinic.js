(() => {
 const theme=document.getElementById('clinicTheme');
 const apply=dark=>{document.documentElement.dataset.clinicTheme=dark?'dark':'light';if(theme)theme.setAttribute('aria-pressed',String(dark))};
 let dark=false;try{dark=localStorage.getItem('clinicTheme')==='dark'}catch{}
 apply(dark);
 if(theme)theme.addEventListener('click',()=>{dark=!dark;apply(dark);try{localStorage.setItem('clinicTheme',dark?'dark':'light')}catch{}});
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const booking=location.pathname.endsWith('/zapis.html')?document.querySelector('form[action*="formspree.io"]'):null;
 if(booking){
  try{
   const p=JSON.parse(localStorage.getItem('urologProfile')||'{}');
   for(const key of ['name','phone','email']){const field=document.getElementById(key);if(field&&p[key])field.value=p[key]}
  }catch{}
  const status=document.createElement('p');status.setAttribute('role','status');booking.append(status);
  booking.addEventListener('submit',async e=>{
   e.preventDefault();e.stopImmediatePropagation();
   const button=booking.querySelector('[type=submit]');button.disabled=true;status.textContent='Надсилаємо заявку…';
   try{
    const response=await fetch(booking.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(booking)});
    if(!response.ok)throw Error('send');
    try{
     const list=JSON.parse(localStorage.getItem('urologAppointments')||'[]');
     list.unshift({id:Date.now(),name:document.getElementById('name').value,phone:document.getElementById('phone').value,date:document.getElementById('date').value,time:document.getElementById('time').value,service:document.getElementById('service').value,message:document.getElementById('comment').value,status:'Очікує підтвердження'});
     localStorage.setItem('urologAppointments',JSON.stringify(list));
     status.textContent='Заявку надіслано. Очікуйте підтвердження телефоном.';
    }catch{status.textContent='Заявку надіслано. Зберегти копію в браузері не вдалося.'}
    booking.reset();
   }catch{status.textContent='Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте +38 (050) 902-25-63.'}
   finally{button.disabled=false}
  },true);
 }
 if('IntersectionObserver' in window&&!reduced.matches){
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}});
  },{threshold:.12});
  document.querySelectorAll('.quick-info-card,.modern-service-card,.service-page-card,.review-card,.step').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
 }
 if(location.protocol==='file:'&&!reduced.matches){
  document.addEventListener('click',e=>{
   const a=e.target.closest('a[href]');
   if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
   const url=new URL(a.href,location.href);
   if(url.protocol!=='file:'||!url.pathname.endsWith('.html')||url.href===location.href)return;
   e.preventDefault();document.body.classList.add('page-leaving');
   setTimeout(()=>{location.href=url.href},140);
  });
  window.addEventListener('pageshow',()=>document.body.classList.remove('page-leaving'));
 }
 const button=document.getElementById('clinicMenu');
 const nav=document.getElementById('clinicNav');
 if(!button||!nav)return;
 const close=()=>{nav.classList.remove('open');button.setAttribute('aria-expanded','false');button.textContent='☰'};
 button.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  button.setAttribute('aria-expanded',String(open));button.textContent=open?'×':'☰';
 });
 nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();button.focus()}});
 document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!button.contains(e.target))close()});
 window.matchMedia('(min-width:1121px)').addEventListener('change',e=>{if(e.matches)close()});
})();
