
var noticeTimer=null;
S.cartTotal=function(){return S.cart.reduce(function(a,l){return a+(Number(l.price)||0)*l.qty},0)};
S.cartCount=function(){return S.cart.reduce(function(a,l){return a+l.qty},0)};
S.renderCart=function(){var lines=document.querySelector("[data-cart-lines]"),empty=document.querySelector("[data-cart-empty]");if(!lines)return;var count=S.cartCount(),total=S.cartTotal();
lines.innerHTML=S.cart.map(function(l){return '<div class="sf-line" data-key="'+S.esc(l.key)+'"><div class="sf-art">'+l.vis+'</div><div class="sf-linfo"><b>'+S.esc(l.name)+'</b><small>'+(l.size?S.esc(l.size)+" · ":"")+S.fmt(l.price)+" "+S.CUR+'</small></div><button type="button" class="sf-lrm" data-rm aria-label="حذف من السلة"><i data-icon="trash-2" aria-hidden="true"></i></button><div class="sf-tail"><div class="sf-lqty"><button type="button" data-qdec aria-label="إنقاص الكمية">−</button><span>'+l.qty+'</span><button type="button" data-qinc aria-label="زيادة الكمية">+</button></div><strong>'+S.fmt(l.price*l.qty)+' <small>'+S.CUR+'</small></strong></div></div>'}).join("");
if(empty)empty.hidden=count>0;lines.hidden=count===0;
var badge=document.querySelector("[data-cart-count]");if(badge){badge.textContent=count;badge.hidden=count===0}
var totalEl=document.querySelector("[data-cart-total]");if(totalEl)totalEl.textContent=S.fmt(total)+" "+S.CUR;
var mc=document.querySelector("[data-mob-count]"),mt=document.querySelector("[data-mob-total]");if(mc)mc.textContent=count+" قطعة";if(mt)mt.textContent=S.fmt(total)+" "+S.CUR;
var mb=document.querySelector("[data-mobilebar]");if(mb)mb.classList.toggle("show",count>0);
var ft=document.querySelector("[data-foot-cart]");if(ft&&!S.inCheckout)ft.hidden=count===0};
S.addToCart=function(p,size,qty){if(!p)return;qty=qty||1;var key=String(p.id)+"|"+(size||"");var ex=S.cart.find(function(l){return l.key===key});if(ex)ex.qty+=qty;else S.cart.push({key:key,id:p.id,name:p.name,price:Number(p.price)||0,size:size,qty:qty,vis:S.visual(p)});S.renderCart();S.notice("أُضيف إلى السلة"+(qty>1?" × "+qty:""))};
S.notice=function(msg){var n=document.querySelector("[data-notice]");if(!n)return;n.querySelector("[data-notice-text]").textContent=msg;n.classList.add("show");clearTimeout(noticeTimer);noticeTimer=setTimeout(function(){n.classList.remove("show")},2400)};
S.showCartView=function(){S.inCheckout=false;var steps=document.querySelector("[data-steps]"),title=document.querySelector("[data-drawer-title]");if(steps)steps.hidden=true;if(title)title.textContent="سلة التسوق";
["[data-body-form]","[data-body-review]","[data-body-success]","[data-foot-form]","[data-foot-review]"].forEach(function(s){var el=document.querySelector(s);if(el)el.hidden=true});
var ft=document.querySelector("[data-foot-cart]");if(ft)ft.hidden=S.cart.length===0;S.renderCart()};
S.openCart=function(){var d=document.querySelector("[data-cart]");if(!d)return;d.hidden=false;var sc=document.querySelector("[data-scrim]");if(sc)sc.hidden=false;document.body.style.overflow="hidden";var n=document.querySelector("[data-notice]");if(n)n.classList.remove("show");S.showCartView()};
S.closeCart=function(){var d=document.querySelector("[data-cart]");if(d)d.hidden=true;var modal=document.querySelector("[data-modal]"),acc=document.querySelector("[data-acc]"),sc=document.querySelector("[data-scrim]");if(sc&&modal&&modal.hidden&&acc&&acc.hidden)sc.hidden=true;document.body.style.overflow=""};
S.bindCart=function(){
S.on("[data-cart-open]","click",S.openCart);
S.on("[data-cart-close]","click",S.closeCart);
S.on("[data-continue]","click",S.closeCart);
S.on("[data-empty-shop]","click",function(){S.closeCart();var t=document.getElementById("products");if(t)t.scrollIntoView({behavior:"smooth"})});
S.on("[data-mob-open]","click",S.openCart);
S.on("[data-notice-cart]","click",S.openCart);
var lines=document.querySelector("[data-cart-lines]");
if(lines)lines.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var row=b.closest("[data-key]");if(!row)return;var key=row.getAttribute("data-key");var l=S.cart.find(function(x){return x.key===key});if(!l)return;
if(b.hasAttribute("data-qinc")){l.qty++;S.renderCart()}
if(b.hasAttribute("data-qdec")){l.qty=Math.max(1,l.qty-1);S.renderCart()}
if(b.hasAttribute("data-rm")){S.cart=S.cart.filter(function(x){return x.key!==key});if(S.cart.length===0)S.showCartView();else S.renderCart()}});
};
