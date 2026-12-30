
(function(){
"use strict";
const A=window.Abq;
let cart=[];
const listeners={};
A.on=(ev,fn)=>{(listeners[ev]=listeners[ev]||[]).push(fn);};
A.emit=(ev,data)=>{(listeners[ev]||[]).forEach(fn=>{try{fn(data);}catch(e){}});};
const drawer=document.querySelector("[data-cart]");
const scrim=document.querySelector("[data-scrim]");
const lines=document.querySelector("[data-cart-lines]");
const emptyEl=document.querySelector("[data-cart-empty]");
const totalEl=document.querySelector("[data-cart-total]");
const countEl=document.querySelector("[data-cart-count]");
const bar=document.querySelector("[data-mobile-bar]");
const mTotal=document.querySelector("[data-mobile-total]");
function esc(s){return A.esc(s);}
function totals(){
 const n=cart.reduce((a,l)=>a+l.qty,0);
 const sum=cart.reduce((a,l)=>a+(Number(l.price)||0)*l.qty,0);
 return {n,sum};
}
function render(){
 const {n,sum}=totals();
 countEl.textContent=n;
 totalEl.textContent=sum+" "+A.CURRENCY;
 mTotal.textContent=sum+" "+A.CURRENCY;
 document.body.classList.toggle("has-cart",n>0);
 bar.hidden=n===0;
 if(n===0){lines.innerHTML="";emptyEl.hidden=false;return;}
 emptyEl.hidden=true;
 lines.innerHTML=cart.map(l=>{
  const lineTotal=(Number(l.price)||0)*l.qty;
  return '<div class="sf-line" data-line="'+esc(l.key)+'">'+
   '<div class="thumb"><img data-photo="'+esc(l.photo)+'" alt="'+esc(l.name)+'"></div>'+
   '<div class="meta"><b>'+esc(l.name)+'</b><small>'+esc(l.size)+'</small>'+
   '<span class="qty"><button type="button" data-qty-dec aria-label="إنقاص الكمية">−</button><b>'+l.qty+'</b><button type="button" data-qty-inc aria-label="زيادة الكمية">+</button></span></div>'+
   '<div class="side"><strong>'+lineTotal+' <small style="font-weight:600;color:var(--muted)">'+A.CURRENCY+'</small></strong>'+
   '<button type="button" class="del" data-line-del aria-label="حذف"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m3 0-1 13H7L6 7"/></svg></button></div></div>';
 }).join("");
}
function openDrawer(){
 drawer.hidden=false;scrim.hidden=false;
 const toast=document.querySelector("[data-add-toast]");if(toast)toast.hidden=true;
}
function closeDrawer(){drawer.hidden=true;if(document.querySelector("[data-checkout-view]").hidden)scrim.hidden=true;}
A.addToCart=(product,size,qty,srcEl)=>{
 const key=product.id+"|"+size;
 const ex=cart.find(l=>l.key===key);
 if(ex)ex.qty+=qty;
 else cart.push({key,name:product.name,id:product.id,size,price:Number(product.price)||0,photo:product.photo,qty});
 render();openDrawer();
 const toast=document.querySelector("[data-add-toast]");
 if(toast){document.querySelector("[data-toast-text]").textContent="أُضيف إلى السلة: "+product.name;toast.hidden=false;clearTimeout(toast._t);toast._t=setTimeout(()=>{toast.hidden=true;},2600);}
 A.emit("cart-change",cart);
};
document.addEventListener("click",e=>{
 if(e.target.closest("[data-cart-open]"))openDrawer();
 if(e.target.closest("[data-cart-close]"))closeDrawer();
 if(e.target.closest("[data-toast-cart]")){const t=document.querySelector("[data-add-toast]");if(t)t.hidden=true;openDrawer();}
 if(e.target.closest("[data-line-del]")){
  const row=e.target.closest("[data-line]");if(!row)return;
  cart=cart.filter(l=>l.key!==row.dataset.line);
  render();A.emit("cart-change",cart);
 }
 const inc=e.target.closest("[data-qty-inc]");
 if(inc){
  const row=inc.closest("[data-line]");const l=cart.find(x=>x.key===row.dataset.line);
  if(l){l.qty++;render();A.emit("cart-change",cart);}
 }
 const dec=e.target.closest("[data-qty-dec]");
 if(dec){
  const row=dec.closest("[data-line]");const l=cart.find(x=>x.key===row.dataset.line);
  if(l){l.qty--;if(l.qty<=0)cart=cart.filter(x=>x.key!==l.key);render();A.emit("cart-change",cart);}
 }
 if(e.target.closest("[data-checkout]")){
  if(cart.length===0)return;
  closeDrawer();
  window.Abq.openCheckout();
 }
});
scrim.addEventListener("click",()=>{
 drawer.hidden=true;
 document.querySelector("[data-add-toast]").hidden=true;
 const modal=document.querySelector("[data-modal]");
 if(modal&&!modal.hidden){modal.hidden=true;}
 const cv=document.querySelector("[data-checkout-view]");
 if(cv&&!cv.hidden){cv.hidden=true;}
 scrim.hidden=true;
});
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){
  drawer.hidden=true;
  document.querySelector("[data-modal]").hidden=true;
  document.querySelector("[data-checkout-view]").hidden=true;
  scrim.hidden=true;
 }
});
A.getCart=()=>cart;
A.cartTotals=totals;
A.clearCart=()=>{cart=[];render();A.emit("cart-change",cart);};
render();
})();
