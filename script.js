(function(){
  "use strict";
  // Before / after slider
  var projects = {
    "1": {
      before: {src:"assets/p1-pre.webp", alt:"Kupatilo od 6,5 m² pre adaptacije: stare pločice, kada sa zavesom i vodokotlić na zidu"},
      after: {src:"assets/p1-posle.webp", alt:"Kupatilo od 6,5 m² posle adaptacije: walk-in tuš, travertin i tamni kamen, mesingane slavine"},
      specs: ["6,5 m²","14 radnih dana","Demontaža kade, nove instalacije, hidroizolacija, walk-in tuš, keramika velikog formata, ugradni vodokotlić"]
    },
    "2": {
      before: {src:"assets/p2-pre.webp", alt:"Kupatilo od 4,8 m² pre adaptacije: stare plave pločice, kada sa zavesom i dotrajali ormarić"},
      after: {src:"assets/p2-posle.webp", alt:"Kupatilo od 4,8 m² posle adaptacije: bele porcelanske pločice, viseći ormarić od hrasta i mesingane slavine"},
      specs: ["4,8 m²","11 radnih dana","Kompletna zamena vodovodnih i kanalizacionih instalacija, hidroizolacija, ugradni vodokotlić, viseći nameštaj, nova keramika"]
    }
  };
  var frame = document.getElementById("ba-frame");
  var range = document.getElementById("ba-range");
  var before = document.getElementById("ba-before");
  var after = document.getElementById("ba-after");
  var panel = document.getElementById("ba-panel");
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".ba-tab"));

  function setPos(v){
    v = Math.max(0, Math.min(100, Math.round(v)));
    frame.style.setProperty("--pos", v + "%");
    if (String(range.value) !== String(v)) range.value = v;
    range.setAttribute("aria-valuetext", v + "% prikaza pre adaptacije");
  }
  range.addEventListener("input", function(){ setPos(Number(range.value)); });

  var dragging = false;
  function fromEvent(e){
    var r = frame.getBoundingClientRect();
    setPos(((e.clientX - r.left) / r.width) * 100);
  }
  frame.addEventListener("pointerdown", function(e){
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging = true;
    try { frame.setPointerCapture(e.pointerId); } catch(_){}
    fromEvent(e);
    range.focus({preventScroll:true});
  });
  frame.addEventListener("pointermove", function(e){
    if (!dragging) return;
    if (e.pointerType === "mouse") { fromEvent(e); return; }
    fromEvent(e);
  });
  function endDrag(e){ dragging = false; try { frame.releasePointerCapture(e.pointerId); } catch(_){} }
  frame.addEventListener("pointerup", endDrag);
  frame.addEventListener("pointercancel", endDrag);

  tabs.forEach(function(tab, i){
    tab.addEventListener("click", function(){ select(tab); });
    tab.addEventListener("keydown", function(e){
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        var next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        select(next); next.focus();
      }
    });
  });
  function select(tab){
    var p = projects[tab.dataset.p];
    tabs.forEach(function(t){
      var on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", tab.id);
    before.src = p.before.src; before.alt = p.before.alt;
    after.src = p.after.src; after.alt = p.after.alt;
    var dds = document.querySelectorAll("#ba-specs dd");
    p.specs.forEach(function(s, k){ if (dds[k]) dds[k].textContent = s; });
    setPos(50);
  }
  tabs.forEach(function(t){ t.tabIndex = t.classList.contains("is-active") ? 0 : -1; });

  // Estimate
  var form = document.getElementById("est-form");
  var out = document.getElementById("est-val");
  var base = {
    full: {s:[8,10], m:[10,12], l:[12,15], xl:[15,18]},
    part: {s:[3,4], m:[4,6], l:[5,7], xl:[7,9]}
  };
  function calc(){
    var size = form.querySelector("input[name=size]:checked").value;
    var scope = form.querySelector("input[name=scope]:checked").value;
    var r = base[scope][size].slice();
    if (form.heat.checked) { r[0] += 1; r[1] += 2; }
    if (form.walkin.checked && scope === "part") { r[0] += 1; r[1] += 1; }
    out.textContent = r[0] + "–" + r[1] + " radnih dana";
  }
  form.addEventListener("change", calc);
  form.addEventListener("submit", function(e){ e.preventDefault(); });
  calc();

  // Contact (demo)
  var cf = document.getElementById("contact-form");
  var ok = document.getElementById("contact-ok");
  var err = document.getElementById("contact-err");
  cf.addEventListener("submit", function(e){
    e.preventDefault();
    var name = cf.name.value.trim();
    var phone = cf.phone.value.trim();
    if (!name || phone.replace(/\D/g,"").length < 6) { err.hidden = false; ok.hidden = true; return; }
    err.hidden = true; ok.hidden = false;
    cf.reset();
  });
})();
