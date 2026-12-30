
S.state={cat:"all",q:"",sort:"featured",price:"all"};
S.card=function(p){var f=S.favs.has(String(p.id));return '<article class="sf-card reveal" data-product data-id="'+S.esc(p.id)+'"><div class="sf-art">'+S.visual(p)+(p.tag?'<span class="sf-tag">'+S.esc(p.tag)+'</span>':'')+'<button type="button" class="sf-fav" aria-label="أضف للمفضلة" aria-pressed="'+(f?"true":"false")+'" data-fav>'+S.HEART+'</button></div><div class="sf-info"><small>'+S.esc(p.cat)+'</small><h3>'+S.esc(p.name)+'</h3><p>'+S.esc(p.desc||"")+'</p><div class="sf-buy">'+S.priceHtml(p.price)+'<button type="button" class="sf-add" data-add>'+S.PLUS+'<span>أضف للسلة</span></button></div></div></article>'};
S.getById=function(id){return S.products.find(function(p){return String(p.id)===String(id)})};
S.renderFilters=function(){var box=document.querySelector("[data-filters]");if(!box)return;var cats=[];S.products.forEach(function(p){if(cats.indexOf(p.cat)<0)cats.push(p.cat)});var html='<button type="button" class="'+(S.state.cat==="all"?"on":"")+'" data-catbtn="all">الكل</button>';cats.forEach(function(c){html+='<button type="button" class="'+(S.state.cat===c?"on":"")+'" data-catbtn="'+S.esc(c)+'">'+S.esc(c)+'</button>'});box.innerHTML=html};
S.apply=function(){var list=S.products.slice();if(S.state.cat!=="all")list=list.filter(function(p){return p.cat===S.state.cat});
var q=S.state.q.trim();if(q)list=list.filter(function(p){return (p.name+" "+p.cat+" "+(p.desc||"")).indexOf(q)>-1});
if(S.state.price==="l350")list=list.filter(function(p){return Number(p.price)>0&&Number(p.price)<350});
if(S.state.price==="m350")list=list.filter(function(p){return Number(p.price)>=350&&Number(p.price)<=450});
if(S.state.price==="g450")list=list.filter(function(p){return Number(p.price)>450});
if(S.state.sort==="low")list.sort(function(a,b){return (Number(a.price)||0)-(Number(b.price)||0)});
if(S.state.sort==="high")list.sort(function(a,b){return (Number(b.price)||0)-(Number(a.price)||0)});
var grid=document.querySelector("[data-product-grid]"),empty=document.querySelector("[data-empty]"),res=document.querySelector("[data-results]");
grid.innerHTML=list.map(S.card).join("");
empty.hidden=list.length>0;grid.hidden=list.length===0;
res.textContent="عرض "+list.length+" من "+S.products.length+" عطرًا";
if(S.watchReveal)S.watchReveal(grid)};
S.renderAll=function(){S.renderFilters();S.apply()};
S.setCategory=function(cat){S.state.cat=cat;S.renderFilters();S.apply()};
S.modal={p:null,size:null,qty:1,main:0,tab:0};
S.openModal=function(id,opts){opts=opts||{};var p=S.getById(id);if(!p)return;S.modal.p=p;S.modal.size=(opts.size!==undefined?opts.size:(p.vol&&p.vol.length?p.vol[0]:null));S.modal.qty=opts.qty||1;S.modal.main=opts.main||0;S.modal.tab=opts.tab||0;S.renderModal()};
S.renderModal=function(){var p=S.modal.p,m=S.modal;var box=document.querySelector("[data-modal-box]");var variants=[p];S.products.forEach(function(o){if(o.id!==p.id&&o.cat===p.cat&&variants.length<3)variants.push(o)});
var ms=S.modal.main%(variants.length);var mv=variants[ms];
var vis=mv.photo?'<img class="mainimg" data-photo="'+S.esc(mv.photo)+'" alt="'+S.esc(mv.name)+'">':mv.svg;
var thumbs='<div class="sf-thumbs">'+variants.map(function(v,i){return '<button type="button" class="sf-thumb '+(i===ms?"on":"")+'" data-mthumb="'+i+'" aria-label="عرض '+S.esc(v.name)+'">'+S.visual(v)+'</button>'}).join("")+'</div>';
var vol=m.size&&p.vol?'<div class="sf-vol">'+p.vol.map(function(v){return '<button type="button" class="'+(v===m.size?"on":"")+'" data-vol-btn>'+S.esc(v)+'</button>'}).join("")+'</div>':"";
var tabs=[["الوصف",0],["المواصفات",1],["الشحن والاسترجاع",2]];
var tabHtml='<div class="sf-tabs" role="tablist">'+tabs.map(function(t){return '<button type="button" role="tab" class="'+(m.tab===t[1]?"on":"")+'" data-mtab="'+t[1]+'">'+t[0]+'</button>'}).join("")+'</div>';
var body="";
if(m.tab===0)body='<p class="sf-m-desc">'+S.esc(p.desc||"")+'</p><p class="fld-note">تفاصيل إضافية يضيفها المتجر.</p>';
if(m.tab===1)body='<div class="sf-notes-box"><div class="sf-note-row"><b>المكونات العلوية</b><span>'+(p.notes?S.esc(p.notes.top):"يحددها المتجر")+'</span></div><div class="sf-note-row"><b>قلب العطر</b><span>'+(p.notes?S.esc(p.notes.heart):"يحددها المتجر")+'</span></div><div class="sf-note-row"><b>القاعدة</b><span>'+(p.notes?S.esc(p.notes.base):"يحددها المتجر")+'</span></div><div class="sf-note-row"><b>الحجم المتاح</b><span>'+(p.vol?p.vol.map(S.esc).join(" · "):"يحدده المتجر")+'</span></div><div class="sf-note-row"><b>التركيز</b><span>يحدده المتجر</span></div></div>';
if(m.tab===2)body='<p class="fld-note">تفاصيل الشحن والاسترجاع يوضحها المتجر عند تأكيد الطلب.</p>';
var rel=S.products.filter(function(o){return o.id!==p.id&&o.cat===p.cat}).slice(0,4);
var relHtml=rel.length?'<div><h4>عطور مشابهة</h4><div class="sf-rel">'+rel.map(function(o){return '<button type="button" class="sf-reli" data-relid="'+S.esc(o.id)+'"><span class="sf-art">'+S.visual(o)+'</span><div><b>'+S.esc(o.name)+'</b><span>'+S.esc(S.fmt(o.price))+' '+S.CUR+'</span></div></button>'}).join("")+'</div></div>':"";
box.innerHTML='<button type="button" class="sf-close" data-mclose aria-label="إغلاق">×</button><div class="sf-m-art">'+vis+thumbs+'</div><div class="sf-m-info"><small class="eyebrow">'+S.esc(p.cat)+'</small><h3>'+S.esc(p.name)+'</h3><p class="sf-m-desc">'+S.esc(p.desc||"")+'</p>'+S.priceHtml(p.price)+vol+'<div class="sf-qty"><button type="button" data-mdec aria-label="إنقاص الكمية">−</button><span data-mqty>'+m.qty+'</span><button type="button" data-minc aria-label="زيادة الكمية">+</button></div>'+tabHtml+'<div data-mbody>'+body+'</div><button class="btn btn-primary" type="button" data-madd>أضف للسلة'+(Number(p.price)>0?" — "+S.fmt(p.price)+" "+S.CUR:"")+'</button>'+relHtml+'</div>';
document.querySelector("[data-modal]").hidden=false;document.querySelector("[data-scrim]").hidden=false;document.body.style.overflow="hidden"};
S.closeModal=function(){document.querySelector("[data-modal]").hidden=true};
S.bindStore=function(){
var grid=document.querySelector("[data-product-grid]");
grid.addEventListener("click",function(e){var fav=e.target.closest("[data-fav]");if(fav){e.stopPropagation();var card=fav.closest("[data-product]");var id=card.getAttribute("data-id");var k=String(id);if(S.favs.has(k))S.favs.delete(k);else S.favs.add(k);fav.setAttribute("aria-pressed",S.favs.has(k)?"true":"false");return}
var add=e.target.closest("[data-add]");if(add){e.stopPropagation();var c=add.closest("[data-product]");var p=S.getById(c.getAttribute("data-id"));if(p)S.addToCart(p,p.vol&&p.vol.length?p.vol[0]:null,1);return}
var card=e.target.closest("[data-product]");if(card&&!e.target.closest("button")){S.openModal(card.getAttribute("data-id"))}});
document.querySelector("[data-shop-search]").addEventListener("input",function(e){S.state.q=e.target.value;S.apply()});
document.querySelector("[data-sort]").addEventListener("change",function(e){S.state.sort=e.target.value;S.apply()});
document.querySelector("[data-price-filter]").addEventListener("change",function(e){S.state.price=e.target.value;S.apply()});
document.querySelector("[data-filters]").addEventListener("click",function(e){var b=e.target.closest("[data-catbtn]");if(b)S.setCategory(b.getAttribute("data-catbtn"))});
document.querySelectorAll(".sf-cat").forEach(function(b){b.addEventListener("click",function(){S.setCategory(b.getAttribute("data-category"));document.getElementById("products").scrollIntoView({behavior:"smooth",block:"start"})})});
document.querySelector("[data-clear]").addEventListener("click",function(){S.state={cat:"all",q:"",sort:"featured",price:"all"};document.querySelector("[data-shop-search]").value="";document.querySelector("[data-sort]").value="featured";document.querySelector("[data-price-filter]").value="all";S.renderFilters();S.apply()});
var mbox=document.querySelector("[data-modal-box]");
mbox.addEventListener("click",function(e){var t;
if(e.target.closest("[data-mclose]")){S.closeModal()}
else if((t=e.target.closest("[data-mthumb]"))){S.openModal(S.modal.p.id,{main:Number(t.getAttribute("data-mthumb")),size:S.modal.size,qty:S.modal.qty})}
else if((t=e.target.closest("[data-vol-btn]"))){S.openModal(S.modal.p.id,{main:S.modal.main,size:t.textContent,qty:S.modal.qty})}
else if((t=e.target.closest("[data-minc]"))){S.modal.qty++;t.parentNode.querySelector("[data-mqty]").textContent=S.modal.qty}
else if((t=e.target.closest("[data-mdec]"))){S.modal.qty=Math.max(1,S.modal.qty-1);t.parentNode.querySelector("[data-mqty]").textContent=S.modal.qty}
else if((t=e.target.closest("[data-mtab]"))){S.openModal(S.modal.p.id,{main:S.modal.main,size:S.modal.size,qty:S.modal.qty,tab:Number(t.getAttribute("data-mtab"))})}
else if((t=e.target.closest("[data-relid]"))){S.openModal(t.getAttribute("data-relid"))}
else if(e.target.closest("[data-madd]")){S.addToCart(S.modal.p,S.modal.size,S.modal.qty)}});
};
