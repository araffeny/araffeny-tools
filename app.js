/* أدوات عرفني — تفاعلات Vanilla خفيفة مستوحاة من مكتبات واجهات مفتوحة المصدر.
   NumberFlow: أرقام متحركة · dnd-kit: سحب وإعادة ترتيب بمؤشر ولوحة مفاتيح
   Motion/Bézier: منحنيات ناعمة · React Bits: سبوت لايت وميلان · Magic UI: لمعة */
(function(){
"use strict";
var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- ظهور متدرج ---------- */
var revealEls = document.querySelectorAll(".reveal");
revealEls.forEach(function(el,i){ el.style.setProperty("--d",(i%8)*90+"ms"); });
if(reduced || !("IntersectionObserver" in window)){
  revealEls.forEach(function(el){ el.classList.add("in"); });
}else{
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
  },{threshold:.12});
  revealEls.forEach(function(el){ io.observe(el); });
}

/* ---------- سبوت لايت + ميلان خفيف ---------- */
if(!reduced && matchMedia("(hover:hover) and (pointer:fine)").matches){
  document.querySelectorAll(".card").forEach(function(card){
    card.addEventListener("pointermove",function(ev){
      var r = card.getBoundingClientRect();
      var x = (ev.clientX-r.left)/r.width, y = (ev.clientY-r.top)/r.height;
      card.style.setProperty("--mx",(x*100)+"%");
      card.style.setProperty("--my",(y*100)+"%");
      if(card.classList.contains("tilt") && !card.classList.contains("dragging")){
        card.style.transform = "perspective(900px) rotateX("+((0.5-y)*5)+"deg) rotateY("+((x-0.5)*6)+"deg) translateY(-3px)";
      }
    });
    card.addEventListener("pointerleave",function(){ card.style.transform=""; });
  });
}

/* ---------- أرقام متحركة (NumberFlow style) ---------- */
var easeOut = function(t){ return 1-Math.pow(1-t,4); };
window.animateNumber = function(el,to,opts){
  if(!el) return;
  opts = opts||{};
  var from = parseFloat(el.dataset.v||"0")||0;
  el.dataset.v = to;
  var fmt = opts.format || function(v){ return Math.round(v).toLocaleString("en-US"); };
  if(reduced || from===to){ el.textContent = fmt(to); return; }
  if(el._raf) cancelAnimationFrame(el._raf);
  var start = performance.now(), dur = opts.duration||550;
  var step = function(now){
    var t = Math.min(1,(now-start)/dur);
    el.textContent = fmt(from+(to-from)*easeOut(t));
    if(t<1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
};
document.querySelectorAll("[data-count]").forEach(function(el){
  animateNumber(el,parseFloat(el.dataset.count),{duration:1100});
});

/* ---------- نسخ مع تغذية راجعة ---------- */
window.copyText = function(text,btn){
  var done = function(){
    if(!btn) return;
    var old = btn.dataset.label || btn.textContent;
    btn.dataset.label = old;
    btn.textContent = "اتنسخ ✓"; btn.classList.add("copied");
    setTimeout(function(){ btn.textContent = old; btn.classList.remove("copied"); },1600);
  };
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done).catch(function(){ fallback(); });
  }else fallback();
  function fallback(){
    var ta=document.createElement("textarea"); ta.value=text; ta.style.position="fixed"; ta.style.opacity="0";
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); }catch(e){}
    ta.remove(); done();
  }
};

/* ---------- سحب وإعادة ترتيب بطاقات الأدوات (dnd-kit style) ---------- */
var grid = document.querySelector(".tools[data-sortable]");
if(grid){
  var KEY = "araffeny-tools-order";
  try{
    var saved = JSON.parse(localStorage.getItem(KEY)||"[]");
    saved.forEach(function(id){
      var el = grid.querySelector('[data-tool="'+id+'"]');
      if(el) grid.appendChild(el);
    });
  }catch(e){}
  var save = function(){
    try{ localStorage.setItem(KEY,JSON.stringify(
      Array.prototype.map.call(grid.children,function(c){return c.dataset.tool;}))); }catch(e){}
  };
  grid.querySelectorAll(".card").forEach(function(card){
    var handle = card.querySelector(".drag-handle");
    if(!handle) return;
    /* لوحة مفاتيح: الأسهم تنقل البطاقة */
    handle.addEventListener("keydown",function(ev){
      var prev = card.previousElementSibling, next = card.nextElementSibling;
      if((ev.key==="ArrowUp"||ev.key==="ArrowRight") && prev){ grid.insertBefore(card,prev); save(); handle.focus(); ev.preventDefault(); }
      if((ev.key==="ArrowDown"||ev.key==="ArrowLeft") && next){ grid.insertBefore(next,card); save(); handle.focus(); ev.preventDefault(); }
    });
    /* مؤشر: ماوس ولمس */
    handle.addEventListener("pointerdown",function(ev){
      ev.preventDefault();
      card.classList.add("dragging"); card.style.transform="";
      handle.setPointerCapture(ev.pointerId);
      var move = function(e){
        var el = document.elementFromPoint(e.clientX,e.clientY);
        var over = el && el.closest ? el.closest(".tools .card") : null;
        if(over && over!==card && over.parentNode===grid){
          var r = over.getBoundingClientRect();
          var after = (e.clientY-r.top) > r.height/2;
          grid.insertBefore(card, after ? over.nextSibling : over);
        }
      };
      var up = function(){
        card.classList.remove("dragging"); save();
        handle.removeEventListener("pointermove",move);
        handle.removeEventListener("pointerup",up);
        handle.removeEventListener("pointercancel",up);
      };
      handle.addEventListener("pointermove",move);
      handle.addEventListener("pointerup",up);
      handle.addEventListener("pointercancel",up);
    });
  });
}
})();
