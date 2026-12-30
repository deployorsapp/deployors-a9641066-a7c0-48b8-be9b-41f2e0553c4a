
var noticeTimer=null;
S.cartTotal=function(){return S.cart.reduce(function(a,l){return a+(Number(l.price)||0)*l.qty},0)};
S.cartCount=function(){return S.cart.reduce(function(a,l){return a+l.qty},0)};
S.renderCart=function(){var lines=document.querySelector("[data-cart-lines]"),empty=document.querySelector("[data-cart-empty]"),count=S.cartCount(),total=S.cartTotal();
lines.innerHTML=S.cart.map(function(l){return '<div class="sf-line" data-key="'+S.esc(l.key)+'"><div class="sf-art">'+l.vis+'</div><div class="sf-linfo"><b>'+S.esc(l.name)+'</b><small>'+(l.size?S.esc(l.size)+" · ":"")+S.fmt(l.price)+" "+S.CUR+'</small></div><button type="button" class="sf-lrm" data-rm aria-label="حذف من السلة"><i data-icon="trash-2" aria-hidden="true"></i></button><div class="sf-tail"><div class="sf-lqty"><button type="button" data-qdec aria-label="إنقاص الكمية">−</button><span>'+l.qty+'</span><button type="button" data-qinc aria-label="زيادة الكمية">+</button></div><strong>'+S.fmt(l.price*l.qty)+' <small>'+S.CUR+'</small></strong></div></div>'}).join("");
empty.hidden=count>0;lines.hidden=count===0;
var badge=document.querySelector("[data-cart-count]");badge.textContent=count;badge.hidden=count===0;
document.querySelector("[data-cart-total]").textContent=S.fmt(total)+" "+S.CUR;
document.querySelector("[data-mob-count]").textContent=count+" قطعة";
document.querySelector("[data-mob-total]").textContent=S.fmt(total)+" "+S.CUR;
document.querySelector("[data-mobilebar]").classList.toggle("show",count>0);
var ft=document.querySelector("[data-foot-cart]");if(!S.inCheckout)ft.hidden=count===0};
S.addToCart=function(p,size,qty){qty=qty||1;var key=String(p.id)+"|"+(size||"");var ex=S.cart.find(function(l){return l.key===key});if(ex)ex.qty+=qty;else S.cart.push({key:key,id:p.id,name:p.name,price:Number(p.price)||0,size:size,qty:qty,vis:S.visual(p)});S.renderCart();S.notice("أُضيف إلى السلة"+(qty>1?" × "+qty:""))};
S.notice=function(msg){var n=document.querySelector("[data-notice]");n.querySelector("[data-notice-text]").textContent=msg;n.classList.add("show");clearTimeout(noticeTimer);noticeTimer=setTimeout(function(){n.classList.remove("show")},2400)};
S.showCartView=function(){S.inCheckout=false;document.querySelector("[data-steps]").hidden=true;document.querySelector("[data-drawer-title]").textContent="سلة التسوق";document.querySelector("[data-body-form]").hidden=true;document.querySelector("[data-body-review]").hidden=true;document.querySelector("[data-body-success]").hidden=true;document.querySelector("[data-foot-form]").hidden=true;document.querySelector("[data-foot-review]").hidden=true;document.querySelector("[data-foot-cart]").hidden=S.cart.length===0;S.renderCart()};
S.openCart=function(){var d=document.querySelector("[data-cart]");d.hidden=false;document.querySelector("[data-scrim]").hidden=false;document.body.style.overflow="hidden";document.querySelector("[data-notice]").classList.remove("show");S.showCartView()};
S.closeCart=function(){document.querySelector("[data-cart]").hidden=true;if(document.querySelector("[data-modal]").hidden&&document.querySelector("[data-acc]").hidden)document.querySelector("[data-scrim]").hidden=true;document.body.style.overflow=""};
S.bindCart=function(){
document.querySelector("[data-cart-open]").addEventListener("click",S.openCart);
document.querySelector("[data-cart-close]").addEventListener("click",S.closeCart);
document.querySelector("[data-continue]").addEventListener("click",S.closeCart);
document.querySelector("[data-empty-shop]").addEventListener("click",function(){S.closeCart();document.getElementById("products").scrollIntoView({behavior:"smooth"})});
document.querySelector("[data-mob-open]").addEventListener("click",S.openCart);
document.querySelector("[data-notice-cart]").addEventListener("click",function(){S.openCart()});
var lines=document.querySelector("[data-cart-lines]");
lines.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var row=b.closest("[data-key]");if(!row)return;var key=row.getAttribute("data-key");var l=S.cart.find(function(x){return x.key===key});if(!l)return;
if(b.hasAttribute("data-qinc")){l.qty++;S.renderCart()}
if(b.hasAttribute("data-qdec")){l.qty=Math.max(1,l.qty-1);S.renderCart()}
if(b.hasAttribute("data-rm")){S.cart=S.cart.filter(function(x){return x.key!==key});if(S.cart.length===0)S.showCartView();else S.renderCart()}});
};
