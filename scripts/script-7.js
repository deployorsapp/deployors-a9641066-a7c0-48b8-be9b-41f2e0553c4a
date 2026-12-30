
S.lockBody=function(on){document.body.style.overflow=on?"hidden":""};
S.bindStore();S.bindCart();S.bindCheckout();S.bindAccount();
S.renderAll();
S.heroUpdate=function(){var p=S.products[0];if(!p)return;document.querySelector("[data-hero-name]").textContent=p.name;document.querySelector("[data-hero-cat]").textContent=p.cat;document.querySelector("[data-hero-price]").innerHTML=S.fmt(p.price)+'<small>'+S.CUR+'</small>';var art=document.querySelector("[data-hero-art]");if(!p.photo&&p.svg){art.innerHTML=p.svg+'<span class="sf-tag">'+(p.tag?S.esc(p.tag):"الأكثر طلبًا")+'</span>'}document.querySelector(".sf-opts").hidden=!(p.vol&&p.vol.length);
var nt=p.notes||{};
var notesEl=document.querySelector("[data-hero-notes]");
if(notesEl){var labels={top:"الافتتاحية",heart:"القلب",base:"القاعدة"};notesEl.innerHTML=['top','heart','base'].map(function(k){return '<span><b>'+labels[k]+'</b><small>'+S.esc(nt[k]||"يحدده المتجر")+'</small></span>'}).join("")}
var factsEl=document.querySelector("[data-hero-facts]");
if(factsEl){var volTxt=(p.vol&&p.vol.length)?p.vol.join(" · "):"يحدده المتجر";factsEl.innerHTML='<span><i data-icon="package" aria-hidden="true"></i>'+S.esc(volTxt)+'</span><span><i data-icon="droplet" aria-hidden="true"></i>ماء عطر</span><span><i data-icon="sparkles" aria-hidden="true"></i>'+S.esc(p.cat)+'</span>'}
var quickEl=document.querySelector("[data-hero-quick]");
if(quickEl){var qs=S.products.slice(1,4);quickEl.innerHTML=qs.map(function(o){return '<div class="sf-quick-item"><span class="sf-quick-thumb">'+S.visual(o)+'</span><div><b>'+S.esc(o.name)+'</b><small>'+S.fmt(o.price)+' '+S.CUR+'</small></div><button type="button" data-quick-add data-id="'+S.esc(o.id)+'" aria-label="أضف '+S.esc(o.name)+' للسلة">'+S.PLUS+'</button></div>'}).join("")}
var pyrEl=document.querySelector("[data-hero-pyramid]");
if(pyrEl){pyrEl.innerHTML='<b>هرم العطر</b><span><i style="background:var(--accent-2)"></i>'+S.esc(nt.top||"يحدده المتجر")+'</span><span><i style="background:var(--accent)"></i>'+S.esc(nt.heart||"يحدده المتجر")+'</span><span><i style="background:var(--text);opacity:.55"></i>'+S.esc(nt.base||"يحدده المتجر")+'</span>'}};
S.heroUpdate();
document.querySelector("[data-hero-quick]").addEventListener("click",function(e){var b=e.target.closest("[data-quick-add]");if(!b)return;var p=S.getById(b.getAttribute("data-id"));if(p)S.addToCart(p,p.vol&&p.vol.length?p.vol[0]:null,1)});
document.querySelectorAll("[data-hero-vol]").forEach(function(b){b.addEventListener("click",function(){document.querySelectorAll("[data-hero-vol]").forEach(function(x){x.classList.toggle("on",x===b)});S.heroSize=b.textContent})});
document.querySelector("[data-hero-add]").addEventListener("click",function(){var p=S.products[0];if(p)S.addToCart(p,p.vol&&p.vol.length?S.heroSize:null,1)});
document.querySelector("[data-hero-details]").addEventListener("click",function(){if(S.products[0])S.openModal(S.products[0].id)});
var darkP=function(){return S.getById(3)||S.products[2]||S.products[0]};
document.querySelector("[data-dark-add]").addEventListener("click",function(){var p=darkP();if(p)S.addToCart(p,p.vol&&p.vol.length?p.vol[0]:null,1)});
document.querySelector("[data-dark-details]").addEventListener("click",function(){var p=darkP();if(p)S.openModal(p.id)});
document.querySelector("[data-subscribe]").addEventListener("submit",async function(e){e.preventDefault();var f=e.target;var v=f.contact.value.trim();var note=f.querySelector("[data-form-note]");var btn=f.querySelector("button");
if(v.length<5){note.textContent="أدخل بريدًا إلكترونيًا أو رقمًا صحيحًا";return}
btn.disabled=true;note.textContent="";
try{await Deployors.save("subscribe",{contact:v});note.textContent="تم حفظ اشتراكك، شكرًا لك"}catch(err){note.textContent=err.message||"تعذر الاشتراك"}finally{btn.disabled=false;f.reset()}});
document.querySelector("[data-menubtn]").addEventListener("click",function(){var m=document.querySelector("[data-mmenu]");m.classList.toggle("open");if(m.classList.contains("open")){document.querySelector("[data-scrim]").hidden=false}else if(document.querySelector("[data-cart]").hidden&&document.querySelector("[data-modal]").hidden&&document.querySelector("[data-acc]").hidden){document.querySelector("[data-scrim]").hidden=true}});
document.querySelector("[data-mmenu]").addEventListener("click",function(e){if(e.target.closest("a"))document.querySelector("[data-mmenu]").classList.remove("open")});
document.querySelector("[data-scrim]").addEventListener("click",function(){document.querySelector("[data-mmenu]").classList.remove("open");S.closeCart();S.closeModal();var acc=document.querySelector("[data-acc]");if(!acc.hidden)acc.hidden=true;if(!document.querySelector("[data-cart]").hidden){return}document.querySelector("[data-scrim]").hidden=true;S.lockBody(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){if(!document.querySelector("[data-cart]").hidden){S.closeCart()}else if(!document.querySelector("[data-modal]").hidden){S.closeModal();document.querySelector("[data-scrim]").hidden=true;S.lockBody(false)}else if(!document.querySelector("[data-acc]").hidden){document.querySelector("[data-acc]").hidden=true;document.querySelector("[data-scrim]").hidden=true;S.lockBody(false)}}});
var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:.08});
S.watchReveal=function(root){root.querySelectorAll(".reveal:not(.in)").forEach(function(el){io.observe(el)})};
S.watchReveal(document);
setTimeout(function(){document.querySelectorAll(".reveal:not(.in)").forEach(function(el){el.classList.add("in")})},2200);
S.loadCatalog=async function(){try{var items=await Deployors.feed("catalog_products");if(Array.isArray(items)&&items.length){S.products=items.map(function(it){var d=it.data||{};var p={id:it.id,name:d.name||"منتج",cat:d.category||"متنوع",price:d.price,desc:d.description||"",notes:d.notes||{},vol:Array.isArray(d.volumes)&&d.volumes.length?d.volumes:null,tag:d.tag||"",photo:null,svg:S.defaultSvg};if(d.photo)p.photo=d.photo;return p});S.renderAll();S.heroUpdate()}}catch(e){}};
S.loadCatalog();
