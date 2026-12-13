const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (toggle && nav) {
  const closeMenu = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  };

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (nav.classList.contains('open') &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)) {
      closeMenu();
    }
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const craftCards=Array.from(document.querySelectorAll(".craft-card[data-craft-group]"));
const craftSearch=document.getElementById("craft-search");
const craftFilters=Array.from(document.querySelectorAll(".craft-filter"));
const craftResults=document.getElementById("craft-results");
let activeCraftFilter="all";
function updateCraftResults(){
 const query=(craftSearch?.value||"").trim().toLowerCase();let visible=0;
 craftCards.forEach(card=>{
  const groupMatch=activeCraftFilter==="all"||card.dataset.craftGroup===activeCraftFilter;
  const textMatch=!query||card.dataset.craftName.includes(query)||card.textContent.toLowerCase().includes(query);
  const show=groupMatch&&textMatch;card.hidden=!show;if(show)visible++;
 });
 if(craftResults)craftResults.textContent=visible?"Showing "+visible+" of 7 craft categories.":"No matching craft found. Try another search.";
}
craftFilters.forEach(button=>button.addEventListener("click",()=>{
 activeCraftFilter=button.dataset.filter||"all";
 craftFilters.forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active));});
 updateCraftResults();
}));
craftSearch?.addEventListener("input",updateCraftResults);

const blockPrintTrigger=document.querySelector(".craft-open");
const blockPrintPanel=document.getElementById("block-print-products");
const blockPrintClose=document.querySelector(".block-close");
function setBlockPrintOpen(open){
 if(!blockPrintTrigger||!blockPrintPanel)return;
 blockPrintPanel.hidden=!open;
 blockPrintTrigger.setAttribute("aria-expanded",String(open));
 if(open)blockPrintPanel.scrollIntoView({behavior:"smooth",block:"start"});
}
blockPrintTrigger?.addEventListener("click",()=>setBlockPrintOpen(blockPrintPanel.hidden));
blockPrintClose?.addEventListener("click",()=>setBlockPrintOpen(false));
