'use strict';
document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.navlinks');
if (menu && nav) {
  const close = () => { menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Отвори мени'); nav.classList.remove('open'); };
  menu.addEventListener('click', () => { if (menu.getAttribute('aria-expanded') === 'true') close(); else { menu.setAttribute('aria-expanded','true'); menu.setAttribute('aria-label','Затвори мени'); nav.classList.add('open'); } });
  nav.addEventListener('click', e => { if (e.target.closest('a')) close(); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && nav.classList.contains('open')) {close();menu.focus();} });
}
const period = document.querySelector('.period-switch');
if (period) {
 const setPeriod = months => { period.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.period===months))); document.querySelectorAll('.price-option').forEach(p=>p.hidden=p.dataset.months!==months); };
 period.hidden=false; period.addEventListener('click', e=> {const b=e.target.closest('button[data-period]'); if(b) setPeriod(b.dataset.period);}); setPeriod('12');
}
