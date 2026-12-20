/* Google Analytics 4: dán Mã đo lường dạng G-XXXXXXXXXX vào GA_ID. Để trống thì không chạy. */
var GA_ID="";
if(GA_ID){var g=document.createElement("script");g.async=true;g.src="https://www.googletagmanager.com/gtag/js?id="+GA_ID;document.head.appendChild(g);
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",GA_ID);}
function track(n,p){if(window.gtag)gtag("event",n,p||{})}
document.addEventListener("DOMContentLoaded",function(){
var mb=document.getElementById("mb"),menu=document.getElementById("menu");
if(mb&&menu){mb.onclick=function(){var o=menu.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.textContent=o?"\u2715":"\u2630"};
[].forEach.call(menu.querySelectorAll("a"),function(a){a.addEventListener("click",function(){menu.classList.remove("open");mb.setAttribute("aria-expanded","false");mb.textContent="\u2630"})})}
var th=document.getElementById("thanks");
if(th&&/[?&]da-gui=1/.test(location.search)){th.classList.add("on");track("generate_lead",{method:"form"})}
var f=document.getElementById("frm");
if(f&&window.fetch&&window.FormData){f.addEventListener("submit",function(e){e.preventDefault();
var btn=f.querySelector('button[type="submit"]'),old=btn.textContent,th=document.getElementById("thanks"),er=document.getElementById("ferr"),sd=document.getElementById("fsending");
th.classList.remove("on");if(er)er.classList.remove("on");btn.disabled=true;btn.classList.add("busy");btn.textContent=sd?sd.textContent:"...";
var data={};new FormData(f).forEach(function(v,k){data[k]=v});var c=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(c)c.abort()},30000);
track("form_submit");
fetch(f.action.replace("formsubmit.co/","formsubmit.co/ajax/"),{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(data),signal:c?c.signal:undefined})
.then(function(r){return r.json()}).then(function(d){if(String(d.success)==="true"){th.classList.add("on");f.reset();track("generate_lead",{method:"form"})}else{throw new Error("fail")}})
.catch(function(){if(er)er.classList.add("on")})
.then(function(){clearTimeout(tm);btn.disabled=false;btn.classList.remove("busy");btn.textContent=old;var tg=th.classList.contains("on")?th:er;if(tg)tg.scrollIntoView({behavior:"smooth",block:"center"})})})}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(!a)return;var h=a.getAttribute("href")||"";
if(h.indexOf("tel:")===0)track("click_call");else if(h.indexOf("zalo.me")>-1)track("click_zalo");else if(h.indexOf("mailto:")===0)track("click_email")});
});
/* Chọn ngôn ngữ */
document.addEventListener("DOMContentLoaded",function(){
var l=document.getElementById("lang"),b=document.getElementById("langbtn");if(!l||!b)return;
b.addEventListener("click",function(e){e.stopPropagation();var o=l.classList.toggle("open");b.setAttribute("aria-expanded",o)});
document.addEventListener("click",function(e){if(!l.contains(e.target)){l.classList.remove("open");b.setAttribute("aria-expanded","false")}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){l.classList.remove("open");b.setAttribute("aria-expanded","false")}});
});
/* Hiệu ứng: các khối hiện dần khi cuộn tới */
document.addEventListener("DOMContentLoaded",function(){
if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var els=document.querySelectorAll(".card,.step,.box,.form,.focus,details,.ctabox,.rel li,.imgs img,.body h2,.map");
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;el.classList.add("in");io.unobserve(el);setTimeout(function(){el.classList.remove("rv","in");el.style.transitionDelay=""},1100)}})},{rootMargin:"0px 0px -8% 0px",threshold:.08});
[].forEach.call(els,function(el){var p=el.parentNode,i=[].indexOf.call(p.children,el);el.style.transitionDelay=Math.min(i,5)*70+"ms";el.classList.add("rv");io.observe(el)});
});
