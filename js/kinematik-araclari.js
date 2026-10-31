/*
 * Kinematik araçları - Bölüm 3 (Bir Doğru Boyunca Hareket) derslerindeki etkileşimli araçlar.
 * widgets.js'deki Widgets nesnesine eklenir: Widgets[name](root, opts).
 */
(function (global) {
    "use strict";

    const W = global.Widgets;
    const { el, tex, texNum, fmt, makePlot, slider, chips } = W._helpers;
    const C = Plot.COLORS;

    const clean = (v) => (Math.abs(v) < 1e-9 ? 0 : v);
    const N = (v, d) => texNum(clean(v), d === undefined ? 2 : d);
    const paren = (v) => (clean(v) < 0 ? `(${N(v)})` : N(v));
    const opt = (v, d) => (v === undefined ? d : v);
    const readoutEl = (root) => root.appendChild(el(`<div class="readout"></div>`));
    const hint = (root, text) => root.appendChild(el(`<p class="muted" style="font-size:13px;margin:8px 0 0">${text}</p>`));
    const controls = (root) => root.appendChild(el(`<div class="controls"></div>`));

    function smallPlot(root, height) {
        const p = makePlot(root, { height: height || 190 });
        p.canvas.parentElement.style.marginTop = "10px";
        return p;
    }

    // f'nin [a, b] aralığındaki en küçük/büyük değeri → kenar boşluklu görünüm
    function rangeOf(fs, a, b, extra) {
        let lo = Infinity, hi = -Infinity;
        fs.forEach((f) => {
            for (let i = 0; i <= 200; i++) {
                const y = f(a + ((b - a) * i) / 200);
                if (isFinite(y)) { lo = Math.min(lo, y); hi = Math.max(hi, y); }
            }
        });
        (extra || []).forEach((y) => { lo = Math.min(lo, y); hi = Math.max(hi, y); });
        lo = Math.min(lo, 0); hi = Math.max(hi, 0);
        if (hi - lo < 1e-6) { lo -= 1; hi += 1; }
        const pad = (hi - lo) * 0.15;
        return { ymin: lo - pad, ymax: hi + pad };
    }
    const tView = (T, r) => Object.assign({ xmin: -T * 0.06, xmax: T * 1.06 }, r);

    // Eğri ile t ekseni arasındaki bölge (işaretli alan)
    function area(f, a, b, fill) {
        const pts = [[a, 0]];
        for (let i = 0; i <= 80; i++) { const t = a + ((b - a) * i) / 80; pts.push([t, f(t)]); }
        pts.push([b, 0]);
        return { type: "poly", pts, fill: fill || "rgba(0,175,240,.16)" };
    }
    function axisTitles(view, xl, yl) {
        return [
            { type: "text", x: view.xmax - (view.xmax - view.xmin) * 0.015, y: view.ymin, text: xl, align: "right", baseline: "bottom", color: C.gray, font: "700 12px Inter, sans-serif" },
            { type: "text", x: view.xmin, y: view.ymax, text: "  " + yl, align: "left", baseline: "top", color: C.gray, font: "700 12px Inter, sans-serif" },
        ];
    }
    const marker = (t, y, color) => ({ type: "point", x: t, y, color, r: 5.5 });
    const tLine = (t) => ({ type: "vline", x: t, color: C.gray, width: 1.2, alpha: 0.6 });

    // c = [c0, c1, c2, c3] → "c0 + c1 t + c2 t^2 + c3 t^3"
    function polyTex(c, v) {
        let out = "";
        c.forEach((x, i) => {
            x = clean(x);
            if (!x) return;
            const a = Math.abs(x), pw = i === 0 ? "" : i === 1 ? v : `${v}^${i}`;
            const coef = i > 0 && Math.abs(a - 1) < 1e-9 ? "" : N(a);
            out += out ? (x < 0 ? " - " : " + ") : (x < 0 ? "-" : "");
            out += coef + pw;
        });
        return out || "0";
    }
    const polyAt = (c, t) => c.reduce((s, x, i) => s + x * Math.pow(t, i), 0);
    const polyD = (c) => c.slice(1).map((x, i) => x * (i + 1));

    function playButton(parent, sl, T) {
        const b = el(`<button type="button" class="btn small ghost" style="margin-top:8px">▶ Oynat</button>`);
        parent.appendChild(b);
        let raf = null;
        const stop = () => { if (raf) cancelAnimationFrame(raf); raf = null; b.textContent = "▶ Oynat"; };
        b.addEventListener("click", () => {
            if (raf) { stop(); return; }
            b.textContent = "⏸ Durdur";
            const t0 = performance.now(), dur = 4000;
            const step = (now) => {
                if (!b.isConnected) { stop(); return; }
                const t = Math.min(T(), (T() * (now - t0)) / dur);
                sl.set(Math.round(t * 100) / 100);
                sl.input.dispatchEvent(new Event("input"));
                if (t < T()) raf = requestAnimationFrame(step); else stop();
            };
            raf = requestAnimationFrame(step);
        });
    }

    /* ---------------- Sayı doğrusu: konum, yer değiştirme, yol ---------------- */
    W.kinLine = function (root, o) {
        const L = o.range || 15, turn = o.turn !== undefined;
        let x1 = opt(o.x1, 5), x2 = opt(o.x2, 12), xt = opt(o.turn, 0);
        const plot = makePlot(root, { view: { xmin: -L - 1, xmax: L + 1, ymin: -2, ymax: 2.2 }, height: 170, trace: false, zoom: false });
        const ctrls = controls(root);
        const step = L > 30 ? 5 : 1;
        slider(ctrls, { label: "İlk konum x₁ (m)", min: -L, max: L, step, value: x1 }, (v) => { x1 = v; render(); });
        if (turn) slider(ctrls, { label: "Dönüş noktası (m)", min: -L, max: L, step, value: xt }, (v) => { xt = v; render(); });
        slider(ctrls, { label: "Son konum x₂ (m)", min: -L, max: L, step, value: x2 }, (v) => { x2 = v; render(); });
        const readout = readoutEl(root);

        function render() {
            const dx = x2 - x1, path = turn ? Math.abs(xt - x1) + Math.abs(x2 - xt) : Math.abs(dx);
            const items = [
                { type: "seg", x1: -L - 1, y1: 0, x2: L + 1, y2: 0, color: C.gray, width: 1.6, arrow: true },
                { type: "text", x: L + 0.6, y: -0.45, text: "x", color: C.gray, font: "italic 700 14px Inter, sans-serif" },
                { type: "point", x: 0, y: 0, color: C.gray, r: 3.5, label: "O", labelPos: "sw" },
            ];
            if (turn) {
                items.push({ type: "seg", x1, y1: 1.5, x2: xt, y2: 1.5, color: C.orange, width: 2.6, arrow: Math.abs(xt - x1) > 1e-9, label: "1. kısım", labelOffset: [0, -12] });
                items.push({ type: "seg", x1: xt, y1: 0.85, x2, y2: 0.85, color: C.orange, width: 2.6, arrow: Math.abs(x2 - xt) > 1e-9, dash: [6, 5], label: "2. kısım", labelOffset: [0, -12] });
                items.push({ type: "seg", x1: xt, y1: 1.5, x2: xt, y2: 0.85, color: C.orange, width: 1.4, alpha: 0.6 });
            } else if (Math.abs(dx) > 1e-9) {
                items.push({ type: "seg", x1, y1: 1.1, x2, y2: 1.1, color: C.orange, width: 2.6, arrow: true, label: "yol", labelOffset: [0, -12] });
            }
            if (Math.abs(dx) > 1e-9) items.push({ type: "seg", x1, y1: -1, x2, y2: -1, color: C.pink, width: 3.6, arrow: true, label: "Δx", labelOffset: [0, 14] });
            items.push({ type: "point", x: x1, y: 0, color: C.blue, label: "x₁", labelPos: "nw" }, { type: "point", x: x2, y: 0, color: C.green, label: "x₂", labelPos: "ne" });
            plot.setItems(items);

            let html = tex(`\\Delta x = x_2 - x_1 = ${N(x2)} - ${paren(x1)} = ${N(dx)}\\ \\text{m}`);
            html += dx > 0 ? `<br><span class="good">Δx > 0: yer değiştirme <b>+x yönünde</b>.</span>`
                : dx < 0 ? `<br><span class="bad">Δx < 0: yer değiştirme <b>−x yönünde</b>.</span>`
                : `<br>Δx = 0: cisim başladığı yerde.`;
            html += "<br>" + (turn
                ? tex(`\\text{Toplam yol} = |${N(xt)} - ${paren(x1)}| + |${N(x2)} - ${paren(xt)}| = ${N(path)}\\ \\text{m}`)
                : tex(`\\text{Toplam yol} = ${N(path)}\\ \\text{m}`));
            if (Math.abs(path - Math.abs(dx)) > 1e-9) html += `<br><span class="bad">Yol (${fmt(path, 2)} m) ≠ |Δx| (${fmt(Math.abs(dx), 2)} m): cisim geri döndü!</span>`;
            readout.innerHTML = html;
        }
        render();
    };

    /* ---------------- Konum-zaman grafiği: ortalama hız (kiriş) ve anlık hız (teğet) ---------------- */
    W.kinXt = function (root, o) {
        const pts = o.pts, c = o.c || [0, -4, 2];
        const T = pts ? pts[pts.length - 1][0] : (o.T || 4);
        const t0 = pts ? pts[0][0] : 0;
        const seg = (t) => { let i = 0; while (i < pts.length - 2 && t >= pts[i + 1][0]) i++; return i; };
        const pos = pts
            ? (t) => { if (t < t0 || t > T) return NaN; const i = seg(t), [ta, xa] = pts[i], [tb, xb] = pts[i + 1]; return xa + ((xb - xa) * (t - ta)) / (tb - ta); }
            : (t) => polyAt(c, t);
        const vel = pts
            ? (t) => { if (t < t0 || t > T) return NaN; const i = seg(t), [ta, xa] = pts[i], [tb, xb] = pts[i + 1]; return (xb - xa) / (tb - ta); }
            : (t) => polyAt(polyD(c), t);
        let mode = o.mode === 1 ? 1 : 0;
        let t1 = opt(o.t1, t0), t2 = opt(o.t2, T), tc = opt(o.t, (t0 + T) / 2), dt = opt(o.dt, 1);

        chips(root, ["Ortalama hız (kiriş)", "Anlık hız (teğet)"], mode, (i) => { mode = i; show(); render(); });
        const plot = smallPlot(root, 280);
        const vplot = o.vt ? smallPlot(root, 180) : null;
        const ctrlA = controls(root), ctrlB = controls(root);
        const st = pts ? 1 : 0.1;
        slider(ctrlA, { label: "t₁ (s)", min: t0, max: T, step: st, value: t1 }, (v) => { t1 = v; render(); });
        slider(ctrlA, { label: "t₂ (s)", min: t0, max: T, step: st, value: t2 }, (v) => { t2 = v; render(); });
        slider(ctrlB, { label: "t (s)", min: t0, max: T, step: 0.1, value: tc }, (v) => { tc = v; render(); });
        slider(ctrlB, { label: "Δt (s)", min: 0.01, max: Math.max(1, (T - t0) / 2), step: 0.01, value: dt }, (v) => { dt = v; render(); });
        const show = () => { ctrlA.hidden = mode !== 0; ctrlB.hidden = mode !== 1; };
        show();
        const readout = readoutEl(root);
        const xv = tView(T - t0, rangeOf([pos], t0, T));
        xv.xmin += t0; xv.xmax += t0;
        plot.setView(xv);
        if (vplot) vplot.setView(Object.assign({}, xv, rangeOf([vel], t0, T)));

        function render() {
            const a = mode === 0 ? Math.min(t1, t2) : tc, b = mode === 0 ? Math.max(t1, t2) : Math.min(T, tc + dt);
            const xa = pos(a), xb = pos(b), vavg = b - a > 1e-9 ? (xb - xa) / (b - a) : NaN;
            const items = [{ type: "fn", f: pos, color: C.blue, xmin: t0, xmax: T, width: 3 }, ...axisTitles(plot.view, "t (s)", "x (m)")];
            if (pts) pts.forEach(([t, x]) => items.push({ type: "point", x: t, y: x, color: C.blue, r: 3 }));
            if (isFinite(vavg)) {
                const line = (t) => xa + vavg * (t - a);
                items.push({ type: "fn", f: line, color: C.pink, width: 2, dash: true, alpha: 0.85, trace: false });
                items.push({ type: "seg", x1: a, y1: xa, x2: b, y2: xa, color: C.orange, width: 1.6, label: "Δt", labelOffset: [0, xb >= xa ? 12 : -12] });
                items.push({ type: "seg", x1: b, y1: xa, x2: b, y2: xb, color: C.orange, width: 1.6, label: "Δx", labelOffset: [16, 0] });
            }
            if (mode === 1) {
                const v = vel(tc);
                items.push({ type: "fn", f: (t) => pos(tc) + v * (t - tc), color: C.green, width: 2.4, trace: false });
            }
            items.push(marker(a, xa, C.purple), marker(b, xb, C.purple));
            plot.setItems(items);

            if (vplot) {
                const vi = [{ type: "fn", f: vel, color: C.green, width: 3, xmin: t0, xmax: T }, ...axisTitles(vplot.view, "t (s)", "v (m/s)")];
                if (mode === 1) vi.push(tLine(tc), marker(tc, vel(tc), C.green));
                else vi.push(area(vel, a, b, "rgba(31,169,87,.16)"));
                vplot.setItems(vi);
            }

            let html = "";
            if (!pts) html += tex(`x(t) = ${polyTex(c, "t")}\\ \\text{m}`) + "<br>";
            if (isFinite(vavg)) html += tex(`v_{ort} = \\frac{\\Delta x}{\\Delta t} = \\frac{x(${N(b)}) - x(${N(a)})}{${N(b)} - ${N(a)}} = \\frac{${N(xb)} - ${paren(xa)}}{${N(b - a)}} = ${N(vavg, mode === 1 ? 3 : 2)}\\ \\text{m/s}`);
            else html += "İki farklı an seç.";
            if (mode === 1) {
                const v = vel(tc);
                html += "<br>" + (pts
                    ? tex(`v(${N(tc)}) = ${N(v)}\\ \\text{m/s}`) + " (bu aralıktaki doğrunun eğimi)"
                    : tex(`v(t) = \\frac{dx}{dt} = ${polyTex(polyD(c), "t")} \\;\\Rightarrow\\; v(${N(tc)}) = ${N(v)}\\ \\text{m/s}`));
                html += `<br>Yeşil doğru: <b>teğet</b>. Δt'yi küçült; pembe kiriş teğete yaklaşır ve v<sub>ort</sub> → v olur.`;
                html += `<br>Anlık sürat |v| = <b>${fmt(Math.abs(v), 3)} m/s</b>`;
            } else if (o.vt) {
                html += `<br>Alttaki hız-zaman grafiğinde gölgeli alan = Δx = <b>${fmt(xb - xa, 3)} m</b>.`;
            }
            readout.innerHTML = html;
        }
        render();
    };

    /* ---------------- Sabit ivmeli hareket: x-t, v-t, a-t ---------------- */
    const PRESETS = [
        { label: "Duran", x0: 2, v0: 0, a: 0 },
        { label: "Sabit hız", x0: -6, v0: 3, a: 0 },
        { label: "Sabit ivme", x0: 0, v0: 0, a: 2 },
        { label: "Yavaşlayan", x0: -5, v0: 8, a: -2 },
    ];
    W.kinMotion = function (root, o) {
        const T = o.T || 6;
        const p0 = o.preset !== undefined ? PRESETS[o.preset] : { x0: opt(o.x0, 0), v0: opt(o.v0, 2), a: opt(o.a, 1) };
        let x0 = p0.x0, v0 = p0.v0, a = p0.a, t = opt(o.t, T / 2);
        if (o.presets !== false) chips(root, PRESETS.map((p) => p.label), opt(o.preset, -1), (i) => {
            const p = PRESETS[i];
            x0 = p.x0; v0 = p.v0; a = p.a;
            sx.set(x0); sv.set(v0); sa.set(a);
            render();
        });
        const track = smallPlot(root, 110);
        const px = smallPlot(root, 200), pv = smallPlot(root, 170), pa = smallPlot(root, 140);
        const ctrls = controls(root);
        const sx = slider(ctrls, { label: "İlk konum x₀ (m)", min: -10, max: 10, step: 0.5, value: x0 }, (v) => { x0 = v; render(); });
        const sv = slider(ctrls, { label: "İlk hız v₀ (m/s)", min: -10, max: 10, step: 0.5, value: v0 }, (v) => { v0 = v; render(); });
        const sa = slider(ctrls, { label: "İvme a (m/s²)", min: -4, max: 4, step: 0.5, value: a }, (v) => { a = v; render(); });
        const stt = slider(ctrls, { label: "Zaman t (s)", min: 0, max: T, step: 0.05, value: t, format: (v) => fmt(v, 2) }, (v) => { t = v; render(); });
        playButton(root, stt, () => T);
        const readout = readoutEl(root);

        function render() {
            const X = (s) => x0 + v0 * s + 0.5 * a * s * s, V = (s) => v0 + a * s, A = () => a;
            const xr = rangeOf([X], 0, T);
            track.setView({ xmin: xr.ymin, xmax: xr.ymax, ymin: -1, ymax: 1 });
            const ghost = [];
            for (let s = 0; s <= t + 1e-9; s += 0.5) ghost.push({ type: "point", x: X(s), y: 0, color: C.blue, r: 3, open: true });
            const vx = X(t), vv = V(t), k = (xr.ymax - xr.ymin) / 25;
            track.setItems([
                { type: "seg", x1: xr.ymin, y1: 0, x2: xr.ymax, y2: 0, color: C.gray, width: 1.4 },
                ...ghost,
                { type: "seg", x1: vx, y1: 0.45, x2: vx + vv * k, y2: 0.45, color: C.green, width: 3, arrow: true, hidden: Math.abs(vv) < 1e-9, label: "v", labelOffset: [0, -10] },
                { type: "seg", x1: vx, y1: -0.5, x2: vx + a * k * 2, y2: -0.5, color: C.orange, width: 3, arrow: true, hidden: Math.abs(a) < 1e-9, label: "a", labelOffset: [0, 12] },
                { type: "point", x: vx, y: 0, color: C.blue, r: 8 },
                { type: "text", x: xr.ymax, y: -0.85, text: "x (m)", align: "right", color: C.gray, font: "700 12px Inter, sans-serif" },
            ]);

            px.setView(tView(T, xr));
            pv.setView(tView(T, rangeOf([V], 0, T)));
            pa.setView(tView(T, rangeOf([A], 0, T, [-1, 1])));
            px.setItems([{ type: "fn", f: X, color: C.blue, width: 3, xmin: 0, xmax: T }, tLine(t), marker(t, vx, C.blue),
                { type: "fn", f: (s) => vx + vv * (s - t), color: C.green, width: 1.6, dash: true, alpha: 0.7, trace: false }, ...axisTitles(px.view, "t (s)", "x (m)")]);
            pv.setItems([area(V, 0, t, "rgba(0,175,240,.16)"), { type: "fn", f: V, color: C.green, width: 3, xmin: 0, xmax: T }, tLine(t), marker(t, vv, C.green), ...axisTitles(pv.view, "t (s)", "v (m/s)")]);
            pa.setItems([area(A, 0, t, "rgba(240,140,0,.16)"), { type: "fn", f: A, color: C.orange, width: 3, xmin: 0, xmax: T }, tLine(t), marker(t, a, C.orange), ...axisTitles(pa.view, "t (s)", "a (m/s²)")]);

            const dx = vx - x0;
            let html = tex(`v = v_0 + at = ${N(v0)} + ${paren(a)}\\cdot ${N(t)} = ${N(vv)}\\ \\text{m/s}`) + "<br>" +
                tex(`x = x_0 + v_0t + \\tfrac12 at^2 = ${N(x0)} + ${paren(v0)}\\cdot ${N(t)} + \\tfrac12\\cdot ${paren(a)}\\cdot ${N(t)}^2 = ${N(vx)}\\ \\text{m}`) + "<br>" +
                tex(`v^2 = v_0^2 + 2a\\,\\Delta x:\\quad ${N(vv * vv)} = ${N(v0 * v0)} + 2\\cdot ${paren(a)}\\cdot ${paren(dx)}`) + " ✓";
            html += `<br>Mavi alan (v-t altında) = Δx = <b>${fmt(dx, 3)} m</b> · Turuncu alan (a-t altında) = Δv = <b>${fmt(vv - v0, 3)} m/s</b>`;
            if (Math.abs(vv) < 1e-9 && Math.abs(a) > 1e-9) html += `<br><span class="bad">Bu anda v = 0: cisim yön değiştiriyor.</span>`;
            else if (Math.abs(a) > 1e-9 && Math.abs(vv) > 1e-9) html += vv * a > 0 ? `<br><span class="good">v ile a aynı işaretli: cisim hızlanıyor.</span>` : `<br><span class="bad">v ile a zıt işaretli: cisim yavaşlıyor.</span>`;
            else if (Math.abs(a) < 1e-9) html += Math.abs(v0) < 1e-9 ? `<br>a = 0 ve v = 0: cisim duruyor.` : `<br>a = 0: hız sabit, x-t grafiği bir doğru.`;
            readout.innerHTML = html;
        }
        render();
    };

    /* ---------------- Serbest düşme / düşey atış ---------------- */
    W.kinFall = function (root, o) {
        let h = opt(o.h, 50), v0 = opt(o.v0, 20), g = o.g || 10, t = opt(o.t, 0);
        const tGround = () => Math.max(0.2, (v0 + Math.sqrt(v0 * v0 + 2 * g * h)) / g);
        chips(root, ["g = 10 m/s²", "g = 9,8 m/s²"], g === 10 ? 0 : 1, (i) => { g = i ? 9.8 : 10; refit(); });
        const scene = smallPlot(root, 300);
        const py = smallPlot(root, 170), pv = smallPlot(root, 170);
        const ctrls = controls(root);
        slider(ctrls, { label: "Yükseklik y₀ (m)", min: 0, max: 100, step: 1, value: h }, (v) => { h = v; refit(); });
        slider(ctrls, { label: "İlk hız v₀ (m/s, yukarı +)", min: -30, max: 30, step: 1, value: v0 }, (v) => { v0 = v; refit(); });
        const stt = slider(ctrls, { label: "Zaman t (s)", min: 0, max: tGround(), step: 0.01, value: t, format: (v) => fmt(v, 2) }, (v) => { t = v; render(); });
        playButton(root, stt, tGround);
        const readout = readoutEl(root);

        function refit() {
            const tg = tGround();
            stt.setRange(0, Math.round(tg * 100) / 100);
            t = Math.min(t, tg); stt.set(t);
            render();
        }
        function render() {
            const tg = tGround(), Y = (s) => h + v0 * s - 0.5 * g * s * s, V = (s) => v0 - g * s;
            const tm = v0 > 0 ? v0 / g : 0, ym = Y(tm), y = Y(t), v = V(t);
            const top = Math.max(ym, h, 5) * 1.12;
            scene.setView({ xmin: -6, xmax: 6, ymin: -top * 0.06, ymax: top });
            const items = [
                { type: "poly", pts: [[-5, 0], [-1, 0], [-1, h], [-5, h]], fill: "rgba(143,169,186,.25)", color: C.gray },
                { type: "seg", x1: -6, y1: 0, x2: 6, y2: 0, color: C.gray, width: 2 },
                { type: "hline", y: ym, color: C.purple, width: 1.2, alpha: 0.6, label: `y_max = ${fmt(ym, 2)} m`, hidden: v0 <= 0 },
            ];
            for (let s = 0; s <= t + 1e-9; s += Math.max(0.25, tg / 16)) items.push({ type: "point", x: 1, y: Y(s), color: C.blue, r: 3, open: true });
            const k = top / 70;
            items.push({ type: "seg", x1: 2.2, y1: y, x2: 2.2, y2: y + v * k, color: C.green, width: 3, arrow: true, hidden: Math.abs(v) < 1e-9, label: "v", labelOffset: [12, 0] });
            items.push({ type: "seg", x1: 3.4, y1: y, x2: 3.4, y2: y - g * k, color: C.orange, width: 3, arrow: true, label: "g", labelOffset: [12, 0] });
            items.push({ type: "point", x: 1, y, color: C.blue, r: 8 });
            items.push({ type: "text", x: -6, y: top, text: "  y (m)", align: "left", baseline: "top", color: C.gray, font: "700 12px Inter, sans-serif" });
            scene.setItems(items);

            py.setView(tView(tg, rangeOf([Y], 0, tg)));
            pv.setView(tView(tg, rangeOf([V], 0, tg)));
            py.setItems([{ type: "fn", f: Y, color: C.blue, width: 3, xmin: 0, xmax: tg }, tLine(t), marker(t, y, C.blue), ...axisTitles(py.view, "t (s)", "y (m)")]);
            pv.setItems([{ type: "fn", f: V, color: C.green, width: 3, xmin: 0, xmax: tg }, tLine(t), marker(t, v, C.green), ...axisTitles(pv.view, "t (s)", "v (m/s)")]);

            let html = tex(`v = v_0 - gt = ${N(v0)} - ${N(g, 1)}\\cdot ${N(t)} = ${N(v)}\\ \\text{m/s}`) + "<br>" +
                tex(`y = y_0 + v_0t - \\tfrac12 gt^2 = ${N(h)} + ${paren(v0)}\\cdot ${N(t)} - \\tfrac12\\cdot ${N(g, 1)}\\cdot ${N(t)}^2 = ${N(y)}\\ \\text{m}`);
            if (v0 > 0) html += `<br>Tepe noktası: v = 0 → ` + tex(`t = v_0/g = ${N(tm)}\\ \\text{s}`) + `, yerden yükseklik <b>${fmt(ym, 2)} m</b>`;
            html += `<br>Yere çarpma: <b>t ≈ ${fmt(tg, 2)} s</b>, hız <b>${fmt(V(tg), 2)} m/s</b> (eksi: aşağı doğru)`;
            html += `<br>İvme her an <b>a = −g = −${fmt(g, 1)} m/s²</b> (turuncu ok hep aşağı).`;
            readout.innerHTML = html;
        }
        refit();
    };

    /* ---------------- İvme-zaman grafiğinden hız ve konum (alan yöntemi) ---------------- */
    W.kinAccPiece = function (root, o) {
        const segs = (o.segs || [[2, 10], [0, 5], [-3, 5]]).map((s) => ({ a: s[0], dt: s[1] }));
        let v0 = opt(o.v0, 0);
        const T = segs.reduce((s, x) => s + x.dt, 0);
        let t = opt(o.t, T);
        const pa = smallPlot(root, 160), pv = smallPlot(root, 180), px = smallPlot(root, 200);
        const ctrls = controls(root);
        let s0 = 0;
        segs.forEach((sg) => {
            const t0 = s0;
            s0 += sg.dt;
            slider(ctrls, { label: `a (${fmt(t0, 1)}–${fmt(s0, 1)} s) m/s²`, min: -5, max: 5, step: 0.5, value: sg.a }, (v) => { sg.a = v; render(); });
        });
        if (o.editV0) slider(ctrls, { label: "İlk hız v₀ (m/s)", min: -10, max: 20, step: 1, value: v0 }, (v) => { v0 = v; render(); });
        const stt = slider(ctrls, { label: "Zaman t (s)", min: 0, max: T, step: 0.1, value: t }, (v) => { t = v; render(); });
        playButton(root, stt, () => T);
        const readout = readoutEl(root);

        function state(s) {
            let ts = 0, v = v0, x = 0;
            for (const sg of segs) {
                const d = Math.min(sg.dt, Math.max(0, s - ts));
                x += v * d + 0.5 * sg.a * d * d;
                v += sg.a * d;
                if (s <= ts + sg.dt) return { a: sg.a, v, x };
                ts += sg.dt;
            }
            return { a: segs[segs.length - 1].a, v, x };
        }
        function render() {
            const A = (s) => (s < 0 || s > T ? NaN : state(s).a), V = (s) => (s < 0 || s > T ? NaN : state(s).v), X = (s) => (s < 0 || s > T ? NaN : state(s).x);
            pa.setView(tView(T, rangeOf([A], 0, T, [-1, 1])));
            pv.setView(tView(T, rangeOf([V], 0, T)));
            px.setView(tView(T, rangeOf([X], 0, T)));
            const st = state(t);
            pa.setItems([area(A, 0, t, "rgba(240,140,0,.18)"), { type: "fn", f: A, color: C.orange, width: 3, xmin: 0, xmax: T }, tLine(t), ...axisTitles(pa.view, "t (s)", "a (m/s²)")]);
            pv.setItems([area(V, 0, t, "rgba(31,169,87,.16)"), { type: "fn", f: V, color: C.green, width: 3, xmin: 0, xmax: T }, tLine(t), marker(t, st.v, C.green), ...axisTitles(pv.view, "t (s)", "v (m/s)")]);
            px.setItems([{ type: "fn", f: X, color: C.blue, width: 3, xmin: 0, xmax: T }, tLine(t), marker(t, st.x, C.blue), ...axisTitles(px.view, "t (s)", "Δx (m)")]);

            let ts = 0, v = v0, rows = "";
            segs.forEach((sg) => {
                const dv = sg.a * sg.dt, dx = v * sg.dt + 0.5 * sg.a * sg.dt * sg.dt;
                rows += `<tr><td>${fmt(ts, 1)}–${fmt(ts + sg.dt, 1)} s</td><td>${fmt(sg.a, 2)}</td><td>${fmt(dv, 2)}</td><td>${fmt(v, 2)} → ${fmt(v + dv, 2)}</td><td>${fmt(dx, 2)}</td></tr>`;
                v += dv; ts += sg.dt;
            });
            const tot = state(T);
            readout.innerHTML = `<div class="table-wrap"><table class="mtable"><thead><tr><th>Aralık</th><th>a (m/s²)</th><th>Δv = a·Δt</th><th>v (m/s)</th><th>Δx (m)</th></tr></thead><tbody>${rows}
                <tr><td colspan="4"><b>Toplam yer değiştirme</b></td><td><b>${fmt(tot.x, 2)}</b></td></tr></tbody></table></div>
                t = ${fmt(t, 1)} s anında: ` + tex(`v = ${N(st.v)}\\ \\text{m/s},\\quad \\Delta x = ${N(st.x)}\\ \\text{m}`) +
                `<br>Turuncu alan (a-t) = Δv, yeşil alan (v-t) = Δx.`;
        }
        render();
    };
})(window);
