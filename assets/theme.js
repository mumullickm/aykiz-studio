(function(){
var root=document.documentElement,KEY='aykiz-theme';
function saved(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function apply(t){
root.setAttribute('data-theme',t);
var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='cream'?'#F6F2EB':'#0B0712');
var b=document.querySelector('.mode');if(b){b.setAttribute('aria-pressed',t==='cream'?'true':'false');b.setAttribute('aria-label',t==='cream'?'Switch to dark theme':'Switch to cream theme')}
window.dispatchEvent(new Event('themechange'));
}
function current(){return saved()==='cream'?'cream':'dark'}
apply(current());
document.addEventListener('DOMContentLoaded',function(){
apply(current());
var b=document.querySelector('.mode');
if(b)b.addEventListener('click',function(){
var t=root.getAttribute('data-theme')==='cream'?'dark':'cream';
try{localStorage.setItem(KEY,t)}catch(e){}
apply(t);
});
});
window.addEventListener('storage',function(e){if(e.key===KEY)apply(current())});
window.addEventListener('pageshow',function(e){if(e.persisted)apply(current())});
})();
