
(function(){
"use strict";
const mn=document.querySelector("[data-mnav]");
const scrim=document.querySelector("[data-scrim]");
document.querySelector("[data-nav-open]").addEventListener("click",()=>{mn.classList.add("open");scrim.hidden=false;});
document.querySelector("[data-nav-close]").addEventListener("click",()=>{mn.classList.remove("open");scrim.hidden=true;});
mn.addEventListener("click",e=>{if(e.target.closest("[data-nav-link]")){mn.classList.remove("open");scrim.hidden=true;}});
})();
