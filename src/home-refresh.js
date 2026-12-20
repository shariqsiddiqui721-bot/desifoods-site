(()=> {
 const lang = document.getElementById('lang');
 const locale = {ro:'ur-Latn',en:'en',ur:'ur'};
 function apply(key){if(!locale[key])key='ro';document.documentElement.dataset.lang=key;document.documentElement.lang=locale[key];lang.value=key;try{localStorage.setItem('lang',key)}catch{}}
 let first='ro';try{first=localStorage.getItem('lang')||'ro'}catch{}
 apply(first);lang.addEventListener('change',()=>apply(lang.value));
 const buttons=[...document.querySelectorAll('[data-filter]')];
 const cards=[...document.querySelectorAll('[data-dish]')];
 buttons.forEach(button=>button.addEventListener('click',()=>{
  const f=button.dataset.filter;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  let total=0;cards.forEach(c=>{c.hidden=!(f==='all'||c.dataset.dish==='both'||c.dataset.dish===f); if(!c.hidden)total++;});
  document.getElementById('filter-status').textContent=String(total);
 }));
})();
