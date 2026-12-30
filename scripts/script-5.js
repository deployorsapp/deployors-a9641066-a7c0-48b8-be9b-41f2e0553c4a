
S.setSteps=function(n){document.querySelectorAll("[data-step]").forEach(function(c){var i=Number(c.getAttribute("data-step"));c.classList.toggle("on",i<=n)})};
S.startCheckout=function(){if(!S.cart.length)return;S.inCheckout=true;var steps=document.querySelector("[data-steps]"),title=document.querySelector("[data-drawer-title]"),lines=document.querySelector("[data-cart-lines]"),empty=document.querySelector("[data-cart-empty]");
if(steps)steps.hidden=false;S.setSteps(2);if(title)title.textContent="إتمام الطلب";if(lines)lines.hidden=true;if(empty)empty.hidden=true;
["[data-foot-cart]","[data-body-review]","[data-body-success]","[data-foot-review]"].forEach(function(s){var el=document.querySelector(s);if(el)el.hidden=true});
var bf=document.querySelector("[data-body-form]"),ff=document.querySelector("[data-foot-form]");if(bf)bf.hidden=false;if(ff)ff.hidden=false};
S.showReview=function(){var ok=true;
[["f-name",function(v){return v.trim().length>=2},"أدخل الاسم الكامل"],["f-phone",function(v){return /^\+?\d[\d\s-]{7,14}$/.test(v.trim())},"أدخل رقم جوال صحيحًا"],["f-city",function(v){return v.trim().length>=2},"أدخل المدينة"],["f-addr",function(v){return v.trim().length>=8},"أدخل عنوانًا أوضح"]].forEach(function(f){var input=document.getElementById(f[0]);if(!input)return;var fld=input.closest(".fld"),err=fld?fld.querySelector(".errmsg"):null;var valid=f[1](input.value);if(fld)fld.classList.toggle("err",!valid);if(err)err.textContent=valid?"":f[2];if(!valid)ok=false});
if(!ok)return;
S.setSteps(3);var title=document.querySelector("[data-drawer-title]");if(title)title.textContent="مراجعة الطلب";
["[data-body-form]","[data-foot-form]","[data-body-success]"].forEach(function(s){var el=document.querySelector(s);if(el)el.hidden=true});
var br=document.querySelector("[data-body-review]"),fr=document.querySelector("[data-foot-review]");if(br)br.hidden=false;if(fr)fr.hidden=false;
var rv=document.querySelector("[data-rv-lines]");if(rv)rv.innerHTML=S.cart.map(function(l){return '<div class="rv-line"><span>'+S.esc(l.name)+(l.size?" · "+S.esc(l.size):"")+" × "+l.qty+'</span><b>'+S.fmt(l.price*l.qty)+" "+S.CUR+'</b></div>'}).join("");
var tr=document.querySelector("[data-rv-total]");if(tr)tr.textContent=S.fmt(S.cartTotal())+" "+S.CUR;
var sh=document.querySelector("[data-rv-ship]"),nm=document.getElementById("f-name"),ct=document.getElementById("f-city");if(sh&&nm&&ct)sh.textContent=nm.value.trim()+" · "+ct.value.trim();
var oe=document.querySelector("[data-order-err]");if(oe)oe.textContent=""};
S.submitOrder=async function(){var btn=document.querySelector("[data-order-send]"),err=document.querySelector("[data-order-err]");if(!btn)return;btn.disabled=true;btn.textContent="جارٍ الإرسال...";
var payload={name:"",phone:"",city:"",address:"",items:S.cart.map(function(l){return{id:l.id,name:l.name,price:l.price,qty:l.qty,size:l.size}}),total:S.cartTotal()};
["f-name","f-phone","f-city","f-addr"].forEach(function(id){var el=document.getElementById(id);if(el)payload[id==="f-name"?"name":id==="f-phone"?"phone":id==="f-city"?"city":"address"]=el.value.trim()});
try{await Deployors.save("orders",payload);S.showSuccess()}catch(e){if(err)err.textContent=e.message||"تعذر إرسال الطلب";btn.disabled=false;btn.textContent="تأكيد الطلب"}};
S.showSuccess=function(){S.inCheckout=false;var steps=document.querySelector("[data-steps]"),title=document.querySelector("[data-drawer-title]");if(steps)steps.hidden=true;if(title)title.textContent="تأكيد الطلب";
["[data-body-form]","[data-body-review]","[data-foot-form]","[data-foot-review]","[data-foot-cart]"].forEach(function(s){var el=document.querySelector(s);if(el)el.hidden=true});
var bs=document.querySelector("[data-body-success]");if(bs)bs.hidden=false;S.cart=[];S.renderCart();
var payBox=document.querySelector("[data-pay-box]"),payNote=document.querySelector("[data-pay-note]");
if(payBox)payBox.hidden=true;if(payNote){payNote.hidden=false;payNote.textContent="سيتواصل معك المتجر لتأكيد الطلب وترتيب الدفع."}
if(window.Deployors&&Deployors.payment){Deployors.payment().then(function(cfg){if(cfg&&cfg.enabled){var pb=document.querySelector("[data-pay-btn]");if(pb)pb.textContent=cfg.label||"الدفع الآن";if(payBox)payBox.hidden=false;if(payNote)payNote.hidden=true}}).catch(function(){})}};
S.bindCheckout=function(){
S.on("[data-checkout]","click",S.startCheckout);
S.on("[data-back-cart]","click",S.showCartView);
S.on("[data-to-review]","click",S.showReview);
S.on("[data-back-form]","click",S.startCheckout);
S.on("[data-order-send]","click",S.submitOrder);
S.on("[data-pay-btn]","click",function(){var e=document.querySelector("[data-pay-err]");if(e)e.textContent="";if(!window.Deployors||!Deployors.pay)return;Deployors.pay().then(function(){}).catch(function(err){if(e)e.textContent=err.message||"تعذر فتح صفحة الدفع"})});
};
