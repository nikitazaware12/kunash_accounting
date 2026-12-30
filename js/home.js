(()=>{
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
all('.wy-row').forEach(r=>r.onclick=r.onmouseenter=()=>all('.wy-row').forEach(x=>x.classList.toggle('on',x==r)));
const img=$('#exImg'),pick=b=>{all('.hm-pan button').forEach(x=>x.classList.toggle('on',x==b));const k=b.dataset.shot,vid=$('#exVid');img.hidden=k=='video';vid.hidden=!img.hidden;if(img.hidden)vid.play().catch(()=>{});else{vid.pause();img.src=`images/screen-${k}.webp`;img.alt=b.querySelector('b').textContent+' screen'}};
all('.hm-pan button').forEach(b=>b.onclick=()=>pick(b));
all('.hm-tabs button').forEach(t=>t.onclick=()=>{all('.hm-tabs button').forEach(x=>x.setAttribute('aria-selected',x==t));all('.hm-pan').forEach(p=>p.hidden=p.dataset.p!=t.dataset.g);pick($(`.hm-pan[data-p="${t.dataset.g}"] button`))});
pick($('.hm-pan button'));
const top=$('#toTop');top.onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>{const h=document.documentElement;$('#prog').style.width=h.scrollTop/(h.scrollHeight-h.clientHeight)*100+'%';top.hidden=h.scrollTop<600},{passive:true});
})();