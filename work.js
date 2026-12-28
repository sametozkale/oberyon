(function () {
    const shots = document.querySelector(".shots");
    const footer = document.querySelector(".site-footer");
    if (shots && footer) {
        let frame = 0;

        function placeShots() {
            frame = 0;
            const left = shots.getBoundingClientRect().left;
            const height = shots.offsetHeight;
            const centered = (window.innerHeight - height) / 2;
            const limit = footer.getBoundingClientRect().top - left - height;
            const shift = Math.min(0, limit - centered);
            shots.style.transform = shift < -0.5
                ? "translateY(calc(-50% + " + shift.toFixed(2) + "px))"
                : "";
        }

        function scheduleShots() {
            if (frame) return;
            frame = window.requestAnimationFrame(placeShots);
        }

        window.addEventListener("scroll", scheduleShots, { passive: true });
        window.addEventListener("resize", scheduleShots);
        placeShots();
    }

    const stage = document.querySelector(".shot-stage");
    const lines = Array.from(document.querySelectorAll(".shot-line"));
    const card = document.querySelector(".shot-card");
    const frame = card && card.querySelector(".shot-frame");
    const preview = card && card.querySelector(".shot-rest");
    if (!shots || !stage || !lines.length || !card || !preview) return;

    const works = [
  {
    "name": "Design work 0.1",
    "src": "portfolio/full/D-0.1.webp",
    "card": "portfolio/card/D-0.1.webp"
  },
  {
    "name": "Design work 0.2",
    "src": "portfolio/full/D-0.2.webp",
    "card": "portfolio/card/D-0.2.webp"
  },
  {
    "name": "Design work 0.3",
    "src": "portfolio/full/D-0.3.webp",
    "card": "portfolio/card/D-0.3.webp"
  },
  {
    "name": "Design work 0.4",
    "src": "portfolio/full/D-0.4.webp",
    "card": "portfolio/card/D-0.4.webp"
  },
  {
    "name": "Design work 1",
    "src": "portfolio/full/D-1.webp",
    "card": "portfolio/card/D-1.webp"
  },
  {
    "name": "Design work 2",
    "src": "portfolio/full/D-2.webp",
    "card": "portfolio/card/D-2.webp"
  },
  {
    "name": "Design work 3",
    "src": "portfolio/full/D-3.webp",
    "card": "portfolio/card/D-3.webp"
  },
  {
    "name": "Design work 4",
    "src": "portfolio/full/D-4.webp",
    "card": "portfolio/card/D-4.webp"
  },
  {
    "name": "Design work 5",
    "src": "portfolio/full/D-5.webp",
    "card": "portfolio/card/D-5.webp"
  },
  {
    "name": "Design work 6",
    "src": "portfolio/full/D-6.webp",
    "card": "portfolio/card/D-6.webp"
  },
  {
    "name": "Design work 7",
    "src": "portfolio/full/D-7.webp",
    "card": "portfolio/card/D-7.webp"
  },
  {
    "name": "Design work 8",
    "src": "portfolio/full/D-8.webp",
    "card": "portfolio/card/D-8.webp"
  },
  {
    "name": "Design work 9",
    "src": "portfolio/full/D-9.webp",
    "card": "portfolio/card/D-9.webp"
  },
  {
    "name": "Design work 10",
    "src": "portfolio/full/D-10.webp",
    "card": "portfolio/card/D-10.webp"
  },
  {
    "name": "Design work 11",
    "src": "portfolio/full/D-11.webp",
    "card": "portfolio/card/D-11.webp"
  },
  {
    "name": "Design work 12",
    "src": "portfolio/full/D-12.webp",
    "card": "portfolio/card/D-12.webp"
  },
  {
    "name": "Design work 13",
    "src": "portfolio/full/D-13.webp",
    "card": "portfolio/card/D-13.webp"
  },
  {
    "name": "Design work 14",
    "src": "portfolio/full/D-14.webp",
    "card": "portfolio/card/D-14.webp"
  },
  {
    "name": "Design work 15",
    "src": "portfolio/full/D-15.webp",
    "card": "portfolio/card/D-15.webp"
  },
  {
    "name": "Component work 1",
    "src": "portfolio/full/C-1.webp",
    "card": "portfolio/card/C-1.webp"
  },
  {
    "name": "Component work 2",
    "src": "portfolio/full/C-2.webp",
    "card": "portfolio/card/C-2.webp"
  },
  {
    "name": "Component work 3",
    "src": "portfolio/full/C-3.webp",
    "card": "portfolio/card/C-3.webp"
  },
  {
    "name": "Component work 4",
    "src": "portfolio/full/C-4.webp",
    "card": "portfolio/card/C-4.webp"
  },
  {
    "name": "Component work 5",
    "src": "portfolio/full/C-5.webp",
    "card": "portfolio/card/C-5.webp"
  },
  {
    "name": "Component work 6",
    "src": "portfolio/full/C-6.webp",
    "card": "portfolio/card/C-6.webp"
  },
  {
    "name": "Component work 7",
    "src": "portfolio/full/C-7.webp",
    "card": "portfolio/card/C-7.webp"
  },
  {
    "name": "Component work 8",
    "src": "portfolio/full/C-8.webp",
    "card": "portfolio/card/C-8.webp"
  },
  {
    "name": "Component work 9",
    "src": "portfolio/full/C-9.webp",
    "card": "portfolio/card/C-9.webp"
  },
  {
    "name": "Component work 10",
    "src": "portfolio/full/C-10.webp",
    "card": "portfolio/card/C-10.webp"
  },
  {
    "name": "Component work 11",
    "src": "portfolio/full/C-11.webp",
    "card": "portfolio/card/C-11.webp"
  },
  {
    "name": "Component work 12",
    "src": "portfolio/full/C-12.webp",
    "card": "portfolio/card/C-12.webp"
  },
  {
    "name": "Component work 13",
    "src": "portfolio/full/C-13.webp",
    "card": "portfolio/card/C-13.webp"
  },
  {
    "name": "Component work 14",
    "src": "portfolio/full/C-14.webp",
    "card": "portfolio/card/C-14.webp"
  },
  {
    "name": "Component work 15",
    "src": "portfolio/full/C-15.webp",
    "card": "portfolio/card/C-15.webp"
  },
  {
    "name": "Component work 16",
    "src": "portfolio/full/C-16.webp",
    "card": "portfolio/card/C-16.webp"
  },
  {
    "name": "Component work 17",
    "src": "portfolio/full/C-17.webp",
    "card": "portfolio/card/C-17.webp"
  },
  {
    "name": "Component work 18",
    "src": "portfolio/full/C-18.webp",
    "card": "portfolio/card/C-18.webp"
  },
  {
    "name": "Website work 1",
    "src": "portfolio/full/W-1.webp",
    "card": "portfolio/card/W-1.webp"
  },
  {
    "name": "Website work 2",
    "src": "portfolio/full/W-2.webp",
    "card": "portfolio/card/W-2.webp"
  },
  {
    "name": "Website work 3",
    "src": "portfolio/full/W-3.webp",
    "card": "portfolio/card/W-3.webp"
  },
  {
    "name": "Website work 4",
    "src": "portfolio/full/W-4.webp",
    "card": "portfolio/card/W-4.webp"
  },
  {
    "name": "Website work 5",
    "src": "portfolio/full/W-5.webp",
    "card": "portfolio/card/W-5.webp"
  },
  {
    "name": "Website work 6",
    "src": "portfolio/full/W-6.webp",
    "card": "portfolio/card/W-6.webp"
  },
  {
    "name": "Website work 7",
    "src": "portfolio/full/W-7.webp",
    "card": "portfolio/card/W-7.webp"
  },
  {
    "name": "Website work 8",
    "src": "portfolio/full/W-8.webp",
    "card": "portfolio/card/W-8.webp"
  },
  {
    "name": "Website work 9",
    "src": "portfolio/full/W-9.webp",
    "card": "portfolio/card/W-9.webp"
  },
  {
    "name": "Website work 10",
    "src": "portfolio/full/W-10.webp",
    "card": "portfolio/card/W-10.webp"
  },
  {
    "name": "Website work 11",
    "src": "portfolio/full/W-11.webp",
    "card": "portfolio/card/W-11.webp"
  },
  {
    "name": "Website work 12",
    "src": "portfolio/full/W-12.webp",
    "card": "portfolio/card/W-12.webp"
  },
  {
    "name": "Website work 13",
    "src": "portfolio/full/W-13.webp",
    "card": "portfolio/card/W-13.webp"
  },
  {
    "name": "Website work 14",
    "src": "portfolio/full/W-14.webp",
    "card": "portfolio/card/W-14.webp"
  },
  {
    "name": "Mues AI Logo",
    "src": "portfolio/full/Mues-AI-Logo.webp",
    "card": "portfolio/card/Mues-AI-Logo.webp"
  },
  {
    "name": "Producter Logo",
    "src": "portfolio/full/Producter-Logo.webp",
    "card": "portfolio/card/Producter-Logo.webp"
  },
  {
    "name": "Roadmape Logo",
    "src": "portfolio/full/Roadmape-Logo.webp",
    "card": "portfolio/card/Roadmape-Logo.webp"
  },
  {
    "name": "Fussionary Logo",
    "src": "portfolio/full/Fussionary-Logo.webp",
    "card": "portfolio/card/Fussionary-Logo.webp"
  },
  {
    "name": "Oberyon Logo",
    "src": "portfolio/full/Oberyon-Logo.webp",
    "card": "portfolio/card/Oberyon-Logo.webp"
  }
];
    const rig = stage.querySelector(".hall-rig");
    const back = stage.querySelector(".hall-back");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rest = 8;
    const peak = 32;

    let cam = 80;
    let hallOrigin = 0;
    let windowStart = -1;
    let pointer = null;
    let lastFocus = null;
    let hot = -1;
    let shown = 0;
    let painted = -1;
    let front = null;
    let settling = false;
    let queued = null;
    let settleTimers = [];

    function metric(name, fallback) {
        return parseFloat(getComputedStyle(stage).getPropertyValue(name)) || fallback;
    }

    function shelfOf(card) {
        const side = Number(card.style.getPropertyValue("--side"));
        const index = Number(card.style.getPropertyValue("--i"));
        return {
            x: side * metric("--lane", 470),
            z: -index * metric("--gap", 470),
            turn: side * -metric("--yaw", 58)
        };
    }

    function writePose(card, pose) {
        card.style.setProperty("--hall-x", pose.x + "px");
        card.style.setProperty("--hall-z", pose.z + "px");
        card.style.setProperty("--hall-turn", pose.turn + "deg");
    }

    function clearSettle() {
        settleTimers.forEach(function (id) { window.clearTimeout(id); });
        settleTimers = [];
    }

    function later(fn, ms) {
        const id = window.setTimeout(fn, ms);
        settleTimers.push(id);
    }

    function sameSide(card) {
        const side = card.style.getPropertyValue("--side");
        const index = Number(card.style.getPropertyValue("--i"));
        const prev = [];
        const next = [];
        const ahead = [];
        rig.querySelectorAll(".hall-card").forEach(function (other) {
            if (other === card || other.style.getPropertyValue("--side") !== side) return;
            const i = Number(other.style.getPropertyValue("--i"));
            if (i === index - 1) prev.push(other);
            else if (i === index + 1) next.push(other);
            else if (i < index) ahead.push(other);
        });
        return { prev: prev, next: next, ahead: ahead };
    }

    function releaseFlat(card) {
        if (!card || !card.classList.contains("is-flat")) return;
        card.classList.remove("is-flat", "is-returning", "is-front");
        card.style.transition = "none";
        card.style.left = "";
        card.style.top = "";
        card.style.width = "";
        card.style.height = "";
        card.style.margin = "";
        card.style.zIndex = "";
        card.style.transform = "";
        card.style.transformOrigin = "";
        if (card.parentElement !== rig) rig.appendChild(card);
        writePose(card, shelfOf(card));
        card.getBoundingClientRect();
        card.style.transition = "";
    }

    function finishReturn(card, parted) {
        releaseFlat(card);
        restoreSlot(card);
        parted.forEach(function (other) {
            writePose(other, shelfOf(other));
        });
        card.classList.remove("is-front", "is-returning");
        stage.classList.remove("is-viewing");
        front = null;
        later(function () {
            parted.forEach(function (other) { other.classList.remove("is-parting"); });
            stage.classList.remove("is-settling");
            settling = false;
            kickFades();
            const next = queued;
            queued = null;
            if (next && next.isConnected) present(next);
        }, reduced ? 0 : 480);
    }

    function shelve() {
        if (!front || settling) return;
        window.clearTimeout(navTimer);
        nav.classList.add("is-out");
        const card = front;
        const side = Number(card.style.getPropertyValue("--side"));
        const openZ = metric("--gap", 470) * 0.22;
        const openX = side * metric("--lane", 470) * 0.36;
        const group = sameSide(card);
        const parted = group.prev.concat(group.next, group.ahead);
        settling = true;
        stage.classList.add("is-settling");
        card.classList.add("is-returning");
        parted.forEach(function (other) { other.classList.add("is-parting"); });
        group.prev.forEach(function (other) {
            const pose = shelfOf(other);
            writePose(other, { x: pose.x + openX, z: pose.z + openZ, turn: pose.turn });
        });
        group.next.forEach(function (other) {
            const pose = shelfOf(other);
            writePose(other, { x: pose.x + openX, z: pose.z - openZ * 1.6, turn: pose.turn });
        });
        group.ahead.forEach(function (other) {
            const pose = shelfOf(other);
            writePose(other, { x: pose.x + openX, z: pose.z, turn: pose.turn });
        });
        if (reduced) {
            releaseFlat(card);
            finishReturn(card, parted);
            return;
        }
        const from = card._flatFrom;
        const frame = hallFrame();
        if (from) {
            const dx = from.cx - (frame.left + frame.w / 2);
            const dy = from.cy - (frame.top + frame.h / 2);
            const scale = Math.max(0.12, Math.min(from.w / frame.w, from.h / frame.h));
            card.style.transform = "translate(" + dx.toFixed(2) + "px, " + dy.toFixed(2) + "px) scale(" + scale.toFixed(4) + ")";
        }
        later(function () {
            finishReturn(card, parted);
        }, 1400);
    }

    function present(card) {
        if (!card) return;
        if (settling) {
            queued = card === front ? null : card;
            return;
        }
        if (front === card) {
            shelve();
            return;
        }
        if (front) {
            queued = card;
            shelve();
            return;
        }
        front = card;
        clearRaise();
        const img = card.querySelector("img");
        slotSrc = img.dataset.src || "";
        useOriginal(img);
        const host = stage.getBoundingClientRect();
        const seen = card.getBoundingClientRect();
        card._flatFrom = {
            cx: seen.left + seen.width / 2 - host.left,
            cy: seen.top + seen.height / 2 - host.top,
            w: seen.width,
            h: seen.height
        };
        const frame = hallFrame();
        const dx = card._flatFrom.cx - (frame.left + frame.w / 2);
        const dy = card._flatFrom.cy - (frame.top + frame.h / 2);
        const scale = Math.max(0.12, Math.min(card._flatFrom.w / frame.w, card._flatFrom.h / frame.h));
        stage.appendChild(card);
        card.classList.add("is-front", "is-flat");
        card.style.transition = "none";
        card.style.margin = "0";
        card.style.zIndex = "5";
        fitPreview(card);
        card.style.transformOrigin = "center center";
        card.style.transform = "translate(" + dx.toFixed(2) + "px, " + dy.toFixed(2) + "px) scale(" + scale.toFixed(4) + ")";
        card.getBoundingClientRect();
        card.style.transition = "";
        card.style.transform = "translate(0px, 0px) scale(1)";
        card.style.setProperty("--fade", "1");
        stage.classList.add("is-viewing");
        armNav();
    }

    function gap() {
        return parseFloat(getComputedStyle(stage).getPropertyValue("--gap")) || 292;
    }

    function depthCount() {
        return Math.ceil(works.length / 2);
    }

    function setCam(next) {
        if (front) return;
        const max = Math.max(0, (depthCount() - 1) * gap() - 40);
        cam = Math.min(max, Math.max(-30, next));
        rig.style.setProperty("--cam", cam + "px");
        placeWindow(false);
        kickFades();
    }

    function fadeFor(index) {
        const g = gap();
        const ahead = index * g - cam;
        const near = g * 2.4;
        const far = g * 6.6;
        if (ahead <= near) return 1;
        const t = Math.min(1, (ahead - near) / (far - near));
        const s = t * t * (3 - 2 * t);
        return 1 - s * 0.84;
    }

    let fadeJob = 0;
    let fadeStamp = 0;

    function paintFades(now) {
        fadeJob = 0;
        if (stage.hidden || front || settling) return;
        const prev = fadeStamp || now;
        fadeStamp = now;
        const dt = Math.min(48, Math.max(0, now - prev));
        const glide = stage.classList.contains("is-drag") || reduced ? 1 : 1 - Math.pow(0.002, dt / 520);
        let live = false;
        pool.forEach(function (figure) {
            if (figure.hidden || figure.classList.contains("is-front")) return;
            const index = Number(figure.style.getPropertyValue("--i"));
            const target = fadeFor(index);
            const current = parseFloat(figure.style.getPropertyValue("--fade"));
            const base = Number.isFinite(current) ? current : target;
            const next = Math.abs(target - base) < 0.004 ? target : base + (target - base) * glide;
            if (Math.abs(next - target) > 0.004) live = true;
            figure.style.setProperty("--fade", next.toFixed(4));
        });
        if (live) fadeJob = window.requestAnimationFrame(paintFades);
        else fadeStamp = 0;
    }

    function kickFades() {
        if (stage.hidden || front || settling) return;
        if (!fadeJob) fadeJob = window.requestAnimationFrame(paintFades);
    }

    const SPAN = 8;
    const pool = [];

    function cardFigure(side) {
        const figure = document.createElement("figure");
        figure.className = "hall-card is-live " + (side === "-1" ? "is-left" : "is-right");
        figure.style.setProperty("--side", side);
        const img = document.createElement("img");
        img.alt = "";
        img.decoding = "async";
        const select = document.createElement("span");
        select.className = "hall-select";
        select.setAttribute("aria-hidden", "true");
        for (let n = 0; n < 4; n += 1) select.append(document.createElement("i"));
        figure.append(img, select);
        return figure;
    }

    function holdFrame(img) {
        const current = img.currentSrc || img.getAttribute("src");
        if (!current) return;
        img.style.backgroundImage = "url(\"" + current.replace(/"/g, "%22") + "\")";
    }

    function swapWhenReady(img, url) {
        if (!img || !url || img.getAttribute("src") === url) return;
        const token = String((Number(img.dataset.swap) || 0) + 1);
        img.dataset.swap = token;
        holdFrame(img);
        const probe = new Image();
        probe.decoding = "async";
        probe.src = url;
        function apply() {
            if (!img.isConnected || img.dataset.swap !== token) return;
            holdFrame(img);
            if (img.getAttribute("src") !== url) img.src = url;
        }
        if (probe.complete && probe.naturalWidth) apply();
        else probe.decode().then(apply, apply);
    }

    function showWork(img, work, near) {
        img.alt = work.name;
        const url = near ? work.src : (work.card || work.src);
        const same = img.dataset.src === work.src && img.getAttribute("src");
        if (same && (img.dataset.full === "1" || !near)) return;
        img.dataset.src = work.src;
        img.dataset.full = near ? "1" : "0";
        swapWhenReady(img, url);
    }

    function useOriginal(img) {
        const src = img && img.dataset.src;
        if (!src) return;
        img.dataset.full = "1";
        swapWhenReady(img, src);
    }

    let slotSrc = "";

    function restoreSlot(card) {
        if (!slotSrc) return;
        const src = slotSrc;
        slotSrc = "";
        const work = works.find(function (item) { return item.src === src; });
        const img = card.querySelector("img");
        if (!work || !img) return;
        img.alt = work.name;
        img.dataset.src = work.src;
        img.dataset.full = "1";
        swapWhenReady(img, work.src);
    }

    function stepFront(dir) {
        if (!front || settling) return;
        const img = front.querySelector("img");
        let index = works.findIndex(function (item) { return item.src === img.dataset.src; });
        if (index < 0) index = 0;
        const work = works[(index + dir + works.length) % works.length];
        img.alt = work.name;
        img.dataset.src = work.src;
        img.dataset.full = "1";
        stage.setAttribute("aria-label", work.name);
        swapWhenReady(img, work.src);
    }

    const nav = stage.querySelector(".hall-nav");
    const prevBtn = nav.querySelector(".hall-prev");
    const nextBtn = nav.querySelector(".hall-next");
    let navTimer = 0;

    function navReady() {
        if (view === "sphere") return held >= 0 && !sphereReturning;
        return front && !settling && !front.classList.contains("is-returning") && stage.classList.contains("is-viewing");
    }

    function pinNav() {
        if (!navReady()) return false;
        const card = view === "sphere" ? sphere.querySelector(".sphere-card.is-facing") : front;
        if (!card) return false;
        const box = card.getBoundingClientRect();
        const host = stage.getBoundingClientRect();
        if (box.width < 2) return false;
        nav.style.left = (box.left - host.left + box.width / 2) + "px";
        nav.style.top = Math.min(box.bottom - host.top + 16, host.height - 62) + "px";
        nav.style.transform = "translateX(-50%)";
        return true;
    }

    function showNav() {
        if (!pinNav()) return;
        nav.hidden = false;
        if (!nav.classList.contains("is-out")) return;
        window.requestAnimationFrame(function () {
            if (!navReady()) return;
            nav.classList.remove("is-out");
        });
    }

    function armNav() {
        window.clearTimeout(navTimer);
        nav.classList.add("is-out");
        if (reduced) {
            showNav();
            return;
        }
        navTimer = window.setTimeout(showNav, 1200);
    }

    stage.addEventListener("transitionend", function (event) {
        if (event.propertyName !== "--hall-z" || event.target !== front || !navReady()) return;
        window.clearTimeout(navTimer);
        showNav();
    });

    prevBtn.addEventListener("pointerdown", function (event) { event.stopPropagation(); });
    nextBtn.addEventListener("pointerdown", function (event) { event.stopPropagation(); });
    prevBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        if (view === "sphere" && held >= 0) stepSphere(-1);
        else stepFront(-1);
    });
    nextBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        if (view === "sphere" && held >= 0) stepSphere(1);
        else stepFront(1);
    });
    window.addEventListener("resize", function () {
        if (front && front.classList.contains("is-flat") && !front.classList.contains("is-returning")) {
            front.style.transition = "none";
            fitPreview(front);
            front.style.transform = "translate(0px, 0px) scale(1)";
            front.getBoundingClientRect();
            front.style.transition = "";
        }
        const facing = sphere.querySelector(".sphere-card.is-facing");
        if (facing && !sphereReturning) {
            facing.style.transition = "none";
            fitPreview(facing);
            facing.style.transform = "translate(0px, 0px) rotate(0rad) scale(1)";
            facing.getBoundingClientRect();
            facing.style.transition = "";
        }
        if (nav.classList.contains("is-out")) return;
        pinNav();
    });

    function ensurePool() {
        while (pool.length < SPAN * 2) {
            const side = pool.length % 2 === 0 ? "-1" : "1";
            const figure = cardFigure(side);
            rig.append(figure);
            pool.push(figure);
        }
    }

    function placeWindow(force) {
        const depth = depthCount();
        const g = gap();
        let start = Math.max(0, Math.floor((cam - 420) / g) - 1);
        if (start + SPAN > depth) start = Math.max(0, depth - SPAN);
        if (!force && start === windowStart) return;
        windowStart = start;
        clearRaise();
        ensurePool();
        const count = works.length;
        const steps = depth;
        const shownFade = new Map();
        pool.forEach(function (figure) {
            if (!figure.hidden) {
                const key = figure.style.getPropertyValue("--i") + ":" + figure.style.getPropertyValue("--side");
                const fade = parseFloat(figure.style.getPropertyValue("--fade"));
                if (Number.isFinite(fade)) shownFade.set(key, fade);
            }
            figure.classList.add("is-instant");
        });
        for (let n = 0; n < SPAN; n += 1) {
            const step = start + n;
            const fade = fadeFor(step);
            const left = works[(hallOrigin + step) % count];
            const rightWork = works[(hallOrigin + steps + step) % count];
            [left, rightWork].forEach(function (work, lane) {
                const figure = pool[n * 2 + lane];
                const duplicate = lane === 1 && rightWork === left;
                const visible = step < depth && !duplicate && fade > 0.04;
                figure.hidden = !visible;
                if (!visible) return;
                const side = lane === 0 ? "-1" : "1";
                figure.classList.toggle("is-left", side === "-1");
                figure.classList.toggle("is-right", side === "1");
                figure.style.setProperty("--side", side);
                figure.style.setProperty("--i", String(step));
                const carried = shownFade.get(String(step) + ":" + side);
                figure.style.setProperty("--fade", (Number.isFinite(carried) ? carried : fade).toFixed(4));
                writePose(figure, shelfOf(figure));
                showWork(figure.querySelector("img"), work, n < 3);
            });
        }
        rig.getBoundingClientRect();
        pool.forEach(function (figure) { figure.classList.remove("is-instant"); });
    }

    let fullWarmed = false;

    function warmFull() {
        if (fullWarmed) return;
        fullWarmed = true;
        let index = 0;
        function step() {
            const end = Math.min(works.length, index + 2);
            for (; index < end; index += 1) {
                const img = new Image();
                img.decoding = "async";
                img.src = works[index].src;
            }
            if (index < works.length) window.setTimeout(step, 70);
        }
        step();
    }

    function openInSphere(i) {
        if (view !== "sphere") setView("sphere");
        open(i);
    }

    function open(i) {
        const wasClosed = stage.hidden;
        pool.forEach(releaseFlat);
        clearSettle();
        settling = false;
        queued = null;
        front = null;
        stage.classList.remove("is-viewing", "is-settling");
        stage.hidden = false;
        hallOrigin = i;
        windowStart = -1;
        rig.style.transition = "none";
        setCam(140);
        document.body.classList.add("is-shot");
        if (wasClosed) lastFocus = document.activeElement;
        rig.getBoundingClientRect();
        rig.style.transition = reduced ? "none" : "";
        stage.focus();
        warmFull();
        if (view === "sphere" || view === "grid") {
            stage.classList.add("is-sphere");
            setGrid(view === "grid");
            bootSphere();
        }
        placeThumb(wasClosed);
    }

    function close() {
        if (stage.hidden) return;
        pool.forEach(releaseFlat);
        clearSettle();
        settling = false;
        queued = null;
        front = null;
        stage.classList.remove("is-viewing", "is-settling");
        windowStart = -1;
        stage.classList.remove("is-aimed");
        clearRaise();
        window.clearTimeout(navTimer);
        nav.classList.add("is-out");
        nav.hidden = true;
        slotSrc = "";
        stage.hidden = true;
        document.body.classList.remove("is-shot");
        pointer = null;
        stage.classList.remove("is-drag");
        if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }

    let origin = 0;
    const widths = lines.map(function () { return rest; });
    let widthJob = 0;
    let follow = -1;
    let edgeFrame = 0;
    let edgeStamp = 0;
    let edgeHeld = false;

    function widthFor(distance) {
        return Math.max(rest, peak - distance * 4);
    }

    function nearestLine(clientY) {
        let best = 0;
        let bestDist = Infinity;
        lines.forEach(function (line, index) {
            const box = line.getBoundingClientRect();
            const mid = box.top + box.height / 2;
            const distance = Math.abs(clientY - mid);
            if (distance < bestDist) {
                bestDist = distance;
                best = index;
            }
        });
        return best;
    }

    function imageFor(line) {
        return (origin + line + works.length) % works.length;
    }

    function tickWidths() {
        let live = false;
        const ease = reduced ? 1 : 0.16;
        lines.forEach(function (line, i) {
            const distance = follow < 0 ? null : Math.abs(i - follow);
            const goal = distance === null ? rest : widthFor(distance);
            const next = Math.abs(goal - widths[i]) < 0.12 ? goal : widths[i] + (goal - widths[i]) * ease;
            if (next !== widths[i]) {
                widths[i] = next;
                line.style.width = next.toFixed(2) + "px";
            }
            line.classList.toggle("is-peak", follow === i);
            if (Math.abs(next - goal) > 0.12) live = true;
        });
        widthJob = live ? window.requestAnimationFrame(tickWidths) : 0;
    }

    function followLine(index) {
        follow = index;
        if (!widthJob) widthJob = window.requestAnimationFrame(tickWidths);
    }

    function placeCard(index, jump) {
        const rail = shots.getBoundingClientRect();
        const box = lines[index].getBoundingClientRect();
        const top = (box.top + box.height / 2 - rail.top) + "px";
        if (jump) {
            card.style.transition = "none";
            card.style.top = top;
            card.getBoundingClientRect();
            card.style.transition = "";
            return;
        }
        card.style.top = top;
    }

    function paint() {
        const work = works[shown];
        if (!work) return;
        if (painted !== shown) {
            preview.src = work.card || work.src;
            preview.alt = work.name;
            frame.setAttribute("aria-label", "Open " + work.name);
            painted = shown;
        }
        lines.forEach(function (line, i) {
            line.setAttribute("aria-label", works[imageFor(i)].name);
        });
    }

    function stopEdge() {
        if (edgeFrame) window.cancelAnimationFrame(edgeFrame);
        edgeFrame = 0;
        edgeStamp = 0;
        edgeHeld = false;
    }

    function edgeLoop(now) {
        edgeFrame = 0;
        if (hot !== 0 && hot !== lines.length - 1) return;
        if (!edgeStamp) edgeStamp = now;
        const wait = edgeHeld ? 340 : 260;
        if (now - edgeStamp >= wait) {
            origin = (origin + (hot === 0 ? -1 : 1) + works.length) % works.length;
            shown = imageFor(hot);
            edgeStamp = now;
            edgeHeld = true;
            paint();
        }
        edgeFrame = window.requestAnimationFrame(edgeLoop);
    }

    function startEdge() {
        edgeHeld = false;
        edgeStamp = 0;
        if (!edgeFrame) edgeFrame = window.requestAnimationFrame(edgeLoop);
    }

    function engage(clientY) {
        const index = nearestLine(clientY);
        if (index === hot) return;
        const first = !shots.classList.contains("is-hot");
        hot = index;
        shown = imageFor(index);
        placeCard(index, first);
        shots.classList.add("is-hot");
        followLine(index);
        paint();
        if (index === 0 || index === lines.length - 1) startEdge();
        else stopEdge();
    }

    function release() {
        hot = -1;
        shots.classList.remove("is-hot");
        followLine(-1);
        stopEdge();
    }

    function insidePreview(x, y) {
        if (shots.classList.contains("is-hot") && frame) {
            const box = frame.getBoundingClientRect();
            const rail = shots.getBoundingClientRect();
            const left = Math.min(rail.left, box.left) - 12;
            if (x >= left && x <= box.right + 12 && y >= box.top - 12 && y <= box.bottom + 12) return "card";
        }
        const rail = shots.getBoundingClientRect();
        if (x >= rail.left - 16 && x <= rail.right + 10 && y >= rail.top - 24 && y <= rail.bottom + 24) return "rail";
        return "";
    }

    function track(event) {
        if (event.pointerType === "touch") return;
        const where = insidePreview(event.clientX, event.clientY);
        if (where === "card" || where === "rail") engage(event.clientY);
        else if (shots.classList.contains("is-hot")) release();
    }

    shots.addEventListener("pointermove", track);
    window.addEventListener("pointermove", function (event) {
        if (!shots.classList.contains("is-hot")) return;
        track(event);
    });

    shots.addEventListener("pointerleave", function (event) {
        if (event.relatedTarget && shots.contains(event.relatedTarget)) return;
        if (insidePreview(event.clientX, event.clientY)) return;
        release();
    });

    lines.forEach(function (line) {
        line.addEventListener("focus", function () {
            const index = Number(line.getAttribute("data-line")) || 0;
            const first = !shots.classList.contains("is-hot");
            hot = index;
            shown = imageFor(index);
            placeCard(index, first);
            shots.classList.add("is-hot");
            followLine(index);
            paint();
        });
        line.addEventListener("click", function () {
            openInSphere(Math.round(shown));
        });
    });

    frame.addEventListener("click", function () {
        openInSphere(Math.round(shown));
    });

    back.addEventListener("pointerdown", function (event) {
        event.stopPropagation();
    });

    back.addEventListener("click", function () {
        if (view === "sphere") {
            if (held >= 0) closeSpherePreview();
            else close();
            return;
        }
        if (view === "grid") {
            if (focused >= 0) closeLit();
            else close();
            return;
        }
        if (front) shelve();
        else close();
    });

    let raised = null;

    function clearRaise() {
        rig.querySelectorAll(".is-raised, .is-aside-prev, .is-aside-next").forEach(function (el) {
            el.classList.remove("is-raised", "is-aside-prev", "is-aside-next");
        });
        raised = null;
    }

    function raise(card) {
        if (!card || card.hidden || front || settling || stage.classList.contains("is-drag") || stage.classList.contains("is-viewing")) return;
        if (raised === card) return;
        clearRaise();
        raised = card;
        card.classList.add("is-raised");
        const group = sameSide(card);
        group.prev.forEach(function (other) { other.classList.add("is-aside-prev"); });
        group.next.forEach(function (other) { other.classList.add("is-aside-next"); });
    }

    function stillOn(card, x, y) {
        const box = card.getBoundingClientRect();
        const pad = 36;
        return x >= box.left - pad && x <= box.right + pad && y >= box.top - pad && y <= box.bottom + pad;
    }

    stage.addEventListener("pointermove", function (event) {
        if (view === "sphere" || view === "grid" || pointer || front || settling || stage.classList.contains("is-drag")) return;
        const hit = event.target.closest && event.target.closest(".hall-card");
        if (hit && !hit.hidden) {
            stage.classList.add("is-aimed");
            raise(hit);
            return;
        }
        if (raised && stillOn(raised, event.clientX, event.clientY)) return;
        clearRaise();
        stage.classList.remove("is-aimed");
    });

    stage.addEventListener("pointerleave", function () {
        if (view === "sphere" || view === "grid") return;
        clearRaise();
        stage.classList.remove("is-aimed");
    });

    stage.addEventListener("pointerdown", function (event) {
        if (view === "sphere" || view === "grid") return;
        if (event.button !== 0) return;
        if (event.target.closest(".hall-nav") || event.target.closest(".hall-back") || event.target.closest(".view-switch")) return;
        pointer = { id: event.pointerId, x: event.clientX, cam: cam };
        stage.setPointerCapture(event.pointerId);
        stage.classList.add("is-drag");
    });

    stage.addEventListener("pointermove", function (event) {
        if (view === "sphere" || view === "grid" || !pointer || pointer.id !== event.pointerId) return;
        setCam(pointer.cam + (event.clientX - pointer.x) * 1.35);
    });

    function endPointer(event) {
        if (view === "sphere" || view === "grid" || !pointer || pointer.id !== event.pointerId) return;
        const moved = Math.abs(event.clientX - pointer.x);
        pointer = null;
        stage.classList.remove("is-drag");
        if (moved >= 6) {
            clearRaise();
            stage.classList.remove("is-aimed");
        }
        if (moved < 6) {
            const hit = document.elementFromPoint(event.clientX, event.clientY);
            const card = hit && hit.closest(".hall-card");
            if (hit && (hit.closest(".hall-back") || hit.closest(".hall-nav") || hit.closest(".view-switch"))) return;
            if (card && card !== front) present(card);
        }
    }

    stage.addEventListener("pointerup", endPointer);
    stage.addEventListener("pointercancel", endPointer);

    stage.addEventListener("wheel", function (event) {
        if (stage.hidden) return;
        if (view === "grid") {
            if (focused >= 0) return;
            event.preventDefault();
            reelAim = null;
            reelV += event.deltaY * 0.0015;
            kickReel();
            return;
        }
        if (view !== "hall") return;
        event.preventDefault();
        setCam(cam + event.deltaY * 0.85);
    }, { passive: false });

    document.addEventListener("keydown", function (event) {
        if (stage.hidden) return;
        if (view === "grid") {
            if (event.key === "Escape") {
                event.preventDefault();
                if (focused >= 0) closeLit();
                else close();
            } else if (focused >= 0 && (event.key === "ArrowRight" || event.key === "ArrowDown")) {
                event.preventDefault();
                stepLit(1);
            } else if (focused >= 0 && (event.key === "ArrowLeft" || event.key === "ArrowUp")) {
                event.preventDefault();
                stepLit(-1);
            } else if (event.key === "ArrowDown") {
                event.preventDefault();
                nudgeReel(1);
            } else if (event.key === "ArrowUp") {
                event.preventDefault();
                nudgeReel(-1);
            }
            return;
        }
        if (view === "sphere") {
            if (event.key === "Escape") {
                event.preventDefault();
                if (held >= 0) closeSpherePreview();
                else close();
            } else if (held >= 0 && (event.key === "ArrowRight" || event.key === "ArrowDown")) {
                event.preventDefault();
                stepSphere(1);
            } else if (held >= 0 && (event.key === "ArrowLeft" || event.key === "ArrowUp")) {
                event.preventDefault();
                stepSphere(-1);
            } else if (event.key === "ArrowRight") {
                event.preventDefault();
                turn(8, 0);
                velX = 0;
                velY = 0;
            } else if (event.key === "ArrowLeft") {
                event.preventDefault();
                turn(-8, 0);
                velX = 0;
                velY = 0;
            } else if (event.key === "ArrowDown") {
                event.preventDefault();
                turn(0, 8);
                velX = 0;
                velY = 0;
            } else if (event.key === "ArrowUp") {
                event.preventDefault();
                turn(0, -8);
                velX = 0;
                velY = 0;
            }
            return;
        }
        if (event.key === "Escape") {
            event.preventDefault();
            if (front) shelve();
            else close();
        } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
            event.preventDefault();
            if (front) stepFront(1);
            else setCam(cam + gap());
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
            event.preventDefault();
            if (front) stepFront(-1);
            else setCam(cam - gap());
        }
    });

    if (reduced) rig.style.transition = "none";

    const sphere = stage.querySelector(".sphere");
    const sphereStage = sphere.querySelector(".sphere-stage");
    const world = sphere.querySelector(".sphere-world");
    const orb = sphere.querySelector(".sphere-orb");
    const rows = sphere.querySelector(".sphere-rows");
    const lit = sphere.querySelector(".sphere-lit");
    const plate = sphere.querySelector(".sphere-plate");
    const litImg = plate.querySelector("img");
    const switcher = stage.querySelector(".view-switch");
    let view = "grid";
    let focused = -1;
    let sourceEl = null;
    let camZ = 0;
    let velX = 0;
    let velY = 0;
    let dolly = 0;
    let dragging = false;
    let radius = 280;
    let perspective = 1150;
    let laidW = 0;
    let laidH = 0;
    let raf = 0;
    let built = false;
    let gridBuilt = false;
    let ptr = null;
    const cards = [];
    const units = [];
    const tilt0 = -4 * Math.PI / 180;
    let R = [1, 0, 0, 0, Math.cos(tilt0), -Math.sin(tilt0), 0, Math.sin(tilt0), Math.cos(tilt0)];

    const INTRO_DELAY = 1.35;
    const INTRO_ORBIT = 2.5;
    const INTRO_STAGGER = 1.5;
    const INTRO_FADE = 1.2;
    const INTRO_ENTER = 0.82;
    const INTRO_END = INTRO_DELAY + INTRO_ORBIT;
    let introAt = 0;
    let introOn = false;
    let introYaw = 0;
    let autoSpin = true;
    let sphereScale = 1;
    let eyeRatio = 3;
    let tilePx = 160;
    const SPHERE_SHARP = 4;
    function tileLayout() {
        return tilePx * SPHERE_SHARP;
    }
    function homePose(unit) {
        return "rotateY(" + unit.lon.toFixed(3) + "deg) rotateX(" + unit.lat.toFixed(3) + "deg) translateZ(" + radius.toFixed(2) + "px) scale(" + (1 / SPHERE_SHARP) + ")";
    }
    let pickT = 0;
    let pickIndex = -1;
    let held = -1;
    let sphereReturning = false;
    let sphereStamp = 0;

    works.forEach(function (work, i) {
        const n = works.length;
        const phi = Math.acos(-1 + (2 * i) / n);
        const theta = Math.sqrt(n * Math.PI) * phi;
        const y = Math.cos(phi);
        const ring = Math.sin(phi);
        const x = ring * Math.sin(theta);
        const z = ring * Math.cos(theta);
        units.push({
            x: x,
            y: y,
            z: z,
            cssX: x,
            cssY: -y,
            cssZ: z,
            lat: Math.asin(Math.max(-1, Math.min(1, y))) * 180 / Math.PI,
            lon: Math.atan2(x, z) * 180 / Math.PI,
            work: work
        });
    });

    let minChord = 2;
    for (let i = 0; i < units.length; i += 1) {
        for (let j = i + 1; j < units.length; j += 1) {
            const a = units[i];
            const b = units[j];
            const chord = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
            if (chord < minChord) minChord = chord;
        }
    }
    const minAngle = 2 * Math.asin(Math.min(1, minChord / 2));

    function cardFraction() {
        const reach = Math.hypot(0.5, 1 / 3);
        const half = minAngle * 0.82 / 2;
        return Math.tan(half) / reach;
    }

    function measureSphere(force) {
        const width = stage.clientWidth;
        const height = stage.clientHeight;
        if (!force && Math.abs(width - laidW) < 20 && Math.abs(height - laidH) < 20) return;
        laidW = width;
        laidH = height;
        const size = cardFraction();
        const bleed = 1 + size / 3;
        const padY = width <= 380 ? 36 : width <= 640 ? 44 : 64;
        const padX = width <= 640 ? 18 : 36;
        const fitH = (height * 0.5 - padY) / bleed;
        const fitW = (width * 0.5 - padX) / bleed;
        const floor = width <= 380 ? 96 : width <= 640 ? 112 : 140;
        radius = Math.max(floor, Math.min(440, fitH, fitW));
        perspective = width <= 380 ? 620 : width <= 640 ? 760 : width <= 900 ? 920 : 1150;
        tilePx = Math.round(radius * 0.26);
        sphere.style.setProperty("--persp", perspective + "px");
        sphere.style.setProperty("--cw", tileLayout() + "px");
        units.forEach(function (unit, i) {
            const card = cards[i];
            if (!card) return;
            card._home = homePose(unit);
            if (!card._parked) card.style.transform = card._home;
        });
    }

    function buildSphere() {
        if (built) return;
        built = true;
        const frag = document.createDocumentFragment();
        units.forEach(function (unit, i) {
            const card = document.createElement("div");
            card.className = "sphere-card";
            card.dataset.idx = String(i);
            ["", "sphere-in"].forEach(function (cls) {
                const figure = document.createElement("figure");
                if (cls) {
                    figure.className = cls;
                    figure.setAttribute("aria-hidden", "true");
                }
                const img = document.createElement("img");
                img.alt = cls ? "" : unit.work.name;
                img.decoding = "async";
                img.addEventListener("load", function () { card.style.setProperty("--seen", "1"); });
                figure.append(img);
                card.append(figure);
            });
            cards.push(card);
            frag.append(card);
        });
        orb.append(frag);
        measureSphere(true);
        let cursor = 0;
        function pump() {
            if (cursor >= cards.length) return;
            const end = Math.min(cards.length, cursor + 4);
            for (; cursor < end; cursor += 1) {
                const src = units[cursor].work.card || units[cursor].work.src;
                cards[cursor].querySelectorAll("img").forEach(function (img) {
                    img.src = src;
                    if (img.complete && img.naturalWidth) cards[cursor].style.setProperty("--seen", "1");
                });
            }
            window.setTimeout(pump, 40);
        }
        pump();
    }

    function cssRot(m) {
        return "matrix3d(" + m[0].toFixed(5) + "," + m[3].toFixed(5) + "," + m[6].toFixed(5) + ",0," + m[1].toFixed(5) + "," + m[4].toFixed(5) + "," + m[7].toFixed(5) + ",0," + m[2].toFixed(5) + "," + m[5].toFixed(5) + "," + m[8].toFixed(5) + ",0,0,0,0,1)";
    }

    function turn(yawDeg, pitchDeg) {
        if (!yawDeg && !pitchDeg) return;
        const yaw = yawDeg * Math.PI / 180;
        const pitch = pitchDeg * Math.PI / 180;
        const cy = Math.cos(yaw);
        const sy = Math.sin(yaw);
        const cx = Math.cos(pitch);
        const sx = Math.sin(pitch);
        const m00 = cy;
        const m01 = sy * sx;
        const m02 = sy * cx;
        const m11 = cx;
        const m12 = -sx;
        const m20 = -sy;
        const m21 = cy * sx;
        const m22 = cy * cx;
        const a = R;
        const x0 = m00 * a[0] + m01 * a[3] + m02 * a[6];
        const x1 = m00 * a[1] + m01 * a[4] + m02 * a[7];
        const x2 = m00 * a[2] + m01 * a[5] + m02 * a[8];
        const y0 = m11 * a[3] + m12 * a[6];
        const y1 = m11 * a[4] + m12 * a[7];
        const y2 = m11 * a[5] + m12 * a[8];
        let len = Math.hypot(x0, x1, x2) || 1;
        const nx0 = x0 / len;
        const nx1 = x1 / len;
        const nx2 = x2 / len;
        let ny0 = y0 - (y0 * nx0 + y1 * nx1 + y2 * nx2) * nx0;
        let ny1 = y1 - (y0 * nx0 + y1 * nx1 + y2 * nx2) * nx1;
        let ny2 = y2 - (y0 * nx0 + y1 * nx1 + y2 * nx2) * nx2;
        len = Math.hypot(ny0, ny1, ny2) || 1;
        ny0 /= len;
        ny1 /= len;
        ny2 /= len;
        R = [nx0, nx1, nx2, ny0, ny1, ny2, nx1 * ny2 - nx2 * ny1, nx2 * ny0 - nx0 * ny2, nx0 * ny1 - nx1 * ny0];
    }

    function introEase(t) {
        t = Math.max(0, Math.min(1, t));
        return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    }

    function resetPose(yawDeg, pitchDeg) {
        R = [1, 0, 0, 0, 1, 0, 0, 0, 1];
        turn(yawDeg, pitchDeg);
    }

    function beginSphereIntro() {
        introAt = performance.now();
        introYaw = 0;
        autoSpin = true;
        velX = 0;
        velY = 0;
        dolly = 0;
        camZ = 0;
        if (reduced) {
            introOn = false;
            sphereScale = 1;
            eyeRatio = 0.6;
            resetPose(0, 0);
            return;
        }
        introOn = true;
        sphereScale = 0.7;
        eyeRatio = 3;
        resetPose(0, -90);
    }

    function hallFrame() {
        const narrow = stage.clientWidth <= 980;
        const card = narrow ? 240 : 440;
        const persp = narrow ? 620 : 780;
        const scale = persp / (persp - 100);
        const w = card * scale;
        const h = w * 816 / 1100;
        const hostW = stage.clientWidth;
        const hostH = stage.clientHeight;
        return {
            w: w,
            h: h,
            left: (hostW - w) / 2,
            top: hostH * 0.46 - h / 2
        };
    }

    function previewFrame(host) {
        const frame = hallFrame();
        if (!host || host === stage) return frame;
        const stageBox = stage.getBoundingClientRect();
        const hostBox = host.getBoundingClientRect();
        return {
            w: frame.w,
            h: frame.h,
            left: frame.left - (hostBox.left - stageBox.left),
            top: frame.top - (hostBox.top - stageBox.top)
        };
    }

    function fitPreview(card) {
        const frame = previewFrame(card.offsetParent || stage);
        card.style.left = frame.left + "px";
        card.style.top = frame.top + "px";
        card.style.width = frame.w + "px";
        card.style.height = frame.h + "px";
        return frame;
    }

    function projectCard(card) {
        const hostW = sphereStage.clientWidth;
        const hostH = sphereStage.clientHeight;
        let matrix;
        try { matrix = new DOMMatrix(world.style.transform); } catch (err) { matrix = new DOMMatrix(); }
        const home = new DOMMatrix(card._home || "");
        const hw = tileLayout() * 0.5;
        const hh = hw * 816 / 1100;
        function screen(x, y) {
            const p = matrix.transformPoint(home.transformPoint(new DOMPoint(x, y, 0)));
            const dist = perspective - p.z;
            if (dist < 40) return null;
            return {
                x: hostW / 2 + p.x * perspective / dist,
                y: hostH / 2 + p.y * perspective / dist
            };
        }
        const tl = screen(-hw, -hh);
        const tr = screen(hw, -hh);
        const bl = screen(-hw, hh);
        const br = screen(hw, hh);
        if (!tl || !tr || !bl || !br) return null;
        const width = (Math.hypot(tr.x - tl.x, tr.y - tl.y) + Math.hypot(br.x - bl.x, br.y - bl.y)) / 2;
        const height = (Math.hypot(bl.x - tl.x, bl.y - tl.y) + Math.hypot(br.x - tr.x, br.y - tr.y)) / 2;
        if (width < 8 || height < 8) return null;
        const origin = matrix.transformPoint(home.transformPoint(new DOMPoint(0, 0, 0)));
        const normal = matrix.transformPoint(home.transformPoint(new DOMPoint(0, 0, 1)));
        const outerFacing = normal.z - origin.z >= 0;
        const angle = outerFacing
            ? Math.atan2(tr.y - tl.y, tr.x - tl.x)
            : Math.atan2(tl.y - tr.y, tl.x - tr.x);
        return {
            cx: (tl.x + tr.x + bl.x + br.x) / 4,
            cy: (tl.y + tr.y + bl.y + br.y) / 4,
            w: width,
            h: height,
            angle: angle
        };
    }

    function cardUnderPoint(clientX, clientY) {
        const host = sphereStage.getBoundingClientRect();
        const x = clientX - host.left;
        const y = clientY - host.top;
        let matrix;
        try { matrix = new DOMMatrix(world.style.transform); } catch (err) { matrix = new DOMMatrix(); }
        const hw = tileLayout() * 0.5;
        const hh = hw * 816 / 1100;
        let best = null;
        let bestDist = Infinity;
        cards.forEach(function (card) {
            if (!card._home || card.style.visibility === "hidden" || card._hit === "none") return;
            const home = new DOMMatrix(card._home);
            function screen(px, py) {
                const p = matrix.transformPoint(home.transformPoint(new DOMPoint(px, py, 0)));
                const dist = perspective - p.z;
                if (dist < 40) return null;
                return {
                    x: host.width / 2 + p.x * perspective / dist,
                    y: host.height / 2 + p.y * perspective / dist,
                    dist: dist
                };
            }
            const quad = [screen(-hw, -hh), screen(hw, -hh), screen(hw, hh), screen(-hw, hh)];
            if (quad.some(function (point) { return !point; })) return;
            function crosses(px, py) {
                return quad.map(function (a, i) {
                    const b = quad[(i + 1) % 4];
                    return (b.x - a.x) * (py - a.y) - (b.y - a.y) * (px - a.x);
                });
            }
            const midX = (quad[0].x + quad[1].x + quad[2].x + quad[3].x) / 4;
            const midY = (quad[0].y + quad[1].y + quad[2].y + quad[3].y) / 4;
            const expected = crosses(midX, midY).find(function (value) { return Math.abs(value) > 0.5; }) || 1;
            if (crosses(x, y).some(function (value) { return value * expected < -0.5; })) return;
            const dist = (quad[0].dist + quad[1].dist + quad[2].dist + quad[3].dist) / 4;
            if (dist < bestDist) {
                bestDist = dist;
                best = card;
            }
        });
        return best;
    }

    function placeFacing(card) {
        if (card._flew) return;
        const from = projectCard(card);
        const frame = previewFrame(sphereStage);
        if (!from) {
            held = -1;
            focused = -1;
            pickT = 0;
            pickIndex = -1;
            return;
        }
        card._flew = 1;
        const dx = from.cx - (frame.left + frame.w / 2);
        const dy = from.cy - (frame.top + frame.h / 2);
        const scale = Math.max(0.12, Math.min(from.w / frame.w, from.h / frame.h));
        if (card.parentElement !== sphereStage) sphereStage.appendChild(card);
        sphere.classList.add("is-open");
        card.classList.add("is-facing");
        card.style.transition = "none";
        card.style.margin = "0";
        card.style.zIndex = "8";
        fitPreview(card);
        card.style.transformOrigin = "center center";
        card.style.transform = "translate(" + dx.toFixed(2) + "px, " + dy.toFixed(2) + "px) rotate(" + from.angle.toFixed(4) + "rad) scale(" + scale.toFixed(4) + ")";
        card.getBoundingClientRect();
        card.style.transition = "";
        card.style.transform = "translate(0px, 0px) rotate(0rad) scale(1)";
        coverNeighbors(card);
        armNav();
    }

    function coverNeighbors(card) {
        const from = projectCard(card);
        cards.forEach(function (other) {
            other._cover = 0;
            if (!from || other === card || !other._home) return;
            const spot = projectCard(other);
            if (!spot) return;
            const across = Math.abs(spot.cx - from.cx) < (from.w + spot.w) * 0.38;
            const down = Math.abs(spot.cy - from.cy) < (from.h + spot.h) * 0.38;
            if (across && down) other._cover = 1;
        });
    }

    function restoreCard(card) {
        if (card.parentElement !== orb) orb.appendChild(card);
        card._flat = "";
        card._flew = 0;
        card.classList.remove("is-facing", "is-returning");
        card._posed = 0;
        card._sharp = false;
        card.style.transition = "none";
        card.style.transform = card._home || "";
        const work = units[Number(card.dataset.idx)] && units[Number(card.dataset.idx)].work;
        if (work) {
            card._wantFull = false;
            card._spanX = 0;
            const src = work.card || work.src;
            card.querySelectorAll("img").forEach(function (img) {
                img.dataset.swap = String((Number(img.dataset.swap) || 0) + 1);
                img.alt = work.name;
                if (img.getAttribute("src") !== src) img.src = src;
            });
        }
        card.style.width = "";
        card.style.height = "";
        card.style.margin = "";
        card.style.left = "";
        card.style.top = "";
        card.style.zIndex = "";
        card.getBoundingClientRect();
        card.style.transition = "";
        if (!sphere.querySelector(".sphere-card.is-facing")) sphere.classList.remove("is-open");
    }

    function closeSpherePreview() {
        if (sphereReturning || held < 0) return;
        const card = cards[held];
        window.clearTimeout(navTimer);
        nav.classList.add("is-out");
        nav.hidden = true;
        if (!card) {
            held = -1;
            focused = -1;
            return;
        }
        const frame = previewFrame(sphereStage);
        const dest = projectCard(card);
        if (!dest || reduced) {
            sphereReturning = false;
            held = -1;
            focused = -1;
            pickT = 0;
            pickIndex = -1;
            restoreCard(card);
            cards.forEach(function (other) { other._cover = 0; });
            return;
        }
        sphereReturning = true;
        const dx = dest.cx - (frame.left + frame.w / 2);
        const dy = dest.cy - (frame.top + frame.h / 2);
        const scale = Math.max(0.12, Math.min(dest.w / frame.w, dest.h / frame.h));
        card.classList.add("is-returning");
        card.style.transform = "translate(" + dx.toFixed(2) + "px, " + dy.toFixed(2) + "px) rotate(" + dest.angle.toFixed(4) + "rad) scale(" + scale.toFixed(4) + ")";
        window.setTimeout(function () {
            sphereReturning = false;
            held = -1;
            focused = -1;
            pickT = 0;
            pickIndex = -1;
            restoreCard(card);
            cards.forEach(function (other) { other._cover = 0; });
        }, 680);
    }

    function stepSphere(dir) {
        if (sphereReturning || held < 0) return;
        focused = (focused + dir + units.length) % units.length;
        const card = cards[held];
        const work = units[focused] && units[focused].work;
        if (!card || !work) return;
        stage.setAttribute("aria-label", work.name);
        card.querySelectorAll("img").forEach(function (img) {
            img.alt = work.name;
            swapWhenReady(img, work.src);
        });
    }

    function paintSphere(now) {
        const elapsed = introAt ? (now - introAt) / 1000 : INTRO_END + INTRO_ENTER;
        if (introOn) {
            const orbit = introEase((elapsed - INTRO_DELAY) / INTRO_ORBIT);
            const enter = introEase((elapsed - INTRO_END) / INTRO_ENTER);
            const sphereElapsed = Math.max(0, elapsed - INTRO_DELAY);
            const spin = (0.05 + (0.001 - 0.05) * introEase(Math.min(sphereElapsed / 3, 1))) * 180 / Math.PI;
            introYaw += spin;
            resetPose(introYaw, -90 * (1 - orbit));
            sphereScale = 0.7 + 0.3 * enter;
            eyeRatio = 3 + (0.6 - 3) * enter;
            if (elapsed >= INTRO_END + INTRO_ENTER) introOn = false;
        } else if (!dragging && autoSpin && !reduced && held < 0 && !sphereReturning) {
            turn(0.001 * 180 / Math.PI, 0);
        }
        if (!dragging && !sphereReturning && (velX || velY)) {
            if (held >= 0) {
                turn(velX, 0);
                velX *= reduced ? 0 : 0.92;
                velY = 0;
                if (Math.abs(velX) < 0.008) velX = 0;
            } else {
                turn(velX, velY);
                velX *= reduced ? 0 : 0.9;
                velY *= reduced ? 0 : 0.9;
                if (Math.abs(velX) < 0.012) velX = 0;
                if (Math.abs(velY) < 0.012) velY = 0;
            }
        }
        const eye = radius * eyeRatio;
        const pull = perspective - eye;
        world.style.transform = "translateZ(" + pull.toFixed(2) + "px) scale(" + sphereScale.toFixed(4) + ") " + cssRot(R);
        if (sphere._tile !== tilePx) {
            sphere._tile = tilePx;
            sphere.style.setProperty("--cw", tileLayout() + "px");
        }
        const dt = sphereStamp ? Math.min(0.05, (now - sphereStamp) / 1000) : 0.016;
        sphereStamp = now;
        if (!sphereReturning && held >= 0) pickIndex = held;
        if (!sphereReturning) {
            pickT += ((held >= 0 ? 1 : 0) - pickT) * (reduced ? 1 : (1 - Math.exp(-14 * dt)));
            if (Math.abs((held >= 0 ? 1 : 0) - pickT) < 0.012) pickT = held >= 0 ? 1 : 0;
            if (pickT === 0) pickIndex = -1;
        }
        let worldMatrix = null;
        try { worldMatrix = new DOMMatrix(world.style.transform); } catch (err) { worldMatrix = new DOMMatrix(); }
        stage.classList.remove("is-deep");
        const near = Math.max(110, radius * 0.34);
        let faceRect = null;
        if (held >= 0 && cards[held] && cards[held].classList.contains("is-facing")) {
            faceRect = cards[held].getBoundingClientRect();
        }
        units.forEach(function (unit, i) {
            const light = 1;
            const shown = introAt ? introEase((elapsed - (INTRO_DELAY + (INTRO_STAGGER / works.length) * i)) / INTRO_FADE) : 1;
            const opening = i === pickIndex && pickT > 0 && !sphereReturning;
            let fade = shown;
            if (pickIndex >= 0 && pickT > 0.02 && !sphereReturning) fade = i === pickIndex ? shown : shown * (1 - 0.66 * pickT);
            const card = cards[i];
            let behind = false;
            let spanX = 0;
            if (!opening && card._home) {
                const home = new DOMMatrix(card._home);
                const hw = tileLayout() * 0.5;
                const hh = hw * 816 / 1100;
                const corners = [new DOMPoint(hw, hh, 0), new DOMPoint(-hw, hh, 0), new DOMPoint(hw, -hh, 0), new DOMPoint(-hw, -hh, 0)];
                let minDist = Infinity;
                const pts = [];
                corners.forEach(function (corner) {
                    const p = worldMatrix.transformPoint(home.transformPoint(corner));
                    const dist = perspective - p.z;
                    if (dist < minDist) minDist = dist;
                    if (dist > 24) pts.push([p.x * perspective / dist, p.y * perspective / dist]);
                });
                const center = worldMatrix.transformPoint(home.transformPoint(new DOMPoint(0, 0, 0)));
                const centerDist = perspective - center.z;
                let spanY = 0;
                if (pts.length === 4) {
                    let minX = Infinity;
                    let maxX = -Infinity;
                    let minY = Infinity;
                    let maxY = -Infinity;
                    pts.forEach(function (p) {
                        if (p[0] < minX) minX = p[0];
                        if (p[0] > maxX) maxX = p[0];
                        if (p[1] < minY) minY = p[1];
                        if (p[1] > maxY) maxY = p[1];
                    });
                    spanX = maxX - minX;
                    spanY = maxY - minY;
                }
                card._spanX = spanX;
                behind = centerDist < near || minDist < 36 || pts.length < 4 || spanX > stage.clientWidth * 1.05 || spanY > stage.clientHeight * 1.15;
            }
            if (card._cover && held >= 0 && i !== held) fade = 0;
            if (faceRect && i !== held && card.style.visibility !== "hidden") {
                const rect = card.getBoundingClientRect();
                const pad = 10;
                const overlaps = rect.width > 8 && rect.width < stage.clientWidth && rect.right > faceRect.left - pad && rect.left < faceRect.right + pad && rect.bottom > faceRect.top - pad && rect.top < faceRect.bottom + pad;
                if (overlaps) fade = 0;
            }
            const round = stage.clientWidth <= 980 ? 10 : 14;
            const corner = opening || spanX < 16 ? round : Math.min(round, round * tilePx / spanX);
            if (card._br !== corner) {
                card._br = corner;
                card.style.setProperty("--br", corner.toFixed(2) + "px");
            }
            if (sphereReturning && i === held) {
                card.style.visibility = "visible";
            } else if (opening) {
                card._posed = 1;
                card._parked = 0;
                card.style.visibility = "visible";
                placeFacing(card);
            } else if (card._parked !== (behind ? 1 : 0) || card._posed) {
                if (card._posed) restoreCard(card);
                card._posed = 0;
                card._parked = behind ? 1 : 0;
                card.style.visibility = behind ? "hidden" : "visible";
                card.style.transform = behind ? "scale(0)" : (card._home || "");
            }
            const seen = card.style.getPropertyValue("--seen") === "1";
            const nextFade = (seen ? fade : 0);
            const wantFull = !behind && nextFade > 0.08;
            if (!sphereReturning && card._wantFull !== wantFull) {
                card._wantFull = wantFull;
                const src = wantFull ? units[i].work.src : (units[i].work.card || units[i].work.src);
                card.querySelectorAll("img").forEach(function (img) {
                    swapWhenReady(img, src);
                });
            }
            if (card._fade !== nextFade) {
                card._fade = nextFade;
                card.style.setProperty("--fade", nextFade.toFixed(3));
            }
            const nextLit = focused >= 0 ? 0 : light;
            if (card._lit !== nextLit) {
                card._lit = nextLit;
                card.style.setProperty("--lit", nextLit.toFixed(3));
            }
            const nextDim = 0;
            if (card._dim !== nextDim) {
                card._dim = nextDim;
                card.style.setProperty("--d", nextDim.toFixed(3));
            }
            const hit = behind || nextFade < 0.08 ? "none" : "auto";
            if (card._hit !== hit) {
                card._hit = hit;
                card.querySelectorAll("figure").forEach(function (figure) {
                    figure.style.pointerEvents = hit;
                });
            }
        });
    }

    function sphereLoop(now) {
        if (stage.hidden || view !== "sphere") {
            raf = 0;
            return;
        }
        paintSphere(now);
        raf = window.requestAnimationFrame(sphereLoop);
    }

    function bootSphere() {
        buildSphere();
        measureSphere(true);
        beginSphereIntro();
        sphere.hidden = false;
        sphere.classList.add("is-in");
        paintSphere(performance.now());
        if (!raf) raf = window.requestAnimationFrame(sphereLoop);
    }

    var reel = 0;
    var reelV = 0;
    var reelAim = null;
    var reelFrame = 0;
    var reelStamp = 0;
    var reelDrag = null;
    var reelSkipClick = false;

    function reelEase(t) {
        t = Math.max(0, Math.min(1, t));
        return t * t * (3 - 2 * t);
    }

    function reelMetrics() {
        var host = rows.clientHeight || window.innerHeight;
        var gap = 36;
        var neighbor = 0.68;
        var cardH = Math.round((host / 2 - gap) / ((1 + neighbor) / 2));
        var cardW = Math.round(cardH * 4 / 3);
        var maxW = Math.min(window.innerWidth * 0.9, 1040);
        if (cardW > maxW) {
            cardW = Math.round(maxW);
            cardH = Math.round(cardW * 0.75);
        }
        return {
            cardW: cardW,
            cardH: cardH,
            step: cardH * (1 + neighbor) / 2 + gap,
            neighbor: neighbor
        };
    }

    function paintReel() {
        var figs = rows.children;
        var n = figs.length;
        if (!n) return;
        var box = reelMetrics();
        for (var i = 0; i < n; i++) {
            var d = i - reel;
            d -= n * Math.round(d / n);
            var ad = Math.abs(d);
            var fig = figs[i];
            var scale = 1 - reelEase(Math.min(1, ad / 1.35)) * (1 - box.neighbor);
            var fade = ad < 0.72 ? 1 : 1 - reelEase(Math.min(1, (ad - 0.72) / 0.95));
            if (fade < 0.025) {
                fig.style.visibility = "hidden";
                fig.classList.remove("is-focus");
                continue;
            }
            fig.style.visibility = "";
            fig.style.width = box.cardW + "px";
            fig.style.height = box.cardH + "px";
            fig.style.zIndex = String(20 - Math.round(ad * 8));
            fig.style.opacity = fade.toFixed(3);
            fig.style.filter = "";
            fig.style.transform = "translate(-50%, -50%) translateY(" + (d * box.step).toFixed(1) + "px) scale(" + scale.toFixed(3) + ")";
            fig.classList.toggle("is-focus", ad < 0.45);
            if (ad < 1.15) {
                var shot = fig.querySelector("img");
                if (shot && shot.dataset.full !== "1") {
                    shot.dataset.full = "1";
                    shot.dataset.src = units[i].work.src;
                    swapWhenReady(shot, units[i].work.src);
                }
            }
        }
    }

    function reelTick(now) {
        reelFrame = 0;
        if (view !== "grid" || stage.hidden) {
            reelStamp = 0;
            return;
        }
        var dt = reelStamp ? Math.min(34, now - reelStamp) : 16;
        reelStamp = now;
        var live = false;
        if (reelAim !== null) {
            var gap = reelAim - reel;
            if (Math.abs(gap) < 0.0015) {
                reel = reelAim;
                reelAim = null;
                reelV = 0;
            } else {
                reel += gap * (reduced ? 1 : (1 - Math.exp(-dt / 260)));
                live = true;
            }
        } else if (Math.abs(reelV) > 0.00045) {
            reel += reelV * (dt / 16);
            reelV *= reduced ? 0 : Math.exp(-dt / 480);
            live = true;
        } else if (Math.abs(reel - Math.round(reel)) > 0.0015) {
            reelAim = Math.round(reel);
            reelV = 0;
            live = true;
        } else {
            reel = Math.round(reel);
            reelV = 0;
        }
        paintReel();
        if (live) reelFrame = window.requestAnimationFrame(reelTick);
    }

    function kickReel() {
        if (!reelFrame) reelFrame = window.requestAnimationFrame(reelTick);
    }

    function nudgeReel(dir) {
        reelAim = Math.round(reel) + dir;
        reelV = 0;
        kickReel();
    }

    function setGrid(on) {
        stage.classList.toggle("is-grid", on);
        if (on && !gridBuilt) {
            gridBuilt = true;
            const frag = document.createDocumentFragment();
            units.forEach(function (unit, i) {
                const figure = document.createElement("figure");
                figure.dataset.idx = String(i);
                figure.tabIndex = 0;
                const img = document.createElement("img");
                img.alt = unit.work.name;
                img.decoding = "async";
                img.draggable = false;
                img.src = unit.work.card || unit.work.src;
                img.dataset.src = unit.work.src;
                img.dataset.full = "0";
                figure.append(img);
                frag.append(figure);
            });
            rows.append(frag);
        }
        if (on) window.requestAnimationFrame(paintReel);
    }

    rows.addEventListener("pointerdown", function (event) {
        if (view !== "grid" || event.button !== 0 || focused >= 0) return;
        reelDrag = { id: event.pointerId, y: event.clientY, last: event.clientY, moved: false, v: 0 };
        reelAim = null;
        reelV = 0;
        rows.setPointerCapture(event.pointerId);
    });

    rows.addEventListener("pointermove", function (event) {
        if (!reelDrag || event.pointerId !== reelDrag.id) return;
        var dy = event.clientY - reelDrag.last;
        if (Math.abs(event.clientY - reelDrag.y) > 5) reelDrag.moved = true;
        reelDrag.last = event.clientY;
        reelDrag.v = dy;
        reel -= dy / reelMetrics().step;
        paintReel();
    });

    function endReelDrag(event) {
        if (!reelDrag || (event && event.pointerId !== reelDrag.id)) return;
        var moved = reelDrag.moved;
        var flick = reelDrag.v;
        reelDrag = null;
        if (!moved) return;
        reelSkipClick = true;
        window.setTimeout(function () { reelSkipClick = false; }, 80);
        reelV = -flick / reelMetrics().step * 0.85;
        kickReel();
    }

    rows.addEventListener("pointerup", endReelDrag);
    rows.addEventListener("pointercancel", endReelDrag);

    function previewBox() {
        const card = metric("--card", 440);
        const perspective = parseFloat(getComputedStyle(stage).perspective) || 780;
        const scale = perspective / (perspective - 240);
        const width = card * scale;
        const height = width * 0.75;
        const host = stage.getBoundingClientRect();
        return {
            left: (host.width - width) / 2,
            top: host.height * 0.46 - height / 2,
            width: width,
            height: height
        };
    }

    function placePlate() {
        const host = stage.getBoundingClientRect();
        if (view === "sphere") {
            const side = Math.round(Math.min(host.width * 0.86, host.height * 0.8, 880));
            plate.style.left = ((host.width - side) / 2) + "px";
            plate.style.top = (host.height * 0.48 - side / 2) + "px";
            plate.style.width = side + "px";
            plate.style.height = side + "px";
            return;
        }
        const box = previewBox();
        plate.style.left = box.left + "px";
        plate.style.top = box.top + "px";
        plate.style.width = box.width + "px";
        plate.style.height = box.height + "px";
    }

    function flyFrom(from) {
        const fromBox = from && from.isConnected ? from.getBoundingClientRect() : null;
        const plateBox = plate.getBoundingClientRect();
        const sane = fromBox && fromBox.width >= 12 && fromBox.height >= 12
            && fromBox.width < window.innerWidth * 0.92
            && fromBox.height < window.innerHeight * 0.92
            && fromBox.right > 0 && fromBox.bottom > 0
            && fromBox.left < window.innerWidth && fromBox.top < window.innerHeight;
        if (!sane) {
            plate.style.transform = "scale(0.94)";
            plate.style.opacity = "0";
            return;
        }
        const dx = (fromBox.left + fromBox.width / 2) - (plateBox.left + plateBox.width / 2);
        const dy = (fromBox.top + fromBox.height / 2) - (plateBox.top + plateBox.height / 2);
        const scale = Math.max(0.08, Math.min(1.35, fromBox.width / Math.max(1, plateBox.width)));
        plate.style.transform = "translate(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px) scale(" + scale.toFixed(4) + ")";
        plate.style.opacity = "0";
    }

    function pinLitNav() {
        if (focused < 0) return false;
        const box = plate.getBoundingClientRect();
        const host = stage.getBoundingClientRect();
        if (box.width < 2) return false;
        nav.style.left = (box.left - host.left + box.width / 2) + "px";
        nav.style.top = Math.min(box.bottom - host.top + 16, host.height - 62) + "px";
        nav.style.transform = "translateX(-50%)";
        return true;
    }

    function showLitNav() {
        if (focused < 0 || !pinLitNav()) return;
        nav.hidden = false;
        window.requestAnimationFrame(function () {
            if (focused < 0) return;
            nav.classList.remove("is-out");
        });
    }

    function armLitNav() {
        window.clearTimeout(navTimer);
        nav.classList.add("is-out");
        if (reduced) {
            showLitNav();
            return;
        }
        navTimer = window.setTimeout(showLitNav, 620);
    }

    function hideLitNav() {
        window.clearTimeout(navTimer);
        nav.classList.add("is-out");
        nav.hidden = true;
    }

    function stepLit(dir) {
        if (focused < 0) return;
        const index = (focused + dir + units.length) % units.length;
        const work = units[index].work;
        focused = index;
        const gridFig = rows.querySelector("figure[data-idx='" + index + "']");
        const nextFrom = stage.classList.contains("is-grid") ? gridFig : cards[index];
        if (nextFrom) sourceEl = nextFrom;
        litImg.alt = work.name;
        litImg.dataset.src = work.src;
        stage.setAttribute("aria-label", work.name);
        swapWhenReady(litImg, work.src);
    }

    function openLit(index, from) {
        const work = units[index] && units[index].work;
        if (!work) return;
        focused = index;
        sourceEl = from;
        litImg.alt = work.name;
        litImg.dataset.src = work.src;
        stage.setAttribute("aria-label", work.name);
        const preview = from && from.querySelector ? from.querySelector("img") : null;
        if (preview && preview.getAttribute("src")) litImg.src = preview.getAttribute("src");
        swapWhenReady(litImg, work.src);
        lit.hidden = false;
        stage.classList.add("is-lit");
        placePlate();
        plate.style.transition = "none";
        flyFrom(from);
        plate.getBoundingClientRect();
        plate.style.transition = "";
        plate.style.transform = "";
        plate.style.opacity = "";
        armLitNav();
    }

    plate.addEventListener("transitionend", function (event) {
        if (event.propertyName !== "transform" || focused < 0) return;
        window.clearTimeout(navTimer);
        showLitNav();
    });

    function closeLit() {
        const from = sourceEl;
        focused = -1;
        stage.classList.remove("is-lit");
        stage.setAttribute("aria-label", "Selected work");
        hideLitNav();
        flyFrom(from);
        window.setTimeout(function () {
            lit.hidden = true;
            plate.style.transition = "none";
            plate.style.transform = "";
            plate.style.opacity = "";
            plate.getBoundingClientRect();
            plate.style.transition = "";
            sourceEl = null;
        }, reduced ? 0 : 640);
    }

    function setView(next) {
        if (next === view) return;
        if (front) {
            clearSettle();
            settling = false;
            queued = null;
            releaseFlat(front);
            front = null;
            stage.classList.remove("is-viewing", "is-settling");
        }
        if (view === "sphere" || view === "grid") {
            if (focused >= 0) {
                if (view === "grid" || stage.classList.contains("is-lit")) closeLit();
                else {
                    sphereReturning = false;
                    held = -1;
                    focused = -1;
                    pickT = 0;
                    pickIndex = -1;
                    window.clearTimeout(navTimer);
                    nav.classList.add("is-out");
                    nav.hidden = true;
                    sphere.querySelectorAll(".sphere-card.is-facing").forEach(restoreCard);
                }
            }
        }
        view = next;
        const sphereOn = next === "sphere" || next === "grid";
        stage.classList.toggle("is-sphere", sphereOn);
        setGrid(next === "grid");
        switcher.querySelectorAll("button").forEach(function (button) {
            button.setAttribute("aria-pressed", button.getAttribute("data-view") === next ? "true" : "false");
        });
        placeThumb(false);
        if (sphereOn) bootSphere();
        else sphere.hidden = true;
    }

    function placeThumb(instant) {
        const on = switcher.querySelector("button[data-view][aria-pressed='true']");
        const thumb = switcher.querySelector(".view-thumb");
        if (!on || !thumb || !on.offsetWidth) return;
        if (instant || reduced) thumb.style.transition = "none";
        thumb.style.width = on.offsetWidth + "px";
        thumb.style.transform = "translateX(" + on.offsetLeft + "px)";
        if (instant || reduced) {
            thumb.getBoundingClientRect();
            thumb.style.transition = "";
        }
    }

    switcher.addEventListener("pointerdown", function (event) { event.stopPropagation(); });
    switcher.addEventListener("click", function (event) {
        const button = event.target.closest("button[data-view]");
        if (!button) return;
        setView(button.getAttribute("data-view"));
    });

    function openWorkView(next) {
        if (view !== next) setView(next);
        if (stage.hidden) open(0);
    }

    function openSphere() {
        openWorkView("sphere");
    }

    function openGrid() {
        openWorkView("grid");
    }

    function openHall() {
        openWorkView("hall");
    }

    document.addEventListener("click", function (event) {
        const link = event.target.closest("a[href='#sphere'], a[href='#grid'], a[href='#hall']");
        if (!link) return;
        const hash = link.getAttribute("href");
        event.preventDefault();
        if (hash === "#grid") openGrid();
        else if (hash === "#hall") openHall();
        else openSphere();
        if (history.replaceState) history.replaceState(null, "", hash);
    });

    if (location.hash === "#sphere") openSphere();
    if (location.hash === "#grid") openGrid();
    if (location.hash === "#hall") openHall();

    rows.addEventListener("click", function (event) {
        if (reelSkipClick) {
            reelSkipClick = false;
            return;
        }
        const under = document.elementFromPoint(event.clientX, event.clientY);
        const figure = (under && under.closest("figure")) || (event.target.closest && event.target.closest("figure"));
        if (!figure || !figure.classList.contains("is-focus")) return;
        openLit(Number(figure.dataset.idx), figure);
    });
    rows.addEventListener("keydown", function (event) {
        if (event.key !== "Enter" && event.key !== " ") return;
        const figure = event.target.closest("figure");
        if (!figure) return;
        event.preventDefault();
        openLit(Number(figure.dataset.idx), figure);
    });

    sphereStage.addEventListener("pointerdown", function (event) {
        if (introOn || event.button !== 0 || stage.classList.contains("is-grid") || sphereReturning) return;
        if (held >= 0 && event.target.closest && event.target.closest(".sphere-card.is-facing")) {
            autoSpin = false;
        }
        event.stopPropagation();
        ptr = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            lastX: event.clientX,
            lastY: event.clientY,
            card: null,
            coarse: event.pointerType === "touch",
            vx: 0,
            vy: 0
        };
        velX = 0;
        velY = 0;
        dragging = true;
        stage.classList.add("is-drag");
        try { sphereStage.setPointerCapture(event.pointerId); } catch (err) { /* synthetic clicks */ }
    });

    sphereStage.addEventListener("pointermove", function (event) {
        if (!ptr || ptr.id !== event.pointerId) return;
        const stepX = event.clientX - ptr.lastX;
        const stepY = event.clientY - ptr.lastY;
        ptr.vx = stepX;
        ptr.vy = stepY;
        ptr.lastX = event.clientX;
        ptr.lastY = event.clientY;
        const sens = 180 / (Math.PI * Math.max(80, radius));
        if (held >= 0) {
            turn(stepX * sens * 0.38, 0);
        } else {
            turn(stepX * sens, -stepY * sens);
        }
    });

    function endSpherePointer(event) {
        if (!ptr || ptr.id !== event.pointerId) return;
        const moved = Math.hypot(event.clientX - ptr.x, event.clientY - ptr.y);
        const slop = ptr.coarse ? 14 : 6;
        const under = document.elementFromPoint(event.clientX, event.clientY);
        const card = (under && under.closest(".sphere-card")) || cardUnderPoint(event.clientX, event.clientY);
        const sens = 180 / (Math.PI * Math.max(80, radius));
        if (held >= 0) {
            velX = reduced ? 0 : ptr.vx * sens * 0.38;
            velY = 0;
        } else {
            velX = reduced ? 0 : ptr.vx * sens;
            velY = reduced ? 0 : -ptr.vy * sens;
        }
        dragging = false;
        stage.classList.remove("is-drag");
        ptr = null;
        if (moved < slop && held < 0 && card) {
            held = Number(card.dataset.idx);
            focused = held;
        }
    }

    sphereStage.addEventListener("pointerup", endSpherePointer);
    sphereStage.addEventListener("pointercancel", endSpherePointer);

    sphere.addEventListener("wheel", function (event) {
        if (view !== "sphere" || stage.hidden) return;
        event.preventDefault();
    }, { passive: false });

    window.addEventListener("resize", function () {
        placeThumb(true);
        if (view === "sphere") measureSphere(false);
        if (focused >= 0 && stage.classList.contains("is-lit")) {
            placePlate();
            pinLitNav();
        }
    });
    window.addEventListener("orientationchange", function () {
        window.setTimeout(function () { if (view === "sphere") measureSphere(true); }, 220);
    });
    if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", function () {
            if (view === "sphere") measureSphere(true);
        });
    }
})();
