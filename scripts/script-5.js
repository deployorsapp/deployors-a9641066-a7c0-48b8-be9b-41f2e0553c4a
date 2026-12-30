
S.setSteps=function(n){document.querySelectorAll("[data-step]").forEach(function(c){var i=Number(c.getAttribute("data-step"));c.classList.toggle("on",i<=n)})};
S.startCheckout=function(){if(!S.cart.length)return;S.inCheckout=true;document.querySelector("[data-steps]").hidden=false;S.setSteps(2);document.querySelector("[data-drawer-title]").textContent="إتمام الطلب";document.querySelector("[data-cart-lines]").hidden=true;document.querySelector("[data-cart-empty]").hidden=true;document.querySelector("[data-foot-cart]").hidden=true;document.querySelector("[data-body-form]").hidden=false;document.querySelector("[data-body-review]").hidden=true;document.querySelector("[data-body-success]").hidden=true;document.querySelector("[data-foot-form]").hidden=false;document.querySelector("[data-foot-review]").hidden=true};
S.showReview=function(){var ok=true;
[["f-name",function(v){return v.trim().length>=2},"أدخل الاسم الكامل"],["f-phone",function(v){return /^\+?\d[\d\s-]{7,14}$/.test(v.trim())},"أدخل رقم جوال صحيحًا"],["f-city",function(v){return v.trim().length>=2},"أدخل المدينة"],["f-addr",function(v){return v.trim().length>=8},"أدخل عنوانًا أوضح"]].forEach(function(f){var input=document.getElementById(f[0]);var fld=input.closest(".fld");var err=fld.querySelector(".errmsg");var valid=f[1](input.value);fld.classList.toggle("err",!valid);err.textContent=valid?"":f[2];if(!valid)ok=false});
if(!ok)return;
S.setSteps(3);document.querySelector("[data-drawer-title]").textContent="مراجعة الطلب";document.querySelector("[data-body-form]").hidden=true;document.querySelector("[data-body-review]").hidden=false;document.querySelector("[data-foot-form]").hidden=true;document.querySelector("[data-foot-review]").hidden=false;
document.querySelector("[data-rv-lines]").innerHTML=S.cart.map(function(l){return '<div class="rv-line"><span>'+S.esc(l.name)+(l.size?" · "+S.esc(l.size):"")+" × "+l.qty+'</span><b>'+S.fmt(l.price*l.qty)+" "+S.CUR+'</b></div>'}).join("");
document.querySelector("[data-rv-total]").textContent=S.fmt(S.cartTotal())+" "+S.CUR;
document.querySelector("[data-rv-ship]").textContent=document.getElementById("f-name").value.trim()+" · "+document.getElementById("f-city").value.trim();
document.querySelector("[data-order-err]").textContent=""};
S.submitOrder=async function(){var btn=document.querySelector("[data-order-send]"),err=document.querySelector("[data-order-err]");btn.disabled=true;btn.textContent="جارٍ الإرسال...";
var payload={name:document.getElementById("f-name").value.trim(),phone:document.getElementById("f-phone").value.trim(),city:document.getElementById("f-city").value.trim(),address:document.getElementById("f-addr").value.trim(),items:S.cart.map(function(l){return{id:l.id,name:l.name,price:l.price,qty:l.qty,size:l.size}}),total:S.cartTotal()};
try{await Deployors.save("orders",payload);S.showSuccess()}catch(e){err.textContent=e.message||"تعذر إرسال الطلب";btn.disabled=false;btn.textContent="تأكيد الطلب"}};
S.showSuccess=function(){S.inCheckout=false;document.querySelector("[data-steps]").hidden=true;document.querySelector("[data-drawer-title]").textContent="تأكيد الطلب";document.querySelector("[data-body-form]").hidden=true;document.querySelector("[data-body-review]").hidden=true;document.querySelector("[data-body-success]").hidden=false;document.querySelector("[data-foot-form]").hidden=true;document.querySelector("[data-foot-review]").hidden=true;document.querySelector("[data-foot-cart]").hidden=true;S.cart=[];S.renderCart();
var payBox=document.querySelector("[data-pay-box]"),payNote=document.querySelector("[data-pay-note]");
payBox.hidden=true;payNote.hidden=false;payNote.textContent="سيتواصل معك المتجر لتأكيد الطلب وترتيب الدفع.";
Deployors.payment().then(function(cfg){if(cfg&&cfg.enabled){document.querySelector("[data-pay-btn]").textContent=cfg.label||"الدفع الآن";payBox.hidden=false;payNote.hidden=true}}).catch(function(){})};
S.bindCheckout=function(){
document.querySelector("[data-checkout]").addEventListener("click",S.startCheckout);
document.querySelector("[data-back-cart]").addEventListener("click",S.showCartView);
document.querySelector("[data-to-review]").addEventListener("click",S.showReview);
document.querySelector("[data-back-form]").addEventListener("click",function(){S.startCheckout()});
document.querySelector("[data-order-send]").addEventListener("click",S.submitOrder);
document.querySelector("[data-pay-btn]").addEventListener("click",function(){var e=document.querySelector("[data-pay-err]");e.textContent="";Deployors.pay().then(function(){}).catch(function(err){e.textContent=err.message||"تعذر فتح صفحة الدفع"})});
};
