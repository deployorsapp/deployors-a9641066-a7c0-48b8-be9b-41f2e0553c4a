
S.lockBody=function(on){document.body.style.overflow=on?"hidden":""};
S.safe(S.bindStore);S.safe(S.bindCart);S.safe(S.bindCheckout);S.safe(S.bindAccount);
S.renderAll();
S.heroUpdate=function(){var p=S.products[0];if(!p)return;var name=document.querySelector("[data-hero-name]"),cat=document.querySelector("[data-hero-cat]"),price=document.querySelector("[data-hero-price]");if(name)name.textContent=p.name;if(cat)cat.textContent=p.cat;if(price)price.innerHTML=S.fmt(p.price)+'<small>'+S.CUR+'</small>';var art=document.querySelector("[data-hero-art]");if(art&&!p.photo&&p.svg)art.innerHTML=p.svg+'<span class="sf-tag">'+(p.tag?S.esc(p.tag):"الأكثر طلبًا")+'</span>';var opts=document.querySelector("[data-hero-opts]")||document.querySelector(".sf-opts");if(opts)opts.hidden=!(p.vol&&p.vol.length);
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
S.on("[data-hero-quick]","click",function(e){var b=e.target.closest("[data-quick-add]");if(!b)return;var p=S.getById(b.getAttribute("data-id"));if(p)S.addToCart(p,p.vol&&p.vol.length?p.vol[0]:null,1)});
S.onAll("[data-hero-vol]","click",function(){document.querySelectorAll("[data-hero-vol]").forEach(function(x){x.classList.toggle("on",x===this)});S.heroSize=this.textContent});
S.on("[data-hero-details]","click",function(){if(S.products[0])S.openModal(S.products[0].id)});
var darkP=function(){return S.getById(3)||S.products[2]||S.products[0]};
S.on("[data-dark-add]","click",function(){var p=darkP();if(p)S.addToCart(p,p.vol&&p.vol.length?p.vol[0]:null,1)});
S.on("[data-dark-details]","click",function(){var p=darkP();if(p)S.openModal(p.id)});
S.on("[data-subscribe]","submit",async function(e){e.preventDefault();var f=e.target;var v=f.contact.value.trim();var note=f.querySelector("[data-form-note]");var btn=f.querySelector("button");
if(v.length<5){if(note)note.textContent="أدخل بريدًا إلكترونيًا أو رقمًا صحيحًا";return}
if(!window.Deployors||!Deployors.save)return;
btn.disabled=true;if(note)note.textContent="";
try{await Deployors.save("subscribe",{contact:v});if(note)note.textContent="تم حفظ اشتراكك، شكرًا لك"}catch(err){if(note)note.textContent=err.message||"تعذر الاشتراك"}finally{btn.disabled=false;f.reset()}});
S.on("[data-menubtn]","click",function(){var m=document.querySelector("[data-mmenu]"),sc=document.querySelector("[data-scrim]");if(!m)return;m.classList.toggle("open");if(m.classList.contains("open")){if(sc)sc.hidden=false}else{var cart=document.querySelector("[data-cart]"),modal=document.querySelector("[data-modal]"),acc=document.querySelector("[data-acc]");if(sc&&cart&&cart.hidden&&modal&&modal.hidden&&acc&&acc.hidden)sc.hidden=true}});
S.on("[data-mmenu]","click",function(e){if(e.target.closest("a")){var m=document.querySelector("[data-mmenu]");if(m)m.classList.remove("open")}});
S.on("[data-scrim]","click",function(){var m=document.querySelector("[data-mmenu]");if(m)m.classList.remove("open");S.closeCart();S.closeModal();var acc=document.querySelector("[data-acc]");if(acc)acc.hidden=true;var cart=document.querySelector("[data-cart]");if(cart&&!cart.hidden)return;var sc=document.querySelector("[data-scrim]");if(sc)sc.hidden=true;S.lockBody(false)});
S.on(document,"keydown",function(e){if(e.key!=="Escape")return;var cart=document.querySelector("[data-cart]"),modal=document.querySelector("[data-modal]"),acc=document.querySelector("[data-acc]");
if(cart&&!cart.hidden){S.closeCart()}else if(modal&&!modal.hidden){S.closeModal();var sc=document.querySelector("[data-scrim]");if(sc)sc.hidden=true;S.lockBody(false)}else if(acc&&!acc.hidden){acc.hidden=true;var s2=document.querySelector("[data-scrim]");if(s2)s2.hidden=true;S.lockBody(false)}});
var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:.08});
S.watchReveal=function(root){root.querySelectorAll(".reveal:not(.in)").forEach(function(el){io.observe(el)})};
S.watchReveal(document);
setTimeout(function(){document.querySelectorAll(".reveal:not(.in)").forEach(function(el){el.classList.add("in")})},2200);
S.loadCatalog=async function(){if(!window.Deployors||!Deployors.feed)return;try{var items=await Deployors.feed("catalog_products");if(Array.isArray(items)&&items.length){S.products=items.map(function(it){var d=it.data||{};var p={id:it.id,name:d.name||"منتج",cat:d.category||"متنوع",price:d.price,desc:d.description||"",notes:d.notes||{},vol:Array.isArray(d.volumes)&&d.volumes.length?d.volumes:null,tag:d.tag||"",photo:null,svg:S.defaultSvg};if(d.photo)p.photo=d.photo;return p});S.renderAll();S.heroUpdate()}}catch(e){}};
S.loadCatalog();
