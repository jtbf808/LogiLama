(function () {
    // ---- Settings ----
    var W = 1600;          // design width
    var H = 420;           // height of the wrap section
    var TOP_Y = 20;        // y of the curve at the left/right edges
    var DEPTH = 365;       // how far the curve dips in the middle (sagitta)
    var BASELINE_INSET = 10; // px the text sits inside the curve
    var SPEED = 60;        // px per second (text travels along the arc)
    var TEXT = "Real time logistics · All in one hub · In system chat · Real time data · Multiple types of dashboards · PDF exports · In system calendar · ";

    // ---- Geometry: circle through (0,TOP_Y), (W/2,TOP_Y+DEPTH), (W,TOP_Y) ----
    var c = W / 2;
    var R = (c * c + DEPTH * DEPTH) / (2 * DEPTH);
    var cx = W / 2, cy = TOP_Y + DEPTH - R;

    // lavender fill: the area below the arc
    document.getElementById("fill").setAttribute("d",
        "M0," + TOP_Y + " A" + R + "," + R + " 0 0 0 " + W + "," + TOP_Y + " L" + W + "," + H + " L0," + H + " Z");

    // full text circle, starting at 9 o'clock and travelling counter-clockwise through the bottom
    var r = R - BASELINE_INSET;
    document.getElementById("circle").setAttribute("d",
        "M" + (cx - r) + "," + cy +
        " A" + r + "," + r + " 0 1 0 " + (cx + r) + "," + cy +
        " A" + r + "," + r + " 0 1 0 " + (cx - r) + "," + cy);

    var tp = document.getElementById("tp");
    var circumference = 2 * Math.PI * r;

    function build() {
        // measure one repeat, then repeat enough times to cover the whole circle + one loop
        tp.textContent = TEXT;
        var unit = tp.getComputedTextLength();
        var n = Math.ceil((circumference + unit) / unit);
        tp.textContent = new Array(n + 1).join(TEXT);
        return unit;
    }

    function start() {
        var unit = build();
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var t0 = null;
        function frame(t) {
            if (t0 === null) t0 = t;
            var offset = -(((t - t0) / 1000) * SPEED) % unit; // seamless loop every `unit` px
            tp.setAttribute("startOffset", offset);
            requestAnimationFrame(frame);
        }
        if (reduce) tp.setAttribute("startOffset", -unit * 0.1);
        else requestAnimationFrame(frame);
    }

    // wait for Inter so the measured width is correct
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
})();
