// Orange dropdowns for date, time and list fields (browser pickers show blue).
document.querySelectorAll('.dt input[type=date], form select').forEach(el => {
  const isDate = el.type === 'date', wrap = document.createElement('div'), btn = document.createElement('button'), pop = document.createElement('div');
  wrap.className = 'dd'; btn.type = 'button'; btn.className = 'dd-btn'; pop.className = 'dd-pop'; pop.hidden = true;
  el.before(wrap); wrap.append(btn, el, pop); el.classList.add('dd-native'); el.tabIndex = -1;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let month = new Date(today.getFullYear(), today.getMonth(), 1);
  const pad = n => String(n).padStart(2, '0');
  const label = () => btn.textContent = isDate ? (el.value ? new Date(el.value + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : 'Choose a date') : el.options[el.selectedIndex].text;
  const item = (text, fn, parent) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.onclick = e => { e.preventDefault(); e.stopPropagation(); fn(); }; parent.append(b); return b; };
  const pick = v => { el.value = v; label(); pop.hidden = true; btn.focus(); };
  const draw = () => {
    pop.textContent = '';
    if (!isDate) return [...el.options].forEach(o => item(o.text, () => pick(o.value), pop));
    const head = document.createElement('div'), grid = document.createElement('div'); head.className = 'dd-head'; grid.className = 'dd-cal'; pop.append(head, grid);
    item('‹', () => { month.setMonth(month.getMonth() - 1); draw(); }, head).disabled = month <= today;
    head.append(month.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }));
    item('›', () => { month.setMonth(month.getMonth() + 1); draw(); }, head);
    'Su Mo Tu We Th Fr Sa'.split(' ').forEach(d => grid.append(Object.assign(document.createElement('span'), { textContent: d })));
    for (let i = 0; i < month.getDay(); i++) grid.append(document.createElement('span'));
    const last = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    for (let n = 1; n <= last; n++) item(n, () => pick(`${month.getFullYear()}-${pad(month.getMonth() + 1)}-${pad(n)}`), grid).disabled = new Date(month.getFullYear(), month.getMonth(), n) < today;
  };
  btn.onclick = e => { e.preventDefault(); const open = pop.hidden; document.querySelectorAll('.dd-pop').forEach(p => p.hidden = true); if (open) { draw(); pop.hidden = false; } };
  document.addEventListener('click', e => { if (!wrap.contains(e.target)) pop.hidden = true; });
  wrap.addEventListener('keydown', e => { if (e.key === 'Escape') { pop.hidden = true; btn.focus(); } });
  el.addEventListener('invalid', e => { e.preventDefault(); btn.classList.add('dd-err'); btn.focus(); });
  el.addEventListener('change', label);
  el.form?.addEventListener('reset', () => setTimeout(label));
  btn.addEventListener('focus', () => btn.classList.remove('dd-err'));
  label();
});
