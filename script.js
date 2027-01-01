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

const blockPrintPanel=document.getElementById("block-print-products");
const blockPrintClose=document.querySelector(".block-close");
const blockPrintGrid=blockPrintPanel?.querySelector(".block-product-grid");
const blockPrintHeading=blockPrintPanel?.querySelector(".block-products-heading h3");
const blockPrintKicker=blockPrintPanel?.querySelector(".section-kicker");
const originalBlockPrintMarkup=blockPrintGrid?.innerHTML||"";
let publicCatalogueCache=null;
async function getPublicCatalogue(){
 if(publicCatalogueCache)return publicCatalogueCache;
 const [categoriesResponse,productsResponse]=await Promise.all([
  fetch("/api/store/categories",{cache:"no-store"}),
  fetch("/api/store/products",{cache:"no-store"})
 ]);
 if(!categoriesResponse.ok||!productsResponse.ok)throw new Error("Catalogue is not connected yet.");
 const [categories,products]=await Promise.all([categoriesResponse.json(),productsResponse.json()]);
 publicCatalogueCache={categories:categories.categories||[],products:products.products||[]};
 return publicCatalogueCache;
}
function makePublicProductCard(product){
 const article=document.createElement("article");article.className="block-product";
 const photo=document.createElement("div");photo.className="product-photo-placeholder";
 if(product.image_url){const image=document.createElement("img");image.src=product.image_url;image.alt=product.name||"Handmade product";image.loading="lazy";image.style.width="100%";image.style.height="100%";image.style.objectFit="cover";photo.replaceChildren(image)}
 else{const placeholder=document.createElement("span");placeholder.textContent="PRODUCT PHOTO";photo.replaceChildren(placeholder)}
 const info=document.createElement("div");info.className="block-product-info";
 const name=document.createElement("h4");name.textContent=product.name||"Handmade creation";
 const price=document.createElement("p");price.className="product-price";price.textContent="৳"+Number(product.price||0).toLocaleString("en-BD");
 const stock=document.createElement("p");stock.className="product-stock";stock.textContent=Number(product.stock)>0?"Available":"Currently unavailable";
 info.append(name,price,stock);article.append(photo,info);return article;
}
async function openCraftProducts(card){
 if(!blockPrintPanel||!blockPrintGrid)return;
 const craftName=String(card.dataset.craftName||"").trim();
 blockPrintPanel.hidden=false;
 if(blockPrintHeading)blockPrintHeading.textContent="Choose your favourite.";
 if(blockPrintKicker)blockPrintKicker.textContent=craftName.toUpperCase()+" / AVAILABLE DESIGNS";
 blockPrintGrid.replaceChildren();
 try{
  const catalogue=await getPublicCatalogue();
  const category=catalogue.categories.find(item=>String(item.name||"").trim().toLowerCase()===craftName.toLowerCase());
  const products=category?catalogue.products.filter(item=>Number(item.category_id)===Number(category.id)):[];
  if(products.length)products.forEach(product=>blockPrintGrid.append(makePublicProductCard(product)));
  else if(craftName==="block printing")blockPrintGrid.innerHTML=originalBlockPrintMarkup;
  else{const note=document.createElement("p");note.className="product-photo-note";note.textContent="No products have been added to this craft category yet.";blockPrintGrid.append(note)}
 }catch{
  if(craftName==="block printing")blockPrintGrid.innerHTML=originalBlockPrintMarkup;
  else{const note=document.createElement("p");note.className="product-photo-note";note.textContent="Products for this craft will appear here when the catalogue is connected.";blockPrintGrid.append(note)}
 }
 card.setAttribute("aria-expanded","true");
 blockPrintPanel.scrollIntoView({behavior:"smooth",block:"start"});
}
craftCards.forEach(card=>{
 if(card.tagName!=="BUTTON"){card.setAttribute("role","button");card.setAttribute("tabindex","0")}
 card.setAttribute("aria-controls","block-print-products");
 card.addEventListener("click",()=>openCraftProducts(card));
 card.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();openCraftProducts(card)}});
});
blockPrintClose?.addEventListener("click",()=>{if(blockPrintPanel)blockPrintPanel.hidden=true;craftCards.forEach(card=>card.setAttribute("aria-expanded","false"))});


// Homepage featured-products slider: automatically uses products added in Admin.
const heroProductSlider=document.getElementById("hero-product-slider");
if(heroProductSlider){
 let heroSlides=[];let heroSlideIndex=0;let heroSlideTimer=null;
 const renderHeroSlide=()=>{
  if(!heroSlides.length)return;
  const product=heroSlides[heroSlideIndex];
  const card=document.createElement("article");card.className="hero-product-slide";
  const imageWrap=document.createElement("div");imageWrap.className="hero-product-image";
  if(product.image_url){const img=document.createElement("img");img.src=product.image_url;img.alt=product.name||"Creative Creation handmade product";img.loading=heroSlideIndex===0?"eager":"lazy";imageWrap.append(img)}
  else{imageWrap.classList.add("has-no-image");}
  const details=document.createElement("div");details.className="hero-product-details";
  const eyebrow=document.createElement("span");eyebrow.textContent="MADE BY CREATIVE CREATION";
  const name=document.createElement("h2");name.textContent=product.name||"Handmade creation";
  const price=document.createElement("p");price.textContent=product.price!=null?"৳"+Number(product.price).toLocaleString("en-BD"):"";
  const count=document.createElement("span");count.className="hero-product-count";count.textContent=String(heroSlideIndex+1).padStart(2,"0")+" / "+String(heroSlides.length).padStart(2,"0");
  details.append(eyebrow,name,price,count);card.append(imageWrap,details);
  const previous=document.createElement("button");previous.type="button";previous.className="hero-slider-arrow previous";previous.setAttribute("aria-label","Previous product");previous.textContent="←";
  const next=document.createElement("button");next.type="button";next.className="hero-slider-arrow next";next.setAttribute("aria-label","Next product");next.textContent="→";
  previous.addEventListener("click",()=>{heroSlideIndex=(heroSlideIndex-1+heroSlides.length)%heroSlides.length;renderHeroSlide();restartHeroTimer()});
  next.addEventListener("click",()=>{heroSlideIndex=(heroSlideIndex+1)%heroSlides.length;renderHeroSlide();restartHeroTimer()});
  heroProductSlider.replaceChildren(card,previous,next);
 };
 const restartHeroTimer=()=>{
  if(heroSlideTimer)clearInterval(heroSlideTimer);
  if(heroSlides.length>1)heroSlideTimer=setInterval(()=>{heroSlideIndex=(heroSlideIndex+1)%heroSlides.length;renderHeroSlide()},5000);
 };
 getPublicCatalogue().then(catalogue=>{
  heroSlides=(catalogue.products||[]).filter(product=>product&&product.image_url&&product.name);
  if(heroSlides.length){heroProductSlider.classList.add("has-products");renderHeroSlide();restartHeroTimer()}
 }).catch(()=>{ /* Keep the hero intentionally empty until the catalogue is available. */ });
}
