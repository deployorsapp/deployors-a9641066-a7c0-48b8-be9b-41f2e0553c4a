
(function(){
"use strict";
const A=window.Abq;
const form=document.querySelector("[data-subscribe]");
if(form){
 form.addEventListener("submit",e=>{
  e.preventDefault();
  const input=form.contact;
  const note=form.querySelector("[data-form-note]");
  const btn=form.querySelector("button");
  const v=input.value.trim();
  if(v.length<5){note.textContent="اكتب جوالًا أو بريدًا صحيحًا";return;}
  btn.disabled=true;note.textContent="";
  (async()=>{
   try{
    if(window.Deployors&&Deployors.save)await Deployors.save("subscribers",{contact:v});
    note.textContent="تم اشتراكك، شكرًا لك!";
    input.value="";
   }catch(err){
    note.textContent=err&&err.message?err.message:"تعذر الاشتراك، حاول لاحقًا";
   }finally{btn.disabled=false;}
  })();
 });
}
})();
