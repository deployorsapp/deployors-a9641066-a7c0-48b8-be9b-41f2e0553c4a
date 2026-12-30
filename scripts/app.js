
(function(){
"use strict";
document.documentElement.classList.add("js");
try{
 const obs=new IntersectionObserver(entries=>{
  entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");obs.unobserve(en.target);}});
 },{threshold:.08});
 document.querySelectorAll(".reveal").forEach(el=>obs.observe(el));
 setTimeout(()=>{document.querySelectorAll(".reveal:not(.in)").forEach(el=>el.classList.add("in"));},2000);
}catch(e){}
const A=window.Abq;
(async function loadOwner(){
 try{
  if(window.Deployors&&Deployors.feed){
   const rows=await Deployors.feed("catalog_products");
   if(Array.isArray(rows)&&rows.length){
    const list=rows.map((r,i)=>{
     const d=(r&&r.data)||r||{};
     const num=Number(d.price);
     return {id:String(d.id||r.id||("real"+i)),name:String(d.name||"منتج المتجر"),cat:String(d.category||(i<A.CATS.length?A.CATS[i]:"عام")),desc:String(d.description||""),long:String(d.description||""),notes:"",price:Number.isFinite(num)&&num>0?num:"",tag:"",photo:(typeof d.photo==="string"&&d.photo)?d.photo:A.PHOTOS[i%A.PHOTOS.length]};
    });
    A.setProducts(list);
   }
  }
 }catch(e){}
})();
})();
