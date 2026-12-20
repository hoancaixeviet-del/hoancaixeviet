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
var f=document.getElementById("frm");if(f)f.addEventListener("submit",function(){track("form_submit")});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(!a)return;var h=a.getAttribute("href")||"";
if(h.indexOf("tel:")===0)track("click_call");else if(h.indexOf("zalo.me")>-1)track("click_zalo");else if(h.indexOf("mailto:")===0)track("click_email")});
});
