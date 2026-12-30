
(function(){
"use strict";
const CURRENCY="ر.س";
const esc=(s)=>{const str=s==null?"":String(s);return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");};
const PHOTOS=["perfume-oud","perfume-glass","perfume-gold","flowers-bouquet","desert","city-night","spa","skincare-serum"];
const rawProducts=[
 {id:"p1",name:"عود النخبة",cat:"عود وشرق",desc:"افتتاحية دخانية تثبت بعنبر دافئ",long:"عطر شرقي فاخر يبدأ بنفحة عود مدخنة، تنكشف على قلب عنبري دافئ، ثم تستقر على قاعدة كهرمانية تمنحك حضورًا ثابتًا طوال المساء.",notes:"عود، عنبر، كهرمان، فانيليا",price:459,tag:"الأكثر طلبًا",photo:"perfume-oud"},
 {id:"p2",name:"مسك الغروب",cat:"مسك وعنبر",desc:"مسك ناعم يلتف حول بشرتك",long:"تركيبة مسك نقي هادئة تبدأ ناعمة ثم تزداد دفئًا مع مرور الوقت، تترك أثرًا ناعمًا يشبه غروبًا دافئًا. مثالي للاستخدام اليومي.",notes:"مسك أبيض، زهرة بيضاء، خشب صندل",price:329,tag:"",photo:"perfume-glass"},
 {id:"p3",name:"ورد الطائف",cat:"زهري",desc:"ورد جبلي منعش بلمسة عودية",long:"احتفاء بورد الطائف الجبلي: افتتاحية منعشة من الورد تتوازن مع خلفية خشبية خفيفة، عطر نهاري راقٍ يليق بالمناسبات الصباحية.",notes:"ورد طائفي، فلفل وردي، عود خفيف",price:389,tag:"جديد",photo:"flowers-bouquet"},
 {id:"p4",name:"عنبر ليالي",cat:"مسك وعنبر",desc:"عنبر دافئ لسهرات الشتاء",long:"عنبر شرقي كثيف يمتزج بتوابل ذهبية، عطر ليلي دافئ يترك بصمة واضحة في الأماكن المغلقة ويصمد طويلًا في الليالي الباردة.",notes:"عنبر، قرفة، لبان، فانيليا",price:419,tag:"",photo:"desert"},
 {id:"p5",name:"الياسمين الدمشقي",cat:"زهري",desc:"ياسمين رقيق ينساب بهدوء",long:"ياسمين دمشقي فاتن يُفتتح برائحة زهرية شفافة، ويهبط على قاعدة مسكية ناعمة. عطر هادئ يصلح للعمل واللقاءات اليومية.",notes:"ياسمين، برغموت، مسك",price:299,tag:"",photo:"perfume-gold"},
 {id:"p6",name:"ليالي الرياض",cat:"عود وشرق",desc:"عود فاخر لسهرات العاصمة",long:"توليفة عود راقية من الطبقة العليا، ممزوجة بزعفران وورد، تعكس أناقة السهرات الخليجية وتترك أثرًا واضحًا محسوبًا.",notes:"عود ملكي، زعفران، ورد، مسك",price:549,tag:"",photo:"city-night"},
 {id:"p7",name:"نسيم الصباح",cat:"منعش",desc:"انتعاش حمضي نظيف ومشرق",long:"عطر نهاري منعش يفتتح بحمضيات براقة وخزامى هادئة، يوقظك بهدوء ويرافقك في مشاويرك الخفيفة دون أن يزاحم أحدًا.",notes:"برغموت، ليمون، خزامى، مسك",price:279,tag:"جديد",photo:"spa"},
 {id:"p8",name:"زعفران ملكي",cat:"عود وشرق",desc:"زعفران ذهبي بثبات طويل",long:"زعفران نادر يتقدّم التركيبة بلون ذهبي دافئ، تدعمه خلفية عودية مخملية. عطر مميز لمن يبحث عن توقيع خاص لا يتكرر.",notes:"زعفران، عود، جلد ناعم، مسك",price:359,tag:"",photo:"skincare-serum"}
];
let products=rawProducts.slice();
const sizes=["50 مل","100 مل","200 مل"];
const CATS=products.map(p=>p.cat).filter((v,i,a)=>a.indexOf(v)===i);
const RING='<svg class="sf-ring-corner" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="3"/></svg>';
const HEART='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';
const ADD='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
function priceHTML(p){
 if(p.price==null||p.price==="")return "";
 return esc(p.price)+'<small>'+CURRENCY+'</small>';
}
function cardHTML(p){
 return '<article class="sf-card" data-product data-id="'+esc(p.id)+'">'+
  '<div class="sf-art" data-open><img data-photo="'+esc(p.photo)+'" alt="'+esc(p.name)+'">'+RING+
  (p.tag?'<span class="sf-tag">'+esc(p.tag)+'</span>':'')+
  '<button type="button" class="sf-fav" aria-label="أضف للمفضلة" aria-pressed="false" data-fav>'+HEART+'</button></div>'+
  '<div class="sf-info"><small>'+esc(p.cat)+'</small><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p>'+
  '<div class="sf-buy"><strong class="sf-price">'+priceHTML(p)+'</strong><button type="button" class="sf-add" data-add>'+ADD+'أضف للسلة</button></div></div></article>';
}
function catCardHTML(cat,img,cls,desc){
 return '<button type="button" class="sf-cat '+cls+'" data-category="'+esc(cat)+'"><div class="sf-art"><img data-photo="'+img+'" alt="'+esc(cat)+'"></div><span><b>'+esc(cat)+'</b><small>'+esc(desc)+'</small></span></button>';
}
const catMeta={0:{img:"perfume-oud",cls:"big",desc:"خلطات خشبية دخانية تثبت طويلًا"},1:{img:"perfume-glass",cls:"",desc:"مسك وعنبر ناعمان يقتربان من بشرتك"},2:{img:"flowers-bouquet",cls:"",desc:"ورد وياسمين لساعات النهار"},3:{img:"spa",cls:"wide dark",desc:"حمضيات منعشة تفتح يومك بضوء"}};
window.Abq={esc,CURRENCY,rawProducts,PHOTOS,sizes,CATS};
window.Abq.getProducts=()=>products;
window.Abq.setProducts=(list)=>{products=list;window.Abq.emit("products",products);};
window.Abq.renderCats=()=>{
 const w=document.querySelector("[data-cats]");
 if(w){w.innerHTML=CATS.slice(0,4).map((c,i)=>{const m=catMeta[i]||catMeta[0];return catCardHTML(c,m.img,m.cls,m.desc);}).join("");}
 const mq=document.querySelector("[data-marquee]");
 if(mq){mq.innerHTML=CATS.map(c=>"<span>"+esc(c)+"</span><i></i>").join("")+CATS.map(c=>"<span>"+esc(c)+"</span><i></i>").join("");}
 const fw=document.querySelector("[data-filters]");
 if(fw){fw.innerHTML='<button type="button" class="on" data-category="all">الكل</button>'+CATS.map(c=>'<button type="button" data-category="'+esc(c)+'">'+esc(c)+'</button>').join("");}
};
window.Abq.renderCats();
window.Abq.cardHTML=cardHTML;
})();
