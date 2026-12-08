/* Interactive mockups — progressive enhancement only.
   Patterns:
   [data-tabs] container: buttons with data-tab="x" switch sibling [data-panels] > [data-panel="x"].
   [data-filter-group]: buttons with data-filter="x" show/hide list items with data-tag (x or "all").
   Every mock renders a sensible default without JS. */
(function () {
  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    var buttons = root.querySelectorAll("[data-tab]");
    var panelHost = root.querySelector("[data-panels]");
    if (!panelHost) return;
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.classList.toggle("on", b === btn); });
        panelHost.querySelectorAll("[data-panel]").forEach(function (p) {
          p.hidden = p.getAttribute("data-panel") !== btn.getAttribute("data-tab");
        });
        root.setAttribute("data-state", btn.getAttribute("data-tab"));
      });
    });
  });

  document.querySelectorAll("[data-filter-group]").forEach(function (root) {
    var buttons = root.querySelectorAll("[data-filter]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var want = btn.getAttribute("data-filter");
        buttons.forEach(function (b) { b.classList.toggle("on", b === btn); });
        root.querySelectorAll("[data-tag]").forEach(function (item) {
          item.hidden = want !== "all" && item.getAttribute("data-tag") !== want;
        });
      });
    });
  });

  /* Soft-loop text cycling: data-cycle='["a","b","c"]' rotates every few seconds. */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) {
    document.querySelectorAll("[data-cycle]").forEach(function (el) {
      var values;
      try { values = JSON.parse(el.getAttribute("data-cycle")); } catch (e) { return; }
      if (!values || values.length < 2) return;
      var i = 0;
      setInterval(function () {
        if (document.hidden) return;
        i = (i + 1) % values.length;
        el.textContent = values[i];
      }, 3200);
    });
  }

  /* Running timecode: elements with data-timecode tick at 24fps from their start value. */
  var tcEls = document.querySelectorAll("[data-timecode]");
  if (tcEls.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var frame = 0;
    setInterval(function () {
      if (document.hidden) return;
      frame++;
      tcEls.forEach(function (el) {
        var f = frame % 24, s = Math.floor(frame / 24) % 60,
            m = Math.floor(frame / 1440) % 60, h = 1 + Math.floor(frame / 86400);
        function p(n) { return (n < 10 ? "0" : "") + n; }
        el.textContent = p(h) + ":" + p(m) + ":" + p(s) + ":" + p(f);
      });
    }, 1000 / 24);
  }

  /* Ruler nav: the playhead tracks scroll and the nearest section's marker
     goes current. Without JS the ruler stays a decorative scrub loop. */
  var ruler = document.querySelector(".ruler[data-ruler-nav]");
  if (ruler) {
    var marks = Array.prototype.slice.call(ruler.querySelectorAll(".ruler-mark"));
    var targets = marks
      .map(function (m) {
        var el = document.querySelector(m.getAttribute("href"));
        return el ? { mark: m, el: el } : null;
      })
      .filter(Boolean);
    if (targets.length) {
      ruler.classList.add("is-live");
      var playhead = ruler.querySelector(".playhead");
      var update = function () {
        var y = window.scrollY + window.innerHeight * 0.35;
        var current = targets[0];
        targets.forEach(function (t) {
          if (t.el.getBoundingClientRect().top + window.scrollY <= y) current = t;
        });
        targets.forEach(function (t) {
          if (t === current) t.mark.setAttribute("aria-current", "true");
          else t.mark.removeAttribute("aria-current");
        });
        if (playhead) playhead.style.left = current.mark.style.getPropertyValue("--x");
      };
      var queued = false;
      window.addEventListener("scroll", function () {
        if (queued) return;
        queued = true;
        setTimeout(function () { queued = false; update(); }, 80);
      }, { passive: true });
      update();
    }
  }

  /* Scroll-fade sections: [.scroll-fade] blocks fade and rise into place the
     first time they cross into view. The .will-fade class is added here, not
     in CSS, so a no-JS or reduced-motion visitor only ever sees the content
     at full opacity — never a section stuck invisible. */
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    var fadeEls = document.querySelectorAll(".scroll-fade");
    if (fadeEls.length) {
      var fadeObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.2 });
      fadeEls.forEach(function (el) {
        el.classList.add("will-fade");
        fadeObserver.observe(el);
      });
    }
  }

  /* About: hovering a locator marker previews its note in the EDL line
     above the ruler; clicking pins it. Home Assistant is pinned in the HTML. */
  var hobbyTrack = document.querySelector(".hobby-track");
  var hobbyNote = document.querySelector("[data-hobby-note]");
  if (hobbyTrack && hobbyNote) {
    var markers = [].slice.call(hobbyTrack.querySelectorAll(".hobby-marker"));
    var pinned = markers.filter(function (m) { return m.getAttribute("aria-pressed") === "true"; })[0] || markers[0];
    var showNote = function (m) {
      hobbyNote.querySelector(".hn-name").textContent = m.textContent.trim();
      hobbyNote.querySelector(".hn-text").textContent = m.getAttribute("data-note");
    };
    markers.forEach(function (m) {
      m.addEventListener("mouseenter", function () { showNote(m); });
      m.addEventListener("focus", function () { showNote(m); });
      m.addEventListener("blur", function () { showNote(pinned); });
      m.addEventListener("click", function () {
        pinned = m;
        markers.forEach(function (x) { x.setAttribute("aria-pressed", String(x === m)); });
        showNote(m);
      });
    });
    hobbyTrack.addEventListener("mouseleave", function () { showNote(pinned); });
  }

  /* Hero takes: a random headline on load; the TAKE counter in the TC line cycles. */
  var takeH = document.querySelector("[data-takes]");
  var takeBtn = document.querySelector("[data-take]");
  if (takeH && takeBtn) {
    var TAKES = [
      "Senior VFX Editor across 30+ productions. <em>I also build the pipeline tools the cut runs on.</em>",
      "30+ feature and series credits in VFX editorial. <em>I ship the software that cuts turnover friction.</em>",
      "From studio turnovers to custom Resolve tools: <em>I edit the cut and engineer the workflow.</em>",
      "Senior VFX Editor and pipeline builder. <em>30+ productions shipped; now automating the grunt work around the cut.</em>",
      "I cut VFX for 30+ productions. <em>Then I write the code so the next turnover takes minutes, not a morning.</em>",
      "Timelines, turnovers and Python. <em>A Senior VFX Editor who ships the tools around the cut.</em>",
      "Avid, Resolve and a terminal, open side by side. <em>30+ productions in VFX editorial, and the tooling to match.</em>",
      "The edit is the job. <em>The pipeline around it is the side project that kept growing.</em>"
    ];
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var ti = Math.floor(Math.random() * TAKES.length);
    var showTake = function (animate) {
      takeH.innerHTML = TAKES[ti];
      takeBtn.querySelector("[data-take-n]").textContent = pad(ti + 1);
      takeBtn.querySelector("[data-take-t]").textContent = pad(TAKES.length);
      if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) { takeH.classList.remove("take-fade"); void takeH.offsetWidth; takeH.classList.add("take-fade"); }
    };
    takeBtn.hidden = false;
    takeBtn.addEventListener("click", function () { ti = (ti + 1) % TAKES.length; showTake(true); });
    showTake(false);
  }

  /* Method steps: one open at a time; hover opens on fine pointers, tap elsewhere. */
  var stepsEl = document.querySelector("[data-steps]");
  if (stepsEl) {
    var steps = [].slice.call(stepsEl.querySelectorAll(".method-step"));
    var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    var openStep = function (s) {
      steps.forEach(function (x) {
        var on = x === s;
        x.classList.toggle("is-open", on);
        x.querySelector("button").setAttribute("aria-expanded", String(on));
      });
    };
    steps.forEach(function (s) {
      s.querySelector("button").addEventListener("click", function () { openStep(s); });
      s.addEventListener("mouseenter", function () { if (finePointer.matches) openStep(s); });
    });
  }
})();

/* Case-page locator gutter: highlights the section you are reading (same behaviour as blog posts) */
(function () {
  var ls = [].slice.call(document.querySelectorAll(".post-locs li"));
  var hs = [].slice.call(document.querySelectorAll(".post-text h2.loc"));
  if (!ls.length || !hs.length) return;
  var t;
  function mark() {
    var on = 0;
    hs.forEach(function (h, i) { if (h.getBoundingClientRect().top < innerHeight * 0.4) on = i; });
    ls.forEach(function (l, i) { l.classList.toggle("is-on", i === on); });
  }
  document.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(mark, 60); }, { passive: true, capture: true });
  addEventListener("load", mark);
  addEventListener("hashchange", function () { setTimeout(mark, 50); });
  mark();
})();
