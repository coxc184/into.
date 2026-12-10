document.querySelectorAll('.chapter-carousel').forEach(root => {
 const slides = [...root.querySelectorAll('figure')];
 const prev = root.querySelector('[data-prev]'), next = root.querySelector('[data-next]'), count = root.querySelector('.carousel-count');
 let current = 0, start = null;
 const pad = n => String(n).padStart(2,'0');
 function show(n) {
   if (!slides.length) return;
   const target = ((n % slides.length) + slides.length) % slides.length;
   const direction = n >= current ? 1 : -1;
   const changed = target !== current;
   current = target;
   slides.forEach((slide,i) => {slide.hidden = i !== current;});
   slides.forEach(slide => slide.classList.remove('arrive'));
   if(changed){const active=slides[current];active.style.setProperty('--travel',`${direction*22}px`);void active.offsetWidth;active.classList.add('arrive');}
   count.textContent = `${pad(current+1)} / ${pad(slides.length)}`;
   prev.disabled = next.disabled = slides.length <= 1;
 }
 prev.addEventListener('click',()=>show(current-1)); next.addEventListener('click',()=>show(current+1));
 document.addEventListener('keydown', e => {if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return; if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1));}});
 const stage=root.querySelector('.spread');
 stage.addEventListener('touchstart',e=>{start=[e.touches[0].clientX,e.touches[0].clientY];},{passive:true});
 stage.addEventListener('touchend',e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start[0],dy=e.changedTouches[0].clientY-start[1];start=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)show(current+(dx<0?1:-1));},{passive:true});
 stage.addEventListener('touchcancel',()=>{start=null;});show(0);
});