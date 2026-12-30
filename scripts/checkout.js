
(function(){
"use strict";
const A=window.Abq;
const cv=document.querySelector("[data-checkout-view]");
const scrim=document.querySelector("[data-scrim]");
let step=1,orderData=null;
function esc(s){return A.esc(s);}
function verifyField(input){
 const v=input.value.trim();
 let msg="";
 if(input.name==="name"){if(v.length<2)msg="اكتب الاسم الكامل";}
 if(input.name==="phone"){if(!/^[0-9+\-\s]{8,16}$/.test(v))msg="رقم جوال صحيح (أرقام فقط)";}
 if(input.name==="city"){if(v.length<2)msg="اكتب المدينة";}
 if(input.name==="address"){if(v.length<5)msg="اكتب عنوانًا واضحًا";}
 return msg;
}
function reviewHTML(){
 const {sum,n}=A.cartTotals();
 const lines=A.getCart().map(l=>'<div class="rl"><span>'+esc(l.name)+' × '+l.qty+'</span><span>'+((Number(l.price)||0)*l.qty)+' '+A.CURRENCY+'</span></div>').join("");
 return '<div class="review"><b>مراجعة الطلب</b>'+lines+'<div class="total"><span>الإجمالي ('+n+' قطع)</span><span>'+sum+' '+A.CURRENCY+'</span></div></div>'+
 '<div class="review"><b>بيانات الاستلام</b><div class="rl"><span>الاسم</span><span>'+esc(orderData.name)+'</span></div><div class="rl"><span>الجوال</span><span>'+esc(orderData.phone)+'</span></div><div class="rl"><span>المدينة</span><span>'+esc(orderData.city)+'</span></div><div class="rl"><span>العنوان</span><span>'+esc(orderData.address)+'</span></div></div>';
}
function buildStep1(){
 cv.innerHTML='<div class="checkcard"><header><h3>إتمام الطلب</h3><button type="button" data-check-close aria-label="إغلاق">×</button></header><div class="check-steps"><span class="on"></span><span></span><span></span></div>'+
 '<form novalidate data-check-form>'+
 '<div class="frow"><label for="cf-name">الاسم الكامل</label><input id="cf-name" name="name" type="text" autocomplete="name" placeholder="مثال: سارة العتيبي"><span class="err" data-err="name"></span></div>'+
 '<div class="frow"><label for="cf-phone">رقم الجوال</label><input id="cf-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="مثال: 05xxxxxxxx"><span class="err" data-err="phone"></span></div>'+
 '<div class="fgrid2"><div class="frow"><label for="cf-city">المدينة</label><input id="cf-city" name="city" type="text" autocomplete="address-level2" placeholder="الرياض"><span class="err" data-err="city"></span></div>'+
 '<div class="frow"><label for="cf-address">العنوان</label><input id="cf-address" name="address" type="text" autocomplete="street-address" placeholder="الحي، الشارع"><span class="err" data-err="address"></span></div></div>'+
 '<button class="btn btn-primary" type="submit" data-review-btn>مراجعة الطلب</button></form></div>';
 step=1;orderData=null;
}
function buildStep2(){
 cv.innerHTML='<div class="checkcard"><header><h3>مراجعة وتأكيد</h3><button type="button" data-check-close aria-label="إغلاق">×</button></header><div class="check-steps"><span class="on"></span><span class="on"></span><span></span></div>'+
 reviewHTML()+
 '<button class="btn btn-primary" type="button" data-confirm-order>تأكيد الطلب</button>'+
 '<button class="btn btn-ghost" type="button" data-back-step>رجوع لتعديل البيانات</button></div>';
 step=2;
}
function successHTML(res){
 const {sum,n}=A.cartTotals();
 const items=A.getCart().map(l=>'<div class="rl"><span>'+esc(l.name)+' × '+l.qty+'</span><span>'+((Number(l.price)||0)*l.qty)+' '+A.CURRENCY+'</span></div>').join("");
 return '<div class="checkcard success"><div class="badge"><i data-icon="check" aria-hidden="true"></i></div>'+
 '<h3>تم استلام طلبك</h3><p class="lead" style="margin:auto">شكرًا لك، سيتواصل معك المتجر لتأكيد التفاصيل وترتيب التوصيل.</p>'+
 '<div class="sum">'+items+'<div class="total" style="display:flex;justify-content:space-between"><span>الإجمالي ('+n+' قطع)</span><span>'+sum+' '+A.CURRENCY+'</span></div></div>'+
 '<div class="pay-wrap" data-pay-wrap hidden><button class="btn btn-primary" type="button" data-pay-btn></button><p class="pay-note">الدفع يتم في صفحة بوابة الدفع الخاصة بالمتجر.</p></div>'+
 '<small data-no-pay hidden>سيتواصل معك المتجر لتأكيد الطلب وترتيب الدفع.</small>'+
 '<button class="btn btn-ghost" type="button" data-close-success>متابعة التسوق</button></div>';
}
A.openCheckout=()=>{
 if(A.getCart().length===0)return;
 buildStep1();
 cv.hidden=false;scrim.hidden=true;
};
function closeAll(){cv.hidden=true;scrim.hidden=true;}
cv.addEventListener("submit",e=>{
 const form=e.target.closest("[data-check-form]");
 if(!form)return;
 e.preventDefault();
 let ok=true;
 form.querySelectorAll("input").forEach(inp=>{
  const err=form.querySelector('[data-err="'+inp.name+'"]');
  const msg=verifyField(inp);
  if(err)err.textContent=msg;
  if(msg)ok=false;
 });
 if(!ok)return;
 orderData={name:form.name.value.trim(),phone:form.phone.value.trim(),city:form.city.value.trim(),address:form.address.value.trim()};
 buildStep2();
});
cv.addEventListener("click",e=>{
 const close=e.target.closest("[data-check-close]");
 if(close){closeAll();return;}
 const back=e.target.closest("[data-back-step]");
 if(back){buildStep1();return;}
 const done=e.target.closest("[data-close-success]");
 if(done){A.clearCart();closeAll();document.getElementById("top").scrollIntoView({behavior:"smooth"});return;}
 const pay=e.target.closest("[data-pay-btn]");
 if(pay){
  pay.disabled=true;
  (async()=>{try{if(window.Deployors&&Deployors.pay)await Deployors.pay();}catch(err){pay.disabled=false;}finally{setTimeout(()=>{pay.disabled=false;},1500);}})();
  return;
 }
 const confirm=e.target.closest("[data-confirm-order]");
 if(!confirm||!orderData)return;
 confirm.disabled=true;confirm.textContent="جارٍ إرسال الطلب...";
 (async()=>{
  try{
   const items=A.getCart().map(l=>({id:l.id,name:l.name,size:l.size,qty:l.qty,price:Number(l.price)||0}));
   const total=A.cartTotals().sum;
   const payload={name:orderData.name,phone:orderData.phone,city:orderData.city,address:orderData.address,items,total};
   let res=null;
   if(window.Deployors&&Deployors.save){res=await Deployors.save("orders",payload);}
   cv.innerHTML=successHTML(res);
   step=3;
   A.clearCart();
   if(window.Deployors&&Deployors.payment){
    try{
     const p=await Deployors.payment();
     if(p&&p.enabled){
      const wrap=cv.querySelector("[data-pay-wrap]");
      const btn=cv.querySelector("[data-pay-btn]");
      if(wrap&&btn){btn.textContent=p.label||"الدفع الآن";wrap.hidden=false;}
     }else{
      const np=cv.querySelector("[data-no-pay]");
      if(np)np.hidden=false;
     }
    }catch(e){const np=cv.querySelector("[data-no-pay]");if(np)np.hidden=false;}
   }else{const np=cv.querySelector("[data-no-pay]");if(np)np.hidden=false;}
  }catch(err){
   confirm.disabled=false;
   confirm.textContent="تأكيد الطلب";
   alert("تعذر إرسال الطلب: "+(err&&err.message?err.message:"خطأ غير معروف")+"\nبياناتك باقية، حاول مرة أخرى.");
  }
 })();
});
})();
