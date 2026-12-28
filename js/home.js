(()=>{
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
all('.wy-row').forEach(r=>r.onclick=r.onmouseenter=()=>all('.wy-row').forEach(x=>x.classList.toggle('on',x==r)));
const vid=$('#exVid'),none=$('#exNone');
const img=$('#exImg'),pick=b=>{all('.hm-pan button').forEach(x=>x.classList.toggle('on',x==b));const k=b.dataset.shot,n=b.querySelector('b').textContent;
img.hidden=!k||k=='video';vid.hidden=k!='video';none.hidden=!!k;
if(k=='video')vid.play().catch(()=>{});else vid.pause();
if(!img.hidden){img.src=`images/screen-${k}.webp`;img.alt=n+' screen'}
if(!k){none.querySelector('h3').textContent=n;none.querySelector('p').textContent=b.querySelector('span').textContent}};
all('.hm-pan button').forEach(b=>b.onclick=()=>pick(b));
all('.hm-tabs button').forEach(t=>t.onclick=()=>{all('.hm-tabs button').forEach(x=>x.setAttribute('aria-selected',x==t));all('.hm-pan').forEach(p=>p.hidden=p.dataset.p!=t.dataset.g);pick($(`.hm-pan[data-p="${t.dataset.g}"] button`))});
pick($('.hm-pan button'));
const top=$('#toTop');top.onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>{const h=document.documentElement;$('#prog').style.width=h.scrollTop/(h.scrollHeight-h.clientHeight)*100+'%';top.hidden=h.scrollTop<600},{passive:true});
})();