
S.acc={mode:"in",codeMode:"verify",email:""};
S.accShow=function(show){["data-acc-guest","data-acc-code","data-acc-user"].forEach(function(s){document.querySelector("["+s+"]").hidden=(s!==show)})};
S.accShowUser=function(email){S.accShow("data-acc-user");document.querySelector("[data-user-email]").textContent=email;document.querySelector("[data-orders]").hidden=true;document.querySelector("[data-orders]").innerHTML=""};
S.accShowGuest=function(){S.accShow("data-acc-guest");document.getElementById("acc-pass").value="";document.querySelector("[data-acc-err]").textContent="";document.querySelector("[data-pass-hint]").hidden=S.acc.mode==="in";document.querySelector("[data-acc-submit]").textContent=S.acc.mode==="in"?"دخول":"إنشاء حساب"};
S.accShowCode=function(text,reset){S.accShow("data-acc-code");document.querySelector("[data-code-text]").textContent=text;document.querySelector("[data-reset-field]").hidden=!reset;document.querySelector("[data-code-submit]").textContent=reset?"تعيين كلمة المرور":"تأكيد";document.querySelector("[data-code-err]").textContent="";document.getElementById("acc-code").value="";var np=document.getElementById("acc-newpass");if(np)np.value=""};
S.loadOrders=async function(){var box=document.querySelector("[data-orders]");box.hidden=false;box.textContent="جارٍ التحميل...";
try{var items=await Deployors.list("orders");box.innerHTML="";if(!items.length){box.textContent="لا توجد طلبات بعد.";return}
var rows=items.map(function(it,i){var d=it.data||{};var its=Array.isArray(d.items)?d.items:[];var n=its.reduce(function(a,x){return a+(Number(x.qty)||1)},0);var total=Number(d.total)||its.reduce(function(a,x){return a+(Number(x.price)||0)*(Number(x.qty)||1)},0);var st=d.status||"جديد";var dt="";if(d.createdAt){try{dt=new Date(d.createdAt).toLocaleDateString("ar")}catch(e){}}
return '<div class="ord"><div class="ord-top"><b>الطلب #'+(i+1)+'</b><span class="chip">'+S.esc(st)+'</span></div><small>'+n+" قطعة · الإجمالي "+S.fmt(total)+" "+S.CUR+'</small>'+(dt?"<small>"+S.esc(dt)+"</small>":"")+"</div>"});
box.innerHTML=rows.join("")}catch(e){box.textContent=e.message||"تعذر عرض الطلبات"}};
S.bindAccount=function(){
var acc=document.querySelector("[data-acc]");
document.querySelector("[data-acc-open]").addEventListener("click",function(){acc.hidden=false;document.querySelector("[data-scrim]").hidden=false;document.body.style.overflow="hidden";Deployors.user().then(function(u){if(u&&u.email)S.accShowUser(u.email);else S.accShowGuest()}).catch(function(){S.accShowGuest()})});
document.querySelector("[data-acc-close]").addEventListener("click",function(){acc.hidden=true;if(document.querySelector("[data-cart]").hidden&&document.querySelector("[data-modal]").hidden)document.querySelector("[data-scrim]").hidden=true;document.body.style.overflow=""});
document.querySelectorAll("[data-authtab]").forEach(function(b){b.addEventListener("click",function(){S.acc.mode=b.getAttribute("data-authtab");document.querySelectorAll("[data-authtab]").forEach(function(x){x.classList.toggle("on",x===b)});S.accShowGuest()})});
document.querySelector("[data-forgot]").addEventListener("click",async function(){var email=document.getElementById("acc-email").value.trim();var err=document.querySelector("[data-acc-err]");err.textContent="";if(!/^\S+@\S+\.\S+$/.test(email)){err.textContent="أدخل بريدًا صحيحًا أولًا";return}
try{await Deployors.forgotPassword(email);S.acc.email=email;S.acc.codeMode="reset";S.accShowCode("أدخل الرمز المرسل إلى بريدك لتعيين كلمة مرور جديدة",true)}catch(e){err.textContent=e.message||"تعذر إرسال الرمز"}});
document.querySelector("[data-acc-form]").addEventListener("submit",async function(e){e.preventDefault();var email=document.getElementById("acc-email").value.trim();var pw=document.getElementById("acc-pass").value;var err=document.querySelector("[data-acc-err]");var btn=document.querySelector("[data-acc-submit]");err.textContent="";
if(!/^\S+@\S+\.\S+$/.test(email)){err.textContent="أدخل بريدًا إلكترونيًا صحيحًا";return}
if(S.acc.mode==="up"&&pw.length<8){err.textContent="كلمة المرور ٨ أحرف على الأقل";return}
btn.disabled=true;
try{if(S.acc.mode==="up"){var r=await Deployors.signUp(email,pw);S.acc.email=email;S.acc.codeMode="verify";S.accShowCode("أدخل الرمز المكوّن من ٦ أرقام المرسل إلى "+email,false)}else{await Deployors.signIn(email,pw);S.accShowUser(email)}}catch(ex){err.textContent=ex.message||"تعذر إتمام العملية"}finally{btn.disabled=false}});
document.querySelector("[data-code-submit]").addEventListener("click",async function(){var code=document.getElementById("acc-code").value.trim();var err=document.querySelector("[data-code-err]");
if(code.length!==6){err.textContent="أدخل رمز التحقق المكوّن من ٦ أرقام";return}
var btn=this;btn.disabled=true;
try{if(S.acc.codeMode==="verify"){await Deployors.verifyEmail(S.acc.email,code);S.accShowUser(S.acc.email)}else{var np=document.getElementById("acc-newpass").value;if(np.length<8){err.textContent="كلمة المرور الجديدة ٨ أحرف على الأقل";return}await Deployors.resetPassword(S.acc.email,code,np);S.accShowGuest();err.textContent="تم تعيين كلمة المرور، سجّل الدخول الآن"}}catch(e){err.textContent=e.message||"تعذر التأكيد"}finally{btn.disabled=false}});
document.querySelector("[data-code-resend]").addEventListener("click",async function(){var err=document.querySelector("[data-code-err]");err.textContent="";
try{await Deployors.resendCode(S.acc.email);err.textContent="أُعيد إرسال الرمز إلى بريدك"}catch(e){err.textContent=e.message||"تعذر إعادة الإرسال"}});
document.querySelector("[data-code-back]").addEventListener("click",S.accShowGuest);
document.querySelector("[data-acc-orders]").addEventListener("click",S.loadOrders);
document.querySelector("[data-acc-logout]").addEventListener("click",async function(){try{await Deployors.signOut();S.accShowGuest()}catch(e){}});
};
