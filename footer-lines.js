(function () {
    var root = document.querySelector(".footer-lines");
    if (!root) return;

    var lines = Array.prototype.slice.call(root.querySelectorAll("span"));
    if (!lines.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    root.classList.add("is-armed");

    var frame = 0;

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    function smooth(value) {
        return value * value * (3 - 2 * value);
    }

    function paint() {
        frame = 0;
        var rect = root.getBoundingClientRect();
        var view = window.innerHeight || 1;
        var max = document.documentElement.scrollHeight - view;
        var rest = rect.top + window.scrollY - max;
        var start = view + 36;
        var end = Math.min(view - 28, rest);
        var progress = clamp((start - rect.top) / Math.max(1, start - end), 0, 1);
        if (window.scrollY >= max - 2) progress = 1;

        for (var i = 0; i < lines.length; i += 1) {
            var local = clamp((progress - i * 0.16) / 0.4, 0, 1);
            lines[i].style.setProperty("--show", smooth(local).toFixed(3));
        }
    }

    function kick() {
        if (frame) return;
        frame = window.requestAnimationFrame(paint);
    }

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    paint();
})();
