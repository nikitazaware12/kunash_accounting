(()=>{document.querySelectorAll('.fq-chat').forEach(sec=>{const d=[...sec.querySelectorAll('details')];if(!d.length)return;
const box=document.createElement('div');box.className='chat';box.innerHTML='<div class="chat-q"></div><div class="chat-a" aria-live="polite"><p class="me"></p><div class="bot"></div></div>';
d[0].parentElement.parentElement.replaceWith(box);
d.forEach((x,i)=>{const s=x.querySelector('summary'),q=s.textContent.trim();s.remove();const b=document.createElement('button');b.textContent=q;
b.onclick=()=>{box.querySelectorAll('.chat-q button').forEach(y=>y.classList.toggle('on',y==b));box.querySelector('.me').textContent=q;const t=box.querySelector('.bot');t.innerHTML=x.innerHTML;t.style.animation='none';t.offsetHeight;t.style.animation=''};
box.querySelector('.chat-q').append(b);if(!i)b.click()})})})();