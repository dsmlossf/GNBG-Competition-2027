"use strict";
const pairs=[
  [1,"single","Single component",1,"Aligned quadratic control"],
  [2,"single","Single component",1,"Nonlinear growth with block interactions"],
  [3,"single","Single component",1,"Strong anisotropy and asymmetric dense interactions"],
  [4,"competition","Component competition",3,"Rotated component competition"],
  [5,"competition","Component competition",5,"Mixed growth and interaction structures"],
  [6,"competition","Component competition",10,"Heterogeneous conditioning, growth and scales"],
  [7,"asymmetry","Asymmetry & growth",1,"Asymmetric chain interaction and outer growth"],
  [8,"asymmetry","Asymmetry & growth",3,"Heterogeneous growth and interaction profiles"],
  [9,"asymmetry","Asymmetry & growth",5,"Clustered heterogeneous competition"],
  [10,"decoys","Near-optimal competitors",5,"Stiff global component and broad competing components"],
  [11,"decoys","Near-optimal competitors",10,"Separated near-optimal component competition"],
  [12,"decoys","Near-optimal competitors",10,"Combined mixed structures and small depth gaps"]
];
const regimeBlocks=[...document.querySelectorAll('.regime-fold')];
const expandButton=document.getElementById('expand-functions');
function syncExpand(){const visible=regimeBlocks.filter(b=>!b.hidden);const all=visible.every(b=>b.open&&[...b.querySelectorAll('.pair-fold')].every(p=>p.open));expandButton.textContent=all?'Collapse all function details':'Expand all function details';expandButton.setAttribute('aria-expanded',String(all));}
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
 const group=button.dataset.group;
 document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
 regimeBlocks.forEach(block=>{block.hidden=group!=='all'&&block.dataset.regime!==group;if(group!=='all'&&!block.hidden)block.open=true;});
 document.getElementById('filter-status').textContent=group==='all'?'Showing all 12 paired configurations.':'Showing 3 paired configurations in this regime.';syncExpand();
}));
expandButton.addEventListener('click',()=>{const visible=regimeBlocks.filter(b=>!b.hidden);const open=expandButton.getAttribute('aria-expanded')!=='true';visible.forEach(b=>{b.open=open;b.querySelectorAll('.pair-fold').forEach(p=>p.open=open);});syncExpand();});
document.getElementById('suite-groups').addEventListener('toggle',syncExpand,true);
const dimension=document.getElementById('dimension-select');
dimension.addEventListener('change',()=>{
  const d=Number(dimension.value);
  document.getElementById('budget-run').textContent=(d*10000).toLocaleString('en-US');
  document.getElementById('budget-total').textContent=(d*10000*24*30).toLocaleString('en-US');
});
const menu=document.querySelector('.menu-toggle'), nav=document.getElementById('nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');nav.classList.remove('open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='false';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
const feedSearch=document.getElementById('feed-search');
let feedCategory='all';
function renderFeed(){
  const query=feedSearch.value.trim().toLowerCase();let visible=0;
  document.querySelectorAll('.feed-card').forEach(card=>{
    const match=(feedCategory==='all'||card.dataset.topic===feedCategory)&&((card.dataset.search+' '+card.textContent).toLowerCase().includes(query));
    card.hidden=!match;if(match)visible++;
  });
  document.getElementById('feed-status').textContent='Showing '+visible+' of 6 information cards.';
  document.getElementById('feed-empty').hidden=visible!==0;
}
document.querySelectorAll('[data-feed]').forEach(button=>button.addEventListener('click',()=>{
  feedCategory=button.dataset.feed;
  document.querySelectorAll('[data-feed]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});renderFeed();
}));
feedSearch.addEventListener('input',renderFeed);
document.getElementById('reset-feed').addEventListener('click',()=>{feedSearch.value='';document.querySelector('[data-feed="all"]').click();feedSearch.focus();});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){closeMenu();return;}
  if(event.key==='/'&&!event.metaKey&&!event.ctrlKey&&!event.altKey&&!/input|textarea|select/i.test(document.activeElement.tagName)&&!document.activeElement.isContentEditable){event.preventDefault();feedSearch.focus();}
});
const geometrySlider=document.getElementById('geometry-slider');
function updateGeometry(){const v=Number(geometrySlider.value);document.getElementById('warp-image').style.clipPath='inset(0 0 0 '+v+'%)';document.getElementById('compare-divider').style.left=v+'%';}
geometrySlider.addEventListener('input',updateGeometry);
const hitSlider=document.getElementById('hit-slider');
function updateScore(){const pct=Number(hitSlider.value),score=Math.log(100/Math.max(pct,1))/Math.log(100);document.getElementById('hit-percent').textContent=pct+'%';document.getElementById('target-score').textContent=score.toFixed(3);}
hitSlider.addEventListener('input',updateScore);
document.querySelectorAll('[data-venue]').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('[data-venue]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
 document.getElementById('result-venue-title').textContent=button.dataset.venue+' results will appear here.';
}));
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('current',a.getAttribute('href')==='#'+entry.target.id));}});},{rootMargin:'-20% 0px -65% 0px'});
 document.querySelectorAll('section[id]').forEach(el=>observer.observe(el));
}
syncExpand();renderFeed();updateGeometry();updateScore();
