
(function(){
"use strict";
const A=window.Abq;
let currentFilter="all",currentSearch="",currentSort="featured";
const favs=new Set();
const grid=document.querySelector("[data-product-grid]");
const results=document.querySelector("[data-results]");
const empty=document.querySelector("[data-empty]");
function filtered(){
 const list=A.getProducts().filter(p=>{
  const okCat=currentFilter==="all"||p.cat===currentFilter;
  const q=currentSearch.trim().toLowerCase();
  const hay=(p.name+" "+p.cat+" "+p.desc+" "+(p.notes||"")).toLowerCase();
  return okCat && (!q||hay.includes(q));
 });
 if(currentSort==="low")list.sort((a,b)=>(Number(a.price)||0)-(Number(b.price)||0));
 else if(currentSort==="high")list.sort((a,b)=>(Number(b.price)||0)-(Number(a.price)||0));
 return list;
}
function render(){
 const list=filtered();
 grid.innerHTML=list.map(A.cardHTML).join("");
 results.textContent="عرض "+list.length+" من "+A.getProducts().length+" عطرًا";
 empty.hidden=list.length!==0;
 document.querySelectorAll("[data-product] img[data-photo]").forEach(()=>{});
 grid.querySelectorAll("[data-fav]").forEach(b=>{
  const id=b.closest("[data-product]").dataset.id;
  b.setAttribute("aria-pressed",favs.has(id)?"true":"false");
 });
}
document.addEventListener("click",e=>{
 const catBtn=e.target.closest("[data-category]");
 if(catBtn){
  currentFilter=catBtn.dataset.category;
  document.querySelectorAll("[data-filters] button").forEach(b=>b.classList.toggle("on",b===catBtn));
  render();
  if(catBtn.closest("[data-cats]")||catBtn.closest(".sf-cats")){
   const s=document.getElementById("products");
   if(s)s.scrollIntoView({behavior:"smooth"});
  }
 }
 if(e.target.closest("[data-fav]")){
  const b=e.target.closest("[data-fav]");
  const card=b.closest("[data-product]");if(!card)return;
  const id=card.dataset.id;
  if(favs.has(id))favs.delete(id);else favs.add(id);
  render();
 }
 if(e.target.closest("[data-add]")&&!e.target.closest("[data-modal]")){
  const card=e.target.closest("[data-product]");if(!card)return;
  const p=A.getProducts().find(x=>x.id===card.dataset.id);if(!p)return;
  window.Abq.addToCart(p,A.sizes[1]||"100 مل",1);
 }
 if(e.target.closest("[data-open]")&&!e.target.closest("button")&&!e.target.closest("a")){
  const card=e.target.closest("[data-product]");if(!card)return;
  const p=A.getProducts().find(x=>x.id===card.dataset.id);if(p)window.Abq.openProduct(p.id);
 }
 if(e.target.closest("[data-clear]")){
  currentFilter="all";currentSearch="";
  document.querySelector("[data-shop-search]").value="";
  render();
 }
});
document.querySelector("[data-shop-search]").addEventListener("input",e=>{currentSearch=e.target.value;render();});
document.querySelector("[data-sort]").addEventListener("change",e=>{currentSort=e.target.value;render();});
window.Abq.rerenderGrid=render;
window.Abq.on("products",()=>{window.Abq.renderCats();render();});
render();

const heroName=document.querySelector("[data-hero-name]"),heroPrice=document.querySelector("[data-hero-price]");
const heroMini=document.querySelector("[data-hero-mini]"),heroMiniPrice=document.querySelector("[data-hero-mini-price]");
const first=A.getProducts()[0],second=A.getProducts()[1];
if(heroName&&first){heroName.textContent=first.name;heroPrice.innerHTML=window.Abq.priceHTML?window.Abq.priceHTML(first):"";const art=document.querySelector(".sf-main .sf-art");if(art){const im=art.querySelector("img");if(im)im.setAttribute("data-photo",first.photo);}}
if(heroMini&&second){heroMini.textContent=second.name;heroMiniPrice.textContent=(second.price||"")+" "+A.CURRENCY;const im=document.querySelector(".sf-mini img");if(im)im.setAttribute("data-photo",second.photo);}
const hAdd=document.querySelector("[data-add-hero]");
if(hAdd)hAdd.addEventListener("click",()=>{if(first)window.Abq.addToCart(first,A.sizes[1],1,hAdd);});
const hDet=document.querySelector("[data-details-hero]");
if(hDet)hDet.addEventListener("click",()=>{if(first)window.Abq.openProduct(first.id);});

const opts=document.querySelectorAll(".sf-opts span");
opts.forEach(s=>s.addEventListener("click",()=>{opts.forEach(x=>x.classList.toggle("on",x===s));}));
})();
