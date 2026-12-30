
(function(){
"use strict";
const A=window.Abq;
const modal=document.querySelector("[data-modal]");
const scrim=document.querySelector("[data-scrim]");
let cur=null,curSize=A.sizes[1],curQty=1;
function esc(s){return A.esc(s);}
function tabHTML(p){
 return '<div class="p-tabs" role="tablist"><button type="button" class="on" data-ptab="desc">الوصف</button><button type="button" data-ptab="specs">المكونات</button><button type="button" data-ptab="ship">الشحن والاسترجاع</button></div>'+
 '<div class="p-pane" data-ppane="desc"><p>'+esc(p.long||p.desc)+'</p></div>'+
 '<div class="p-pane" data-ppane="specs" hidden><p>'+esc(p.notes||"مكونات يحددها المتجر")+'</p><p>العائلة العطرية: '+esc(p.cat)+'</p></div>'+
 '<div class="p-pane" data-ppane="ship" hidden><p>يُجهَّز الطلب ويُشحن من قِبل المتجر، وتُؤكَّد تفاصيل التوصيل وإجراءات الاسترجاع عند تأكيد الطلب.</p></div>';
}
A.openProduct=(id)=>{
 const p=A.getProducts().find(x=>x.id===id);if(!p)return;
 cur=p;curSize=A.sizes[1]||"100 مل";curQty=1;
 modal.innerHTML='<div class="pmodal"><div class="gal"><button type="button" class="close" data-modal-close aria-label="إغلاق">×</button><img data-photo="'+esc(p.photo)+'" alt="'+esc(p.name)+'"></div>'+'<div class="body"><small>'+esc(p.cat)+'</small><h3>'+esc(p.name)+'</h3><p class="desc">'+esc(p.desc)+'</p>'+tabHTML(p)+
 '<div class="p-options"><span>الحجم</span><div class="opt-row" data-sizes>'+A.sizes.map(s=>'<button type="button" class="'+(s===curSize?"on":"")+'" data-size="'+esc(s)+'">'+esc(s)+'</button>').join("")+'</div></div>'+
 '<div class="pm-buy"><span class="qty"><button type="button" data-qty-dec aria-label="إنقاص الكمية">−</button><b data-mqty>'+curQty+'</b><button type="button" data-qty-inc aria-label="زيادة الكمية">+</button></span>'+
 '<strong class="sf-price" data-mprice>'+((Number(p.price)||0)*curQty)+'<small>'+A.CURRENCY+'</small></strong>'+
 '<button type="button" class="btn btn-primary add-big" data-modal-add>أضف للسلة</button></div></div></div>';
 modal.hidden=false;scrim.hidden=true;
};
modal.addEventListener("click",e=>{
 const c=e.target.closest("[data-modal-close]");
 if(c){modal.hidden=true;scrim.hidden=true;return;}
 const tab=e.target.closest("[data-ptab]");
 if(tab){
  modal.querySelectorAll("[data-ptab]").forEach(b=>b.classList.toggle("on",b===tab));
  const name=tab.dataset.ptab;
  modal.querySelectorAll("[data-ppane]").forEach(pa=>{pa.hidden=pa.dataset.ppane!==name;});
 }
 const sz=e.target.closest("[data-size]");
 if(sz){
  curSize=sz.dataset.size;
  modal.querySelectorAll("[data-size]").forEach(b=>b.classList.toggle("on",b===sz));
 }
 const inc=e.target.closest("[data-qty-inc]");
 if(inc){curQty++;modal.querySelector("[data-mqty]").textContent=curQty;updatePrice();}
 const dec=e.target.closest("[data-qty-dec]");
 if(dec){curQty=Math.max(1,curQty-1);modal.querySelector("[data-mqty]").textContent=curQty;updatePrice();}
 const add=e.target.closest("[data-modal-add]");
 if(add&&cur){
  A.addToCart(cur,curSize,curQty);
  modal.hidden=true;
 }
});
function updatePrice(){
 const el=modal.querySelector("[data-mprice]");
 if(el)el.innerHTML=((Number(cur.price)||0)*curQty)+'<small>'+A.CURRENCY+'</small>';
}
})();
