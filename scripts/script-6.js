
S.acc={mode:"in",codeMode:"verify",email:""};
S.accShow=function(show){["data-acc-guest","data-acc-code","data-acc-user"].forEach(function(s){var el=document.querySelector("["+s+"]");if(el)el.hidden=(s!==show)})};
S.accShowUser=function(email){S.accShow("data-acc-user");var el=document.querySelector("[data-user-email]");if(el)el.textContent=email;var ord=document.querySelector("[data-orders]");if(ord){ord.hidden=true;ord.innerHTML=""}};
S.accShowGuest=function(){S.accShow("data-acc-guest");var pw=document.getElementById("acc-pass");if(pw)pw.value="";var err=document.querySelector("[data-acc-err]");if(err)err.textContent="";var hint=document.querySelector("[data-pass-hint]");if(hint)hint.hidden=S.acc.mode==="in";var sub=document.querySelector("[data-acc-submit]");if(sub)sub.textContent=S.acc.mode==="in"?"دخول":"إنشاء حساب"};
S.accShowCode=function(text,reset){S.accShow("data-acc-code");var ct=document.querySelector("[data-code-text]"),rf=document.querySelector("[data-reset-field]"),cs=document.querySelector("[data-code-submit]"),ce=document.querySelector("[data-code-err]"),ic=document.getElementById("acc-code");if(ct)ct.textContent=text;if(rf)rf.hidden=!reset;if(cs)cs.textContent=reset?"تعيين كلمة المرور":"تأكيد";if(ce)ce.textContent="";if(ic)ic.value="";var np=document.getElementById("acc-newpass");if(np)np.value=""};
S.loadOrders=async function(){var box=document.querySelector("[data-orders]");if(!box)return;box.hidden=false;box.textContent="جارٍ التحميل...";
if(!window.Deployors||!Deployors.list)return;
try{var items=await Deployors.list("orders");box.innerHTML="";if(!items.length){box.textContent="لا توجد طلبات بعد.";return}
var rows=items.map(function(it,i){var d=it.data||{};var its=Array.isArray(d.items)?d.items:[];var n=its.reduce(function(a,x){return a+(Number(x.qty)||1)},0);var total=Number(d.total)||its.reduce(function(a,x){return a+(Number(x.price)||0)*(Number(x.qty)||1)},0);var st=d.status||"جديد";var dt="";if(d.createdAt){try{dt=new Date(d.createdAt).toLocaleDateString("ar")}catch(e){}}
return '<div class="ord"><div class="ord-top"><b>الطلب #'+(i+1)+'</b><span class="chip">'+S.esc(st)+'</span></div><small>'+n+" قطعة · الإجمالي "+S.fmt(total)+" "+S.CUR+'</small>'+(dt?"<small>"+S.esc(dt)+"</small>":"")+"</div>"});
box.innerHTML=rows.join("")}catch(e){box.textContent=e.message||"تعذر عرض الطلبات"}};
S.bindAccount=function(){
var acc=document.querySelector("[data-acc]");
S.on("[data-acc-open]","click",function(){if(!acc)return;acc.hidden=false;var sc=document.querySelector("[data-scrim]");if(sc)sc.hidden=false;document.body.style.overflow="hidden";if(window.Deployors&&Deployors.user){Deployors.user().then(function(u){if(u&&u.email)S.accShowUser(u.email);else S.accShowGuest()}).catch(function(){S.accShowGuest()})}else S.accShowGuest()});
S.on("[data-acc-close]","click",function(){if(acc)acc.hidden=true;var cart=document.querySelector("[data-cart]"),modal=document.querySelector("[data-modal]"),sc=document.querySelector("[data-scrim]");if(sc&&cart&&cart.hidden&&modal&&modal.hidden)sc.hidden=true;document.body.style.overflow=""});
S.onAll("[data-authtab]","click",function(){S.acc.mode=this.getAttribute("data-authtab");S.onAll("[data-authtab]",null,null);document.querySelectorAll("[data-authtab]").forEach(function(x){x.classList.toggle("on",x===this)});S.accShowGuest()});
S.on("[data-forgot]","click",async function(){var em=document.getElementById("acc-email"),err=document.querySelector("[data-acc-err]");if(!em||!err)return;var email=em.value.trim();err.textContent="";if(!/^\S+@\S+\.\S+$/.test(email)){err.textContent="أدخل بريدًا صحيحًا أولًا";return}
if(!window.Deployors||!Deployors.forgotPassword)return;
try{await Deployors.forgotPassword(email);S.acc.email=email;S.acc.codeMode="reset";S.accShowCode("أدخل الرمز المرسل إلى بريدك لتعيين كلمة مرور جديدة",true)}catch(e){err.textContent=e.message||"تعذر إرسال الرمز"}});
S.on("[data-acc-form]","submit",async function(e){e.preventDefault();var em=document.getElementById("acc-email"),pw=document.getElementById("acc-pass"),err=document.querySelector("[data-acc-err]"),btn=document.querySelector("[data-acc-submit]");if(!em||!pw)return;var email=em.value.trim();err.textContent="";
if(!/^\S+@\S+\.\S+$/.test(email)){err.textContent="أدخل بريدًا إلكترونيًا صحيحًا";return}
if(S.acc.mode==="up"&&pw.value.length<8){err.textContent="كلمة المرور ٨ أحرف على الأقل";return}
if(!window.Deployors)return;
btn.disabled=true;
try{if(S.acc.mode==="up"){var r=await Deployors.signUp(email,pw.value);S.acc.email=email;S.acc.codeMode="verify";S.accShowCode("أدخل الرمز المكوّن من ٦ أرقام المرسل إلى "+email,false)}else{await Deployors.signIn(email,pw.value);S.accShowUser(email)}}catch(ex){err.textContent=ex.message||"تعذر إتمام العملية"}finally{btn.disabled=false}});
S.on("[data-code-submit]","click",async function(){var ic=document.getElementById("acc-code"),err=document.querySelector("[data-code-err]");if(!ic||!err)return;var code=ic.value.trim();
if(code.length!==6){err.textContent="أدخل رمز التحقق المكوّن من ٦ أرقام";return}
if(!window.Deployors)return;
var btn=this;btn.disabled=true;
try{if(S.acc.codeMode==="verify"){await Deployors.verifyEmail(S.acc.email,code);S.accShowUser(S.acc.email)}else{var np=document.getElementById("acc-newpass");if(!np||np.value.length<8){err.textContent="كلمة المرور الجديدة ٨ أحرف على الأقل";return}await Deployors.resetPassword(S.acc.email,code,np.value);S.accShowGuest();err.textContent="تم تعيين كلمة المرور، سجّل الدخول الآن"}}catch(e){err.textContent=e.message||"تعذر التأكيد"}finally{btn.disabled=false}});
S.on("[data-code-resend]","click",async function(){var err=document.querySelector("[data-code-err]");if(!err)return;err.textContent="";if(!window.Deployors||!Deployors.resendCode)return;
try{await Deployors.resendCode(S.acc.email);err.textContent="أُعيد إرسال الرمز إلى بريدك"}catch(e){err.textContent=e.message||"تعذر إعادة الإرسال"}});
S.on("[data-code-back]","click",S.accShowGuest);
S.on("[data-acc-orders]","click",S.loadOrders);
S.on("[data-acc-logout]","click",async function(){if(!window.Deployors||!Deployors.signOut)return;try{await Deployors.signOut();S.accShowGuest()}catch(e){}});
};
