/*
 * Mekanik araçları - Bölüm 1 ve 4-11 derslerindeki etkileşimli araçlar.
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
    const rad = (deg) => (deg * Math.PI) / 180;
    const deg = (r) => (r * 180) / Math.PI;
    const readoutEl = (root) => root.appendChild(el(`<div class="readout"></div>`));
    const controls = (root) => root.appendChild(el(`<div class="controls"></div>`));
    const label = (x, y, text, color, extra) => Object.assign({ type: "text", x, y, text, color: color || C.gray, font: "700 12px Inter, sans-serif" }, extra);
    const arrow = (x1, y1, x2, y2, color, lb, extra) => Object.assign({
        type: "seg", x1, y1, x2, y2, color, width: 3, arrow: true, label: lb, hidden: Math.hypot(x2 - x1, y2 - y1) < 1e-9,
    }, extra);
    const circle = (cx, cy, r, color, extra) => Object.assign({
        type: "param", x: (t) => cx + r * Math.cos(t), y: (t) => cy + r * Math.sin(t), t0: 0, t1: 2 * Math.PI, color: color || C.gray, width: 2, trace: false,
    }, extra);
    const box = (cx, cy, w, h, ang, fill, color) => {
        const c = Math.cos(ang), s = Math.sin(ang);
        const pts = [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]].map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]);
        return { type: "poly", pts, fill: fill || "rgba(0,175,240,.25)", color: color || C.blue };
    };

    // 12345 → "1{,}23 \times 10^{4}" (çok büyük/küçük sayılar bilimsel gösterimle)
    function sci(v, d) {
        if (!isFinite(v)) return texNum(v);
        const a = Math.abs(v);
        if (a === 0 || (a >= 1e-3 && a < 1e6)) return N(v, d === undefined ? 4 : d);
        const e = Math.floor(Math.log10(a)), m = v / Math.pow(10, e);
        return `${N(m, 3)} \\times 10^{${e}}`;
    }

    // Oynat / durdur düğmesi: step(dt) her karede çağrılır, false dönerse durur
    function player(parent, step, text) {
        const b = el(`<button type="button" class="btn small ghost" style="margin-top:8px">▶ ${text || "Oynat"}</button>`);
        parent.appendChild(b);
        let raf = null, last = 0;
        const stop = () => { if (raf) cancelAnimationFrame(raf); raf = null; b.textContent = `▶ ${text || "Oynat"}`; };
        const loop = (now) => {
            if (!b.isConnected) { stop(); return; }
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            if (step(dt) === false) { stop(); return; }
            raf = requestAnimationFrame(loop);
        };
        b.addEventListener("click", () => {
            if (raf) { stop(); return; }
            b.textContent = "⏸ Durdur";
            last = performance.now();
            raf = requestAnimationFrame(loop);
        });
        return { stop, running: () => !!raf };
    }

    // Zaman kaydırıcısını 0'dan T()'ye 4 saniyede süren oynatıcı
    function timePlayer(parent, sl, T) {
        let t = 0;
        return player(parent, (dt) => {
            if (t >= T() - 1e-9) t = 0;
            t = Math.min(T(), t + (T() * dt) / 4);
            sl.set(Math.round(t * 100) / 100);
            sl.input.dispatchEvent(new Event("input"));
            return t < T();
        });
    }

    /* ======================= Bölüm 1: Birim dönüştürücü ======================= */
    const UNITS = {
        "Uzunluk": [["m", 1], ["km", 1e3], ["cm", 1e-2], ["mm", 1e-3], ["µm", 1e-6], ["nm", 1e-9], ["mil", 1609], ["inç", 0.0254], ["ft", 0.3048]],
        "Hız": [["m/s", 1], ["km/sa", 1 / 3.6], ["mil/sa", 1609 / 3600], ["cm/s", 1e-2]],
        "Zaman": [["s", 1], ["ms", 1e-3], ["µs", 1e-6], ["dk", 60], ["sa", 3600], ["gün", 86400]],
        "Kütle": [["kg", 1], ["g", 1e-3], ["mg", 1e-6], ["ton", 1e3]],
        "Alan": [["m²", 1], ["cm²", 1e-4], ["mm²", 1e-6], ["km²", 1e6]],
        "Hacim": [["m³", 1], ["L", 1e-3], ["cm³", 1e-6], ["mL", 1e-6]],
    };
    W.unitConv = function (root, o) {
        const cats = Object.keys(UNITS);
        let cat = opt(o.cat, "Hız"), val = opt(o.value, 65), from = opt(o.from, 2), to = opt(o.to, 0);
        chips(root, cats, cats.indexOf(cat), (i) => { cat = cats[i]; from = 0; to = 1; fill(); render(); });
        const row = el(`<div class="controls" style="margin-top:12px">
            <label class="ctrl"><span class="ctrl-label"><span>Değer</span></span><input class="text-input" type="text" inputmode="decimal"></label>
            <label class="ctrl"><span class="ctrl-label"><span>Birimden</span></span><select class="text-input"></select></label>
            <label class="ctrl"><span class="ctrl-label"><span>Birime</span></span><select class="text-input"></select></label></div>`);
        root.appendChild(row);
        const [inp, sFrom, sTo] = row.querySelectorAll("input, select");
        inp.value = String(val).replace(".", ",");
        const readout = readoutEl(root);
        function fill() {
            const opts = UNITS[cat].map(([u], i) => `<option value="${i}">${u}</option>`).join("");
            sFrom.innerHTML = opts; sTo.innerHTML = opts;
            sFrom.value = from; sTo.value = to;
        }
        inp.addEventListener("input", () => { const v = Number(inp.value.replace(",", ".")); inp.classList.toggle("err", !isFinite(v) || inp.value.trim() === ""); if (isFinite(v)) { val = v; render(); } });
        sFrom.addEventListener("change", () => { from = Number(sFrom.value); render(); });
        sTo.addEventListener("change", () => { to = Number(sTo.value); render(); });
        function render() {
            const [uf, ff] = UNITS[cat][from], [ut, ft] = UNITS[cat][to];
            const si = UNITS[cat][0][0], res = (val * ff) / ft;
            let html = tex(`${sci(val)}\\ \\text{${uf}} = ${sci(res)}\\ \\text{${ut}}`, true);
            html += `Dönüşüm zinciri (önce SI birimi <b>${si}</b>'ye, sonra hedef birime):<br>` +
                tex(`${sci(val)}\\ \\text{${uf}} \\times \\frac{${sci(ff)}\\ \\text{${si}}}{1\\ \\text{${uf}}} \\times \\frac{1\\ \\text{${ut}}}{${sci(ft)}\\ \\text{${si}}}`);
            html += `<br><span class="muted">Kesrin payı ile paydası aynı büyüklüktedir; yani her çarpan aslında “1”dir, sadece birim değişir.</span>`;
            readout.innerHTML = html;
        }
        fill(); render();
    };

    /* ======================= Bölüm 1: Anlamlı sayılar ======================= */
    W.sigFig = function (root, o) {
        let d = opt(o.d, 123), t = opt(o.t, 7.89), nd = opt(o.nd, 3), nt = opt(o.nt, 3);
        const ctrls = controls(root);
        slider(ctrls, { label: "Yol d (m)", min: 10, max: 500, step: 1, value: d }, (v) => { d = v; render(); });
        slider(ctrls, { label: "Süre t (s)", min: 1, max: 20, step: 0.01, value: t, format: (v) => fmt(v, 2) }, (v) => { t = v; render(); });
        slider(ctrls, { label: "d'nin anlamlı sayısı", min: 1, max: 6, step: 1, value: nd, format: (v) => v }, (v) => { nd = v; render(); });
        slider(ctrls, { label: "t'nin anlamlı sayısı", min: 1, max: 6, step: 1, value: nt, format: (v) => v }, (v) => { nt = v; render(); });
        const readout = readoutEl(root);
        const round = (v, n) => Number(v.toPrecision(n));
        const show = (v, n) => v.toPrecision(n).replace(".", "{,}");
        function render() {
            const v = d / t, n = Math.min(nd, nt);
            let html = tex(`v = \\frac{d}{t} = \\frac{${show(d, nd)}\\ \\text{m}}{${show(t, nt)}\\ \\text{s}}`) + "<br>";
            html += `Hesap makinesi: <b>${fmt(v, 9)} m/s</b> <span class="bad">(bu kadar basamak anlamsız)</span><br>`;
            html += `En az anlamlı sayı: min(${nd}, ${nt}) = <b>${n}</b> → ` + tex(`v = ${show(round(v, n), n)}\\ \\text{m/s}`);
            readout.innerHTML = html;
        }
        render();
    };

    /* ======================= Bölüm 4: Eğik atış ======================= */
    W.projectile = function (root, o) {
        let v0 = opt(o.v0, 20), th = opt(o.th, 45), h = opt(o.h, 0), g = opt(o.g, 9.8), t = 0;
        const flight = () => {
            const vy = v0 * Math.sin(rad(th));
            return Math.max(0.05, (vy + Math.sqrt(vy * vy + 2 * g * h)) / g);
        };
        const plot = makePlot(root, { height: 320, equal: true, trace: false });
        const ctrls = controls(root);
        slider(ctrls, { label: "İlk hız v₀ (m/s)", min: 1, max: 40, step: 0.5, value: v0 }, (v) => { v0 = v; refit(); });
        slider(ctrls, { label: "Atış açısı θ₀ (°)", min: -60, max: 90, step: 1, value: th, format: (v) => v + "°" }, (v) => { th = v; refit(); });
        slider(ctrls, { label: "Başlangıç yüksekliği (m)", min: 0, max: 100, step: 1, value: h }, (v) => { h = v; refit(); });
        const st = slider(ctrls, { label: "Zaman t (s)", min: 0, max: flight(), step: 0.01, value: 0, format: (v) => fmt(v, 2) }, (v) => { t = v; render(); });
        timePlayer(root, st, flight);
        const readout = readoutEl(root);

        function refit() {
            const T = flight();
            st.setRange(0, Math.round(T * 100) / 100);
            t = Math.min(t, T); st.set(t);
            const c = Math.cos(rad(th)), s = Math.sin(rad(th));
            const R = v0 * c * T, ymax = h + Math.max(0, (v0 * s) ** 2 / (2 * g));
            const w = Math.max(R, 10), top = Math.max(ymax, 5);
            plot.setView({ xmin: -w * 0.08, xmax: w * 1.1, ymin: -top * 0.08, ymax: top * 1.15 });
            render();
        }
        function render() {
            const T = flight(), c = Math.cos(rad(th)), s = Math.sin(rad(th));
            const vx = v0 * c, vy0 = v0 * s, X = (u) => vx * u, Y = (u) => h + vy0 * u - 0.5 * g * u * u;
            const vy = vy0 - g * t, x = X(t), y = Y(t), V = Math.hypot(vx, vy);
            const tA = vy0 > 0 ? vy0 / g : 0, H = Y(tA), R = X(T);
            const k = (plot.view.xmax - plot.view.xmin) / 90;
            const items = [
                { type: "seg", x1: plot.view.xmin, y1: 0, x2: plot.view.xmax, y2: 0, color: C.gray, width: 2 },
                h > 0 ? { type: "poly", pts: [[-0.06 * R - 2, 0], [0, 0], [0, h], [-0.06 * R - 2, h]], fill: "rgba(143,169,186,.25)", color: C.gray } : null,
                { type: "param", x: X, y: Y, t0: 0, t1: T, color: C.blue, width: 2, dash: [6, 5], alpha: 0.7, trace: false },
                vy0 > 0 ? { type: "point", x: X(tA), y: H, color: C.purple, r: 4, label: `H = ${fmt(H, 2)} m`, labelPos: "n" } : null,
                { type: "point", x: R, y: 0, color: C.pink, r: 4, label: `x = ${fmt(R, 2)} m`, labelPos: "s" },
                arrow(x, y, x + vx * k, y, C.green, "vₓ", { width: 2.4, labelOffset: [0, 12] }),
                arrow(x, y, x, y + vy * k, C.orange, "vy", { width: 2.4, labelOffset: [14, 0] }),
                arrow(x, y, x + vx * k, y + vy * k, C.pink, "v", { labelOffset: [10, -10] }),
                { type: "point", x, y, color: C.blue, r: 7 },
                label(plot.view.xmax, plot.view.ymin, "x (m) ", C.gray, { align: "right", baseline: "bottom" }),
                label(plot.view.xmin, plot.view.ymax, "  y (m)", C.gray, { align: "left", baseline: "top" }),
            ].filter(Boolean);
            plot.setItems(items);

            let html = tex(`v_{0x} = v_0\\cos\\theta_0 = ${N(vx)},\\quad v_{0y} = v_0\\sin\\theta_0 = ${N(vy0)}\\ \\text{m/s}`) + "<br>";
            html += tex(`x = v_{0x}t = ${N(x)}\\ \\text{m},\\quad y = y_0 + v_{0y}t - \\tfrac12 gt^2 = ${N(y)}\\ \\text{m}`) + "<br>";
            html += tex(`v_y = v_{0y} - gt = ${N(vy)}\\ \\text{m/s},\\quad |\\vec v| = ${N(V)}\\ \\text{m/s}`) + "<br>";
            html += `Uçuş süresi <b>${fmt(T, 3)} s</b> · yatay uzaklık <b>${fmt(R, 3)} m</b>`;
            if (vy0 > 0) html += ` · tepe noktası <b>${fmt(H, 3)} m</b> (t = ${fmt(tA, 2)} s'de v<sub>y</sub> = 0)`;
            if (h === 0 && th > 0) html += `<br>` + tex(`R = \\frac{v_0^2\\sin 2\\theta_0}{g} = ${N(R)}\\ \\text{m}`) + (th === 45 ? ` <span class="good">θ₀ = 45°: en büyük menzil!</span>` : "");
            html += `<br><span class="muted">Yeşil ok (vₓ) hiç değişmez; turuncu ok (vy) her saniye g kadar azalır.</span>`;
            readout.innerHTML = html;
        }
        refit();
    };

    /* ======================= Bölüm 4: Düzgün dairesel hareket ======================= */
    W.circular = function (root, o) {
        let r = opt(o.r, 2), v = opt(o.v, 3), ang = 0.6;
        const plot = makePlot(root, { height: 300, equal: true, trace: false, zoom: false, view: { xmin: -4.2, xmax: 4.2, ymin: -4.2, ymax: 4.2 } });
        const ctrls = controls(root);
        slider(ctrls, { label: "Yarıçap r (m)", min: 0.5, max: 3.5, step: 0.1, value: r }, (x) => { r = x; render(); });
        slider(ctrls, { label: "Sürat v (m/s)", min: 0.5, max: 8, step: 0.1, value: v }, (x) => { v = x; render(); });
        player(root, (dt) => { ang += (v / r) * dt; render(); });
        const readout = readoutEl(root);
        function render() {
            const x = r * Math.cos(ang), y = r * Math.sin(ang), a = (v * v) / r;
            const kv = 0.35, ka = Math.min(0.35, 2.2 / a);
            plot.setItems([
                circle(0, 0, r, C.gray, { dash: [5, 5] }),
                { type: "point", x: 0, y: 0, color: C.gray, r: 3.5, label: "C", labelPos: "sw" },
                { type: "seg", x1: 0, y1: 0, x2: x, y2: y, color: C.gray, width: 1.4, label: "r" },
                arrow(x, y, x - v * kv * Math.sin(ang), y + v * kv * Math.cos(ang), C.green, "v", { labelOffset: [10, -10] }),
                arrow(x, y, x - a * ka * Math.cos(ang), y - a * ka * Math.sin(ang), C.orange, "a", { labelOffset: [10, 10] }),
                { type: "point", x, y, color: C.blue, r: 8 },
            ]);
            readout.innerHTML = tex(`a = \\frac{v^2}{r} = \\frac{${N(v)}^2}{${N(r)}} = ${N(a)}\\ \\text{m/s}^2`) + "<br>" +
                tex(`T = \\frac{2\\pi r}{v} = ${N((2 * Math.PI * r) / v)}\\ \\text{s}`) + "<br>" +
                `<span class="muted">Yeşil hız oku hep teğet, turuncu ivme oku hep merkeze (C) doğru. Süratin büyüklüğü sabit ama yönü sürekli değişiyor.</span>`;
        }
        render();
    };

    /* ======================= Bölüm 4: Nehir problemi (bağıl hareket) ======================= */
    W.river = function (root, o) {
        let d = opt(o.d, 3), vs = opt(o.vs, 5), vk = opt(o.vk, 10), al = opt(o.al, 0);
        const unit = o.unit || "km/sa", tu = o.unit ? "s" : "sa", du = o.unit ? "m" : "km";
        const plot = makePlot(root, { height: 300, equal: true, trace: false });
        const ctrls = controls(root);
        slider(ctrls, { label: `Nehir genişliği (${du})`, min: 1, max: 6, step: 0.5, value: d }, (x) => { d = x; render(); });
        slider(ctrls, { label: `Akıntı hızı v_su (${unit})`, min: 0, max: 10, step: 0.5, value: vs }, (x) => { vs = x; render(); });
        slider(ctrls, { label: `Kayığın suya göre hızı (${unit})`, min: 1, max: 15, step: 0.5, value: vk }, (x) => { vk = x; render(); });
        slider(ctrls, { label: "Burun açısı (karşı kıyıdan akıntıya karşı, °)", min: -60, max: 80, step: 1, value: al, format: (x) => x + "°" }, (x) => { al = x; render(); });
        const readout = readoutEl(root);
        function render() {
            const kx = -vk * Math.sin(rad(al)), ky = vk * Math.cos(rad(al));
            const gx = kx + vs, gy = ky, t = d / ky, drift = gx * t;
            const L = Math.max(d * 1.6, Math.abs(drift) + 1.5);
            plot.setView({ xmin: -L * 0.6, xmax: L, ymin: -0.8, ymax: d + 0.8 });
            const sc = (d * 0.55) / Math.max(vk, Math.hypot(gx, gy), vs + 1e-9);
            plot.setItems([
                { type: "poly", pts: [[-L * 2, 0], [L * 2, 0], [L * 2, d], [-L * 2, d]], fill: "rgba(0,175,240,.12)" },
                { type: "hline", y: 0, color: C.green, width: 2 }, { type: "hline", y: d, color: C.green, width: 2 },
                { type: "seg", x1: 0, y1: 0, x2: drift, y2: d, color: C.blue, width: 1.6, dash: [6, 5] },
                { type: "point", x: 0, y: d, color: C.gray, r: 4, open: true, label: "tam karşı", labelPos: "n" },
                arrow(0, 0, kx * sc, ky * sc, C.purple, "v kayık-su", { labelOffset: [-30, 0] }),
                arrow(kx * sc, ky * sc, gx * sc, gy * sc, C.orange, "v su", { width: 2.4, labelOffset: [0, -12] }),
                arrow(0, 0, gx * sc, gy * sc, C.pink, "v kayık-yer", { labelOffset: [34, 0] }),
                { type: "point", x: drift, y: d, color: C.pink, r: 6, label: `${fmt(drift, 2)} ${du}`, labelPos: "ne" },
                { type: "point", x: 0, y: 0, color: C.blue, r: 6 },
            ]);
            const V = Math.hypot(gx, gy);
            let html = tex(`\\vec v_{\\text{kayık-yer}} = \\vec v_{\\text{kayık-su}} + \\vec v_{\\text{su-yer}} = (${N(gx)})\\,\\hat i + ${N(gy)}\\,\\hat j`) + "<br>";
            html += tex(`|\\vec v_{\\text{kayık-yer}}| = ${N(V)}\\ \\text{${unit}}`) + `, karşı kıyı doğrultusuyla açısı <b>${fmt(deg(Math.atan2(gx, gy)), 1)}°</b><br>`;
            html += tex(`t = \\frac{d}{v_y} = \\frac{${N(d)}}{${N(ky)}} = ${N(t, 3)}\\ \\text{${tu}}`) + ` · akıntı yönünde kayma <b>${fmt(drift, 2)} ${du}</b>`;
            const need = vs < vk ? deg(Math.asin(vs / vk)) : null;
            html += need !== null ? `<br><span class="muted">Tam karşıya varmak için burun açısı sin α = v_su / v_kayık → <b>α = ${fmt(need, 1)}°</b>.</span>`
                : `<br><span class="bad">Kayık akıntıdan yavaş: tam karşıya hiçbir açıyla varamaz.</span>`;
            if (Math.abs(drift) < 0.02) html += ` <span class="good">Tam karşıya varıyor!</span>`;
            readout.innerHTML = html;
        }
        render();
    };

    /* ======================= Bölüm 5-6: Eğik düzlemde blok ======================= */
    // Kuvvet okları: ölçek, en büyük kuvvet ~4 birim olacak şekilde
    function forceArrows(P, list) {
        const max = Math.max(1e-9, ...list.map((f) => Math.hypot(f.v[0], f.v[1])));
        const k = 4 / max;
        return list.map((f) => arrow(P[0], P[1], P[0] + f.v[0] * k, P[1] + f.v[1] * k, f.color, f.label, { labelOffset: f.off || [12, -10] }));
    }

    W.incline = function (root, o) {
        let th = opt(o.th, 30), m = opt(o.m, 5), F = opt(o.F, 0), mus = opt(o.mus, 0.5), muk = opt(o.muk, 0.3), g = opt(o.g, 9.8);
        const fr = o.friction !== false, L = 10;
        const plot = makePlot(root, { height: 300, equal: true, trace: false, zoom: false });
        const ctrls = controls(root);
        slider(ctrls, { label: "Eğim açısı θ (°)", min: 0, max: 60, step: 1, value: th, format: (v) => v + "°" }, (v) => { th = v; render(); });
        slider(ctrls, { label: "Kütle m (kg)", min: 1, max: 20, step: 0.5, value: m }, (v) => { m = v; render(); });
        if (o.applied !== false) slider(ctrls, { label: "Eğim boyunca yukarı kuvvet F (N)", min: 0, max: 200, step: 1, value: F }, (v) => { F = v; render(); });
        if (fr) {
            slider(ctrls, { label: "Statik sürtünme katsayısı μₛ", min: 0, max: 1, step: 0.01, value: mus, format: (v) => fmt(v, 2) }, (v) => { mus = v; render(); });
            slider(ctrls, { label: "Kinetik sürtünme katsayısı μₖ", min: 0, max: 1, step: 0.01, value: muk, format: (v) => fmt(v, 2) }, (v) => { muk = v; render(); });
        }
        const readout = readoutEl(root);
        function render() {
            const c = Math.cos(rad(th)), s = Math.sin(rad(th)), W0 = m * g;
            const Nf = W0 * c, D = F - W0 * s; // D > 0: blok yukarı kaymak ister
            const fsMax = fr ? mus * Nf : 0;
            let f = 0, a = 0, state;
            if (Math.abs(D) < 1e-9) state = "rest0";
            else if (fr && Math.abs(D) <= fsMax + 1e-9) { f = -D; state = "static"; }
            else { f = fr ? -Math.sign(D) * muk * Nf : 0; a = (D + f) / m; state = "kinetic"; }
            const u = [-c, s], n = [s, c], P0 = [(L * c) / 2, (L * s) / 2], bh = 1.3;
            const P = [P0[0] + n[0] * bh / 2, P0[1] + n[1] * bh / 2];
            plot.setView({ xmin: -1.5, xmax: L * c + 4, ymin: -1, ymax: Math.max(L * s, 3) + 3.5 });
            const forces = [
                { v: [0, -W0], color: C.purple, label: "mg", off: [14, 0] },
                { v: [n[0] * Nf, n[1] * Nf], color: C.blue, label: "N", off: [12, -6] },
            ];
            if (F > 0) forces.push({ v: [u[0] * F, u[1] * F], color: C.green, label: "F", off: [0, -14] });
            if (Math.abs(f) > 1e-9) forces.push({ v: [u[0] * f, u[1] * f], color: C.red, label: state === "static" ? "fₛ" : "fₖ", off: [0, 14] });
            plot.setItems([
                { type: "poly", pts: [[0, 0], [L * c, 0], [0, L * s]], fill: "rgba(143,169,186,.22)", color: C.gray },
                { type: "seg", x1: -1.5, y1: 0, x2: L * c + 4, y2: 0, color: C.gray, width: 2 },
                box(P0[0], P0[1], 2, bh, -rad(th), "rgba(0,175,240,.28)", C.blue),
                label(L * c - 1.4, 0.45, `${th}°`, C.gray),
                ...forceArrows(P, forces),
                a !== 0 ? arrow(P[0] + 2.2 * n[0], P[1] + 2.2 * n[1], P[0] + 2.2 * n[0] + Math.sign(a) * u[0] * 2, P[1] + 2.2 * n[1] + Math.sign(a) * u[1] * 2, C.orange, "a", { width: 2, dash: [5, 4] }) : null,
            ].filter(Boolean));
            let html = tex(`mg\\sin\\theta = ${N(W0 * s)}\\ \\text{N},\\quad N = mg\\cos\\theta = ${N(Nf)}\\ \\text{N}`) + "<br>";
            if (fr) html += tex(`f_{s,max} = \\mu_s N = ${N(fsMax)}\\ \\text{N},\\quad f_k = \\mu_k N = ${N(muk * Nf)}\\ \\text{N}`) + "<br>";
            if (state === "static") html += `<span class="good">Blok duruyor:</span> eğim boyunca net zorlama ${fmt(Math.abs(D), 2)} N ≤ f<sub>s,max</sub>; statik sürtünme <b>${fmt(Math.abs(f), 2)} N</b> ile onu dengeliyor.`;
            else if (state === "rest0") html += `Eğim boyunca kuvvetler dengede: <b>a = 0</b>.`;
            else {
                html += tex(`a = \\frac{F - mg\\sin\\theta ${fr ? (D > 0 ? "- f_k" : "+ f_k") : ""}}{m} = ${N(a)}\\ \\text{m/s}^2`);
                html += a > 0 ? ` <span class="muted">(eğim boyunca yukarı)</span>` : ` <span class="muted">(eğim boyunca aşağı)</span>`;
            }
            if (fr && F === 0) html += `<br><span class="muted">Kayma sınırı: tan θ = μₛ → θ = ${fmt(deg(Math.atan(mus)), 1)}°</span>`;
            readout.innerHTML = html;
        }
        render();
    };

    /* ======================= Bölüm 5-6: Makara düzenekleri ======================= */
    W.pulley = function (root, o) {
        let m1 = opt(o.m1, 2), m2 = opt(o.m2, 3), th = opt(o.th, 30), muk = opt(o.muk, 0), g = opt(o.g, 9.8);
        const mode = o.mode || "atwood"; // atwood | incline (m2 eğik düzlemde / yatayda, m1 asılı)
        const plot = makePlot(root, { height: 300, equal: true, trace: false, zoom: false });
        const ctrls = controls(root);
        slider(ctrls, { label: mode === "atwood" ? "m₁ (kg)" : "Asılı kütle m₁ (kg)", min: 0.5, max: 10, step: 0.5, value: m1 }, (v) => { m1 = v; render(); });
        slider(ctrls, { label: mode === "atwood" ? "m₂ (kg)" : "Düzlemdeki kütle m₂ (kg)", min: 0.5, max: 10, step: 0.5, value: m2 }, (v) => { m2 = v; render(); });
        if (mode === "incline") {
            slider(ctrls, { label: "Eğim açısı θ (°)", min: 0, max: 80, step: 1, value: th, format: (v) => v + "°" }, (v) => { th = v; render(); });
            if (o.friction) slider(ctrls, { label: "Kinetik sürtünme μₖ", min: 0, max: 1, step: 0.01, value: muk, format: (v) => fmt(v, 2) }, (v) => { muk = v; render(); });
        }
        const readout = readoutEl(root);
        function render() {
            let a, T, html;
            if (mode === "atwood") {
                a = ((m2 - m1) * g) / (m1 + m2);
                T = (2 * m1 * m2 * g) / (m1 + m2);
                plot.setView({ xmin: -5, xmax: 5, ymin: -1, ymax: 8 });
                const y1 = 2.5 + Math.max(-1.5, Math.min(1.5, a / 4)), y2 = 2.5 - Math.max(-1.5, Math.min(1.5, a / 4));
                const sc = 2 / Math.max(T, m1 * g, m2 * g);
                plot.setItems([
                    { type: "seg", x1: -2, y1: 7.5, x2: 2, y2: 7.5, color: C.gray, width: 4 },
                    { type: "seg", x1: 0, y1: 7.5, x2: 0, y2: 6, color: C.gray, width: 2 },
                    circle(0, 6, 1, C.gray, { width: 3 }),
                    { type: "seg", x1: -1, y1: 6, x2: -1, y2: y1 + 0.6, color: C.gray, width: 1.6 },
                    { type: "seg", x1: 1, y1: 6, x2: 1, y2: y2 + 0.6, color: C.gray, width: 1.6 },
                    box(-1, y1 - 0.6, 1.2, 1.2, 0, "rgba(0,175,240,.28)", C.blue), box(1, y2 - 0.6, 1.2, 1.2, 0, "rgba(255,79,139,.25)", C.pink),
                    label(-1, y1, "m₁", C.blue), label(1, y2, "m₂", C.pink),
                    arrow(-1.9, y1, -1.9, y1 + T * sc, C.green, "T", { labelOffset: [-12, 0] }), arrow(-1.9, y1 - 0.6, -1.9, y1 - 0.6 - m1 * g * sc, C.purple, "m₁g", { labelOffset: [-20, 0] }),
                    arrow(1.9, y2, 1.9, y2 + T * sc, C.green, "T", { labelOffset: [12, 0] }), arrow(1.9, y2 - 0.6, 1.9, y2 - 0.6 - m2 * g * sc, C.purple, "m₂g", { labelOffset: [20, 0] }),
                ]);
                html = tex(`a = \\frac{m_2 - m_1}{m_1 + m_2}\\,g = \\frac{${N(m2)} - ${N(m1)}}{${N(m1 + m2)}}\\cdot ${N(g, 1)} = ${N(a)}\\ \\text{m/s}^2`) + "<br>" +
                    tex(`T = \\frac{2m_1m_2}{m_1 + m_2}\\,g = ${N(T)}\\ \\text{N}`) + "<br>" +
                    (Math.abs(a) < 1e-9 ? `<span class="good">Kütleler eşit: sistem dengede (ya da sabit hızla hareket eder).</span>` : `<span class="muted">${a > 0 ? "m₂ aşağı, m₁ yukarı" : "m₁ aşağı, m₂ yukarı"} ivmelenir. T, ağır kütlenin ağırlığından küçük, hafif kütleninkinden büyüktür.</span>`);
            } else {
                const c = Math.cos(rad(th)), s = Math.sin(rad(th)), L = 9;
                const Nf = m2 * g * c, D = m1 * g - m2 * g * s; // D > 0: m1 aşağı iner
                const fk = muk * Nf;
                if (Math.abs(D) <= fk + 1e-9) { a = 0; T = m1 * g; } else { a = (D - Math.sign(D) * fk) / (m1 + m2); T = m1 * (g - a); }
                const top = [L * c, L * s];
                plot.setView({ xmin: -1, xmax: L * c + 3.5, ymin: -2.5, ymax: L * s + 2 });
                const P0 = [top[0] * 0.5, top[1] * 0.5], n = [-s, c], P = [P0[0] + n[0] * 0.6, P0[1] + n[1] * 0.6];
                const hy = Math.max(-1.5, L * s * 0.45);
                const sc = 2.5 / Math.max(T, m1 * g, m2 * g);
                plot.setItems([
                    { type: "poly", pts: [[0, 0], [top[0], 0], top], fill: "rgba(143,169,186,.22)", color: C.gray },
                    { type: "seg", x1: -1, y1: 0, x2: L * c + 3.5, y2: 0, color: C.gray, width: 2 },
                    circle(top[0] + 0.35, top[1] + 0.35, 0.5, C.gray, { width: 3 }),
                    { type: "seg", x1: P[0] + (c * 1), y1: P[1] + s * 1, x2: top[0] + 0.35 - 0.5 * s, y2: top[1] + 0.35 + 0.5 * c, color: C.gray, width: 1.6 },
                    { type: "seg", x1: top[0] + 0.85, y1: top[1] + 0.35, x2: top[0] + 0.85, y2: hy + 0.6, color: C.gray, width: 1.6 },
                    box(P0[0], P0[1], 2, 1.2, rad(th), "rgba(255,79,139,.25)", C.pink), label(P[0], P[1], "m₂", C.pink),
                    box(top[0] + 0.85, hy - 0.6, 1.2, 1.2, 0, "rgba(0,175,240,.28)", C.blue), label(top[0] + 0.85, hy, "m₁", C.blue),
                    arrow(P[0], P[1], P[0] + c * T * sc, P[1] + s * T * sc, C.green, "T", { labelOffset: [-6, -12] }),
                    arrow(P[0], P[1], P[0], P[1] - m2 * g * sc, C.purple, "m₂g", { labelOffset: [18, 0] }),
                    arrow(top[0] + 1.8, hy, top[0] + 1.8, hy + T * sc, C.green, "T", { labelOffset: [12, 0] }),
                    arrow(top[0] + 1.8, hy - 0.6, top[0] + 1.8, hy - 0.6 - m1 * g * sc, C.purple, "m₁g", { labelOffset: [20, 0] }),
                    label(top[0] - 1.2, 0.4, `${th}°`, C.gray),
                ]);
                html = tex(`m_1g = ${N(m1 * g)}\\ \\text{N},\\quad m_2g\\sin\\theta = ${N(m2 * g * s)}\\ \\text{N}${muk ? `,\\quad f_k = \\mu_k m_2g\\cos\\theta = ${N(fk)}\\ \\text{N}` : ""}`) + "<br>";
                if (a === 0) html += `<span class="good">Sürtünme hareketi engelliyor ya da kuvvetler dengede: a = 0, T = m₁g = ${fmt(T, 2)} N.</span>`;
                else html += tex(`a = \\frac{m_1g - m_2g\\sin\\theta ${muk ? (D > 0 ? "- f_k" : "+ f_k") : ""}}{m_1 + m_2} = ${N(a)}\\ \\text{m/s}^2`) + "<br>" +
                    tex(`T = m_1(g - a) = ${N(T)}\\ \\text{N}`) + `<br><span class="muted">${a > 0 ? "m₁ aşağı iner, m₂ eğim boyunca yukarı çıkar." : "m₂ eğim boyunca aşağı kayar, m₁ yukarı çıkar."}</span>`;
            }
            readout.innerHTML = html;
        }
        render();
    };

    /* ======================= Bölüm 5: Asansörde tartı ======================= */
    W.elevator = function (root, o) {
        let m = opt(o.m, 5), a = opt(o.a, 2), g = opt(o.g, 9.8);
        const plot = makePlot(root, { height: 280, equal: true, trace: false, zoom: false, view: { xmin: -4, xmax: 4, ymin: -0.5, ymax: 7 } });
        const ctrls = controls(root);
        slider(ctrls, { label: "Kütle m (kg)", min: 1, max: 20, step: 0.5, value: m }, (v) => { m = v; render(); });
        slider(ctrls, { label: "Asansörün ivmesi a (m/s², yukarı +)", min: -9.8, max: 9.8, step: 0.2, value: a, format: (v) => fmt(v, 1) }, (v) => { a = v; render(); });
        const readout = readoutEl(root);
        function render() {
            const T = m * (g + a), sc = 2.2 / Math.max(m * g, Math.abs(T), 1);
            plot.setItems([
                { type: "poly", pts: [[-2.5, 0], [2.5, 0], [2.5, 6.5], [-2.5, 6.5]], fill: "rgba(143,169,186,.12)", color: C.gray },
                { type: "seg", x1: 0, y1: 6.5, x2: 0, y2: 5.4, color: C.gray, width: 2 },
                { type: "poly", pts: [[-0.4, 5.4], [0.4, 5.4], [0.4, 4.4], [-0.4, 4.4]], fill: "rgba(240,140,0,.25)", color: C.orange },
                label(0, 4.9, fmt(T / g, 2) + " kg", C.orange, { font: "700 11px Inter, sans-serif" }),
                { type: "seg", x1: 0, y1: 4.4, x2: 0, y2: 3.6, color: C.gray, width: 1.6 },
                box(0, 2.6, 1.4, 1, 0, "rgba(0,175,240,.28)", C.blue),
                arrow(0.9, 3.1, 0.9, 3.1 + Math.max(0, T) * sc, C.green, "T", { labelOffset: [12, 0] }),
                arrow(-0.9, 3.1, -0.9, 3.1 - m * g * sc, C.purple, "mg", { labelOffset: [-16, 0] }),
                Math.abs(a) > 1e-9 ? arrow(3.2, 3, 3.2, 3 + Math.sign(a) * 1.5, C.orange, "a", { labelOffset: [12, 0] }) : null,
            ].filter(Boolean));
            let html = tex(`\\sum F_y = T - mg = ma \\;\\Rightarrow\\; T = m(g + a) = ${N(m)}(${N(g, 1)} ${a < 0 ? "-" : "+"} ${N(Math.abs(a), 1)}) = ${N(T)}\\ \\text{N}`) + "<br>";
            html += `Tartının gösterdiği “kütle”: <b>${fmt(T / g, 2)} kg</b> (gerçek kütle ${fmt(m, 2)} kg) → `;
            html += Math.abs(a) < 1e-9 ? `<span class="good">a = 0: gerçek ağırlık ölçülür (durgun ya da sabit hızlı asansör).</span>`
                : a > 0 ? `<span class="bad">Yukarı ivmelenme: cisim olduğundan ağır görünür.</span>`
                : a <= -g + 1e-9 ? `<span class="bad">Serbest düşme: tartı sıfır gösterir (ağırlıksızlık)!</span>`
                : `<span class="bad">Aşağı ivmelenme: cisim olduğundan hafif görünür.</span>`;
            readout.innerHTML = html;
        }
        render();
    };

    /* ======================= Bölüm 6: Statik → kinetik sürtünme ======================= */
    W.frictionPull = function (root, o) {
        let m = opt(o.m, 10), mus = opt(o.mus, 0.5), muk = opt(o.muk, 0.3), F = opt(o.F, 20), g = opt(o.g, 9.8);
        const scene = makePlot(root, { height: 130, equal: true, trace: false, zoom: false, view: { xmin: -6, xmax: 6, ymin: -0.6, ymax: 2.4 } });
        const plot = makePlot(root, { height: 230, trace: false });
        plot.canvas.parentElement.style.marginTop = "10px";
        const ctrls = controls(root);
        slider(ctrls, { label: "Uygulanan kuvvet F (N)", min: 0, max: 100, step: 0.5, value: F }, (v) => { F = v; render(); });
        slider(ctrls, { label: "Kütle m (kg)", min: 1, max: 15, step: 0.5, value: m }, (v) => { m = v; render(); });
        slider(ctrls, { label: "μₛ", min: 0.05, max: 1, step: 0.01, value: mus, format: (v) => fmt(v, 2) }, (v) => { mus = Math.max(v, muk); render(); });
        slider(ctrls, { label: "μₖ", min: 0.02, max: 1, step: 0.01, value: muk, format: (v) => fmt(v, 2) }, (v) => { muk = Math.min(v, mus); render(); });
        const readout = readoutEl(root);
        function render() {
            const Nf = m * g, fsm = mus * Nf, fk = muk * Nf;
            const moving = F > fsm, f = moving ? fk : F, a = moving ? (F - fk) / m : 0;
            const sc = 3 / Math.max(F, fsm, 1);
            scene.setItems([
                { type: "seg", x1: -6, y1: 0, x2: 6, y2: 0, color: C.gray, width: 2 },
                box(0, 0, 2, 1.2, 0, moving ? "rgba(255,79,139,.25)" : "rgba(0,175,240,.28)", moving ? C.pink : C.blue),
                arrow(1, 0.6, 1 + F * sc, 0.6, C.green, "F", { labelOffset: [0, -12] }),
                arrow(-1, 0.15, -1 - f * sc, 0.15, C.red, moving ? "fₖ" : "fₛ", { labelOffset: [0, 12] }),
                moving ? arrow(-0.8, 1.8, 0.8, 1.8, C.orange, "a", { width: 2 }) : null,
            ].filter(Boolean));
            const top = Math.max(100, fsm * 1.3);
            plot.setView({ xmin: -4, xmax: 104, ymin: -top * 0.06, ymax: top * 0.9 });
            plot.setItems([
                { type: "seg", x1: 0, y1: 0, x2: Math.min(fsm, 100), y2: Math.min(fsm, 100), color: C.blue, width: 3 },
                { type: "seg", x1: fsm, y1: fsm, x2: fsm, y2: fk, color: C.gray, width: 1.4, dash: [5, 4], hidden: fsm > 100 },
                { type: "seg", x1: fsm, y1: fk, x2: 104, y2: fk, color: C.pink, width: 3, hidden: fsm > 100 },
                { type: "hline", y: fsm, color: C.blue, width: 1, alpha: 0.5, label: `fₛ,max = ${fmt(fsm, 1)} N` },
                { type: "point", x: F, y: f, color: moving ? C.pink : C.blue, r: 6 },
                label(103, -top * 0.04, "F (N)", C.gray, { align: "right", baseline: "bottom" }),
                label(-3, top * 0.88, "  f (N)", C.gray, { align: "left", baseline: "top" }),
            ]);
            let html = tex(`N = mg = ${N(Nf)}\\ \\text{N},\\quad f_{s,max} = \\mu_sN = ${N(fsm)}\\ \\text{N},\\quad f_k = \\mu_kN = ${N(fk)}\\ \\text{N}`) + "<br>";
            html += moving ? `<span class="bad">F > fₛ,max: blok kayıyor.</span> ` + tex(`a = \\frac{F - f_k}{m} = ${N(a)}\\ \\text{m/s}^2`)
                : `<span class="good">Blok duruyor:</span> statik sürtünme tam olarak F'yi dengeliyor, ` + tex(`f_s = F = ${N(F)}\\ \\text{N}`);
            readout.innerHTML = html;
        }
        render();
    };

    /* ======================= Bölüm 6: Eğimli viraj ======================= */
    W.bankedCurve = function (root, o) {
        let Rr = opt(o.R, 50), v = opt(o.v, 13.4), th = opt(o.th, 20), mus = opt(o.mus, 0), g = opt(o.g, 9.8);
        const plot = makePlot(root, { height: 260, equal: true, trace: false, zoom: false, view: { xmin: -6, xmax: 6, ymin: -1.5, ymax: 5 } });
        const ctrls = controls(root);
        slider(ctrls, { label: "Viraj yarıçapı R (m)", min: 10, max: 200, step: 1, value: Rr }, (x) => { Rr = x; render(); });
        slider(ctrls, { label: "Hız v (m/s)", min: 0, max: 50, step: 0.1, value: v, format: (x) => fmt(x, 1) }, (x) => { v = x; render(); });
        slider(ctrls, { label: "Yol eğimi θ (°)", min: 0, max: 45, step: 0.5, value: th, format: (x) => fmt(x, 1) + "°" }, (x) => { th = x; render(); });
        slider(ctrls, { label: "Statik sürtünme μₛ", min: 0, max: 1, step: 0.01, value: mus, format: (x) => fmt(x, 2) }, (x) => { mus = x; render(); });
        const readout = readoutEl(root);
        function render() {
            const c = Math.cos(rad(th)), s = Math.sin(rad(th)), ac = (v * v) / Rr;
            const Nn = g * c + ac * s, f = ac * c - g * s; // birim kütle için; f > 0: eğim boyunca aşağı (merkeze) doğru
            const ok = Math.abs(f) <= mus * Nn + 1e-9;
            const v0 = Math.sqrt(g * Rr * Math.tan(rad(th)));
            const vmin2 = (g * Rr * (s - mus * c)) / (c + mus * s), den = c - mus * s;
            const vmin = vmin2 > 0 ? Math.sqrt(vmin2) : 0, vmax = den > 1e-9 ? Math.sqrt((g * Rr * (s + mus * c)) / den) : Infinity;
            // Kesit: merkez solda; yol sağa doğru yükselir
            const P = [0, 0.5], u = [c, s], n = [-s, c], bh = 1;
            const Q = [P[0] + n[0] * bh / 2, P[1] + n[1] * bh / 2];
            const forces = [
                { v: [0, -g], color: C.purple, label: "mg", off: [16, 0] },
                { v: [n[0] * Nn, n[1] * Nn], color: C.blue, label: "N", off: [-12, -6] },
            ];
            if (Math.abs(f) > 1e-6) forces.push({ v: [-u[0] * f, -u[1] * f], color: ok ? C.red : C.gray, label: "fₛ", off: [0, 14] });
            plot.setItems([
                { type: "seg", x1: -5 * c, y1: 0.5 - 5 * s, x2: 5 * c, y2: 0.5 + 5 * s, color: C.gray, width: 4 },
                box(P[0], P[1], 2, bh, rad(th), ok ? "rgba(0,175,240,.28)" : "rgba(229,72,77,.25)", ok ? C.blue : C.red),
                ...forceArrows(Q, forces),
                arrow(-1.5, 4.2, -4.5, 4.2, C.orange, "merkeze", { width: 2, dash: [5, 4] }),
            ]);
            let html = tex(`\\text{Gereken merkezcil ivme } \\frac{v^2}{R} = ${N(ac)}\\ \\text{m/s}^2`) + "<br>";
            html += tex(`\\text{Sürtünmesiz ideal hız: } v_0 = \\sqrt{gR\\tan\\theta} = ${N(v0)}\\ \\text{m/s}`) + "<br>";
            html += Math.abs(f) < 1e-3 ? `<span class="good">Sürtünmeye hiç gerek yok: N'nin yatay bileşeni tek başına merkezcil kuvveti sağlıyor.</span>`
                : `Gereken sürtünme (kütle başına) <b>${fmt(Math.abs(f), 2)} N/kg</b>, ${f > 0 ? "eğim boyunca <b>aşağı</b> (araba dışa kaymak istiyor)" : "eğim boyunca <b>yukarı</b> (araba içe kaymak istiyor)"}; en fazla μₛN/m = ${fmt(mus * Nn, 2)} N/kg.`;
            html += `<br>Güvenli hız aralığı: <b>${fmt(vmin, 1)} m/s ≤ v ≤ ${isFinite(vmax) ? fmt(vmax, 1) + " m/s" : "∞"}</b> ` + (ok ? `<span class="good">Araç virajı alıyor.</span>` : `<span class="bad">Araç kayıyor!</span>`);
            readout.innerHTML = html;
        }
        render();
    };

    /* ======================= Bölüm 6: Düşey çemberde ip gerilmesi ======================= */
    W.verticalCircle = function (root, o) {
        let Rr = opt(o.R, 1), m = opt(o.m, 0.5), v = opt(o.v, 4), th = opt(o.th, 0), g = opt(o.g, 9.8);
        const plot = makePlot(root, { height: 300, equal: true, trace: false, zoom: false, view: { xmin: -2.2, xmax: 2.2, ymin: -2.2, ymax: 2.2 } });
        const ctrls = controls(root);
        slider(ctrls, { label: "İpin düşeyle açısı θ (°, alt nokta 0)", min: 0, max: 180, step: 1, value: th, format: (x) => x + "°" }, (x) => { th = x; render(); });
        slider(ctrls, { label: "O andaki hız v (m/s)", min: 0, max: 10, step: 0.1, value: v, format: (x) => fmt(x, 1) }, (x) => { v = x; render(); });
        slider(ctrls, { label: "Kütle m (kg)", min: 0.1, max: 3, step: 0.1, value: m, format: (x) => fmt(x, 1) }, (x) => { m = x; render(); });
        const readout = readoutEl(root);
        function render() {
            const r = 1.6, a = rad(th), P = [r * Math.sin(a), -r * Math.cos(a)];
            const T = m * ((v * v) / Rr + g * Math.cos(a)), at = g * Math.sin(a);
            const sc = 1.2 / Math.max(m * g, Math.abs(T), 1e-9);
            const inward = [-Math.sin(a), Math.cos(a)];
            plot.setItems([
                circle(0, 0, r, C.gray, { dash: [5, 5] }),
                { type: "point", x: 0, y: 0, color: C.gray, r: 3.5, label: "O", labelPos: "nw" },
                { type: "seg", x1: 0, y1: 0, x2: P[0], y2: P[1], color: T >= 0 ? C.gray : C.red, width: 1.6, dash: T >= 0 ? null : [4, 4] },
                arrow(P[0], P[1], P[0] + inward[0] * Math.max(0, T) * sc, P[1] + inward[1] * Math.max(0, T) * sc, C.green, "T", { labelOffset: [12, -8] }),
                arrow(P[0], P[1], P[0], P[1] - m * g * sc, C.purple, "mg", { labelOffset: [16, 0] }),
                { type: "point", x: P[0], y: P[1], color: C.blue, r: 8 },
            ]);
            const vmin = Math.sqrt(g * Rr);
            let html = tex(`\\sum F_r = T - mg\\cos\\theta = m\\frac{v^2}{R}`) + ` <span class="muted">(merkeze doğru pozitif; θ alt noktadan ölçülüyor)</span><br>`;
            html += tex(`T = m\\left(\\frac{v^2}{R} + g\\cos\\theta\\right) = ${N(m)}\\left(\\frac{${N(v)}^2}{${N(Rr)}} + ${N(g, 1)}\\cos ${th}^\\circ\\right) = ${N(T)}\\ \\text{N}`) + "<br>";
            html += tex(`a_t = g\\sin\\theta = ${N(at)}\\ \\text{m/s}^2,\\quad a_r = \\frac{v^2}{R} = ${N((v * v) / Rr)}\\ \\text{m/s}^2`) + "<br>";
            html += T < 0 ? `<span class="bad">T < 0 çıktı: ip gevşer, cisim çembersel yörüngeden çıkar!</span>` : th === 180 ? `Üst nokta: ${tex(`T = m(v^2/R - g)`)}; ipin gergin kalması için ${tex(`v \\ge \\sqrt{gR} = ${N(vmin)}`)} m/s.` : th === 0 ? `Alt nokta: ${tex(`T = m(v^2/R + g)`)}; gerilme en büyük burada.` : "";
            readout.innerHTML = html;
        }
        render();
    };

    /* ======================= Bölüm 7: Sabit kuvvetin işi ======================= */
    W.workForce = function (root, o) {
        let F = opt(o.F, 10), phi = opt(o.phi, 30), d = opt(o.d, 5);
        const plot = makePlot(root, { height: 220, equal: true, trace: false, zoom: false, view: { xmin: -1.5, xmax: 11.5, ymin: -1.5, ymax: 4.5 } });
        const ctrls = controls(root);
        slider(ctrls, { label: "Kuvvet F (N)", min: 0, max: 20, step: 0.5, value: F }, (v) => { F = v; render(); });
        slider(ctrls, { label: "Kuvvet ile yer değiştirme arasındaki açı φ (°)", min: 0, max: 180, step: 1, value: phi, format: (v) => v + "°" }, (v) => { phi = v; render(); });
        slider(ctrls, { label: "Yer değiştirme d (m)", min: 0, max: 8, step: 0.1, value: d }, (v) => { d = v; render(); });
        const readout = readoutEl(root);
        function render() {
            const c = Math.cos(rad(phi)), s = Math.sin(rad(phi)), k = 0.15, Wk = F * d * c;
            const P = [d + 1, 0.6];
            plot.setItems([
                { type: "seg", x1: -1.5, y1: 0, x2: 11.5, y2: 0, color: C.gray, width: 2 },
                box(1, 0, 1.6, 1.2, 0, "rgba(143,169,186,.15)", C.gray),
                box(d + 1, 0, 1.6, 1.2, 0, "rgba(0,175,240,.28)", C.blue),
                arrow(1, -0.8, d + 1, -0.8, C.pink, "d", { labelOffset: [0, 12], width: 2.4 }),
                arrow(P[0], P[1], P[0] + F * k * c * 1.8, P[1] + F * k * s * 1.8, C.green, "F", { labelOffset: [10, -10] }),
                arrow(P[0], P[1], P[0] + F * k * c * 1.8, P[1], C.orange, "F cos φ", { width: 2, dash: [5, 4], labelOffset: [0, 14] }),
            ]);
            let html = tex(`W = Fd\\cos\\varphi = ${N(F)}\\cdot ${N(d)}\\cdot\\cos ${phi}^\\circ = ${N(Wk)}\\ \\text{J}`) + "<br>";
            html += Math.abs(Wk) < 1e-9 ? (phi === 90 ? `<span class="muted">φ = 90°: kuvvet harekete dik, iş yapmaz.</span>` : "W = 0")
                : Wk > 0 ? `<span class="good">W > 0 (0 ≤ φ < 90°): kuvvet cisme enerji aktarıyor.</span>` : `<span class="bad">W < 0 (90° < φ ≤ 180°): kuvvet cisimden enerji alıyor.</span>`;
            html += `<br><span class="muted">Sadece yer değiştirme doğrultusundaki bileşen (turuncu, F cos φ) iş yapar.</span>`;
            readout.innerHTML = html;
        }
        render();
    };

    /* ======================= Bölüm 7: İş-kinetik enerji teoremi ======================= */
    function bars(plot, list, unit) {
        const max = Math.max(1, ...list.map((b) => Math.abs(b.v)));
        const items = [{ type: "hline", y: 0, color: C.gray, width: 1.4 }];
        list.forEach((b, i) => {
            const x = i * 2 + 1, h = (b.v / max) * 4;
            items.push({ type: "poly", pts: [[x - 0.6, 0], [x + 0.6, 0], [x + 0.6, h], [x - 0.6, h]], fill: b.color + "55", color: b.color });
            items.push(label(x, h + (h >= 0 ? 0.45 : -0.45), `${fmt(b.v, 2)}${unit === undefined ? " J" : unit}`, b.color));
            items.push(label(x, -4.6, b.label, C.gray, { font: "700 11px Inter, sans-serif" }));
        });
        plot.setView({ xmin: -0.2, xmax: list.length * 2 + 0.2, ymin: -5, ymax: 5 });
        plot.setItems(items);
    }

    W.workEnergy = function (root, o) {
        let m = opt(o.m, 6), F = opt(o.F, 12), muk = opt(o.muk, 0), d = opt(o.d, 3), v0 = opt(o.v0, 0), g = 9.8;
        const plot = makePlot(root, { height: 230, trace: false, zoom: false });
        const ctrls = controls(root);
        slider(ctrls, { label: "Kütle m (kg)", min: 1, max: 20, step: 0.5, value: m }, (v) => { m = v; render(); });
        slider(ctrls, { label: "Yatay kuvvet F (N)", min: 0, max: 50, step: 0.5, value: F }, (v) => { F = v; render(); });
        slider(ctrls, { label: "Kinetik sürtünme μₖ", min: 0, max: 0.6, step: 0.01, value: muk, format: (v) => fmt(v, 2) }, (v) => { muk = v; render(); });
        slider(ctrls, { label: "Yol d (m)", min: 0, max: 10, step: 0.1, value: d }, (v) => { d = v; render(); });
        slider(ctrls, { label: "İlk hız vᵢ (m/s)", min: 0, max: 10, step: 0.1, value: v0 }, (v) => { v0 = v; render(); });
        const readout = readoutEl(root);
        function render() {
            const WF = F * d, Wf = -muk * m * g * d, Wn = WF + Wf, Ki = 0.5 * m * v0 * v0, Ks = Ki + Wn;
            bars(plot, [
                { label: "W (F)", v: WF, color: C.green }, { label: "W (sürt.)", v: Wf, color: C.red }, { label: "W net", v: Wn, color: C.purple },
                { label: "Kᵢ", v: Ki, color: C.blue }, { label: "Kₛ", v: Math.max(0, Ks), color: C.pink },
            ]);
            let html = tex(`W_{net} = W_F + W_f = ${N(WF)} + (${N(Wf)}) = ${N(Wn)}\\ \\text{J}`) + "<br>";
            if (Ks < 0) html += `<span class="bad">Kₛ negatif çıkıyor: cisim ${fmt(d, 1)} m'ye varmadan durur (sürtünme bütün enerjiyi tüketir).</span>`;
            else html += tex(`K_s = K_i + W_{net} = ${N(Ki)} + ${paren(Wn)} = ${N(Ks)}\\ \\text{J} \\Rightarrow v_s = \\sqrt{\\frac{2K_s}{m}} = ${N(Math.sqrt((2 * Ks) / m))}\\ \\text{m/s}`);
            readout.innerHTML = html;
        }
        render();
    };

    /* ======================= Bölüm 7: Değişken kuvvetin işi (eğri altındaki alan) ======================= */
    const WORK_PRESETS = {
        ucgen: { label: "Üçgenler (ders notu)", f: (x) => (x <= 4 ? 1.5 * x : x <= 8 ? 6 - 1.5 * (x - 4) : x <= 10 ? -1.5 * (x - 8) : -3 + 1.5 * (x - 10)), xmin: 0, xmax: 12, a: 0, b: 12, tex: "F(x)\\ \\text{(grafik)}" },
        dogru: { label: "F = 8x − 16", f: (x) => 8 * x - 16, xmin: 0, xmax: 4, a: 0, b: 3, tex: "F(x) = 8x - 16", anti: (x) => 4 * x * x - 16 * x },
        yay: { label: "Yay: F = −kx", f: null, xmin: -0.3, xmax: 0.3, a: 0, b: 0.2, tex: "F(x) = -kx", spring: true },
    };
    W.workArea = function (root, o) {
        const keys = o.presets || Object.keys(WORK_PRESETS);
        let key = keys[0], k = opt(o.k, 100), a, b;
        const pick = () => { const p = WORK_PRESETS[key]; a = opt(o.a, p.a); b = opt(o.b, p.b); };
        pick();
        if (keys.length > 1) chips(root, keys.map((x) => WORK_PRESETS[x].label), 0, (i) => { key = keys[i]; o.a = o.b = undefined; pick(); rebuild(); });
        const plot = makePlot(root, { height: 260, trace: true });
        plot.canvas.parentElement.style.marginTop = "10px";
        const ctrls = controls(root);
        let sa, sb, sk;
        const readout = readoutEl(root);
        function rebuild() {
            const p = WORK_PRESETS[key];
            ctrls.innerHTML = "";
            const st = (p.xmax - p.xmin) / 120;
            sa = slider(ctrls, { label: "Başlangıç xᵢ (m)", min: p.xmin, max: p.xmax, step: st, value: a, format: (v) => fmt(v, 2) }, (v) => { a = v; render(); });
            sb = slider(ctrls, { label: "Bitiş xₛ (m)", min: p.xmin, max: p.xmax, step: st, value: b, format: (v) => fmt(v, 2) }, (v) => { b = v; render(); });
            if (p.spring) sk = slider(ctrls, { label: "Yay sabiti k (N/m)", min: 10, max: 500, step: 10, value: k, format: (v) => v }, (v) => { k = v; render(); });
            render();
        }
        function render() {
            const p = WORK_PRESETS[key], f = p.spring ? (x) => -k * x : p.f;
            let lo = Infinity, hi = -Infinity, Wk = 0;
            for (let i = 0; i <= 200; i++) { const y = f(p.xmin + ((p.xmax - p.xmin) * i) / 200); lo = Math.min(lo, y); hi = Math.max(hi, y); }
            lo = Math.min(lo, 0); hi = Math.max(hi, 0);
            const pad = (hi - lo) * 0.15, w = p.xmax - p.xmin;
            plot.setView({ xmin: p.xmin - w * 0.05, xmax: p.xmax + w * 0.05, ymin: lo - pad, ymax: hi + pad });
            const n = 200, items = [];
            const pos = [[a, 0]], neg = [[a, 0]];
            for (let i = 0; i <= n; i++) {
                const x = a + ((b - a) * i) / n, y = f(x);
                pos.push([x, Math.max(0, y)]); neg.push([x, Math.min(0, y)]);
                if (i < n) { const x2 = a + ((b - a) * (i + 1)) / n; Wk += ((f(x) + f(x2)) / 2) * (x2 - x); }
            }
            pos.push([b, 0]); neg.push([b, 0]);
            const sgn = b >= a ? 1 : -1;
            items.push({ type: "poly", pts: pos, fill: sgn > 0 ? "rgba(31,169,87,.22)" : "rgba(229,72,77,.2)" });
            items.push({ type: "poly", pts: neg, fill: sgn > 0 ? "rgba(229,72,77,.2)" : "rgba(31,169,87,.22)" });
            items.push({ type: "fn", f, color: C.blue, width: 3, xmin: p.xmin, xmax: p.xmax });
            items.push({ type: "vline", x: a, color: C.gray, width: 1.2, alpha: 0.7, label: "xᵢ" }, { type: "vline", x: b, color: C.gray, width: 1.2, alpha: 0.7, label: "xₛ" });
            items.push(label(plot.view.xmax, plot.view.ymin, "x (m) ", C.gray, { align: "right", baseline: "bottom" }), label(plot.view.xmin, plot.view.ymax, "  F (N)", C.gray, { align: "left", baseline: "top" }));
            plot.setItems(items);
            let html = tex(`W = \\int_{x_i}^{x_s} F(x)\\,dx,\\quad ${p.tex}`) + "<br>";
            if (p.spring) html += tex(`W_{yay} = \\tfrac12kx_i^2 - \\tfrac12kx_s^2 = \\tfrac12(${N(k, 0)})(${N(a, 3)})^2 - \\tfrac12(${N(k, 0)})(${N(b, 3)})^2 = ${N(0.5 * k * (a * a - b * b), 3)}\\ \\text{J}`);
            else if (p.anti) html += tex(`W = \\left[4x^2 - 16x\\right]_{${N(a)}}^{${N(b)}} = ${N(p.anti(b) - p.anti(a))}\\ \\text{J}`);
            else html += `Yeşil alanlar (+) ile kırmızı alanların (−) toplamı: ` + tex(`W \\approx ${N(Wk)}\\ \\text{J}`);
            html += `<br><span class="muted">Eksenin altında kalan alanlar negatif iş demektir.</span>`;
            readout.innerHTML = html;
        }
        rebuild();
    };

    /* ======================= Bölüm 8: Sarkaçta enerji dönüşümü ======================= */
    W.pendulumEnergy = function (root, o) {
        let L = opt(o.L, 2), th0 = opt(o.th0, 50), m = opt(o.m, 1), g = 9.8, th = rad(opt(o.th0, 50)), w = 0;
        const plot = makePlot(root, { height: 260, equal: true, trace: false, zoom: false, view: { xmin: -3.4, xmax: 3.4, ymin: -3.3, ymax: 0.6 } });
        const pb = makePlot(root, { height: 200, trace: false, zoom: false });
        pb.canvas.parentElement.style.marginTop = "10px";
        const ctrls = controls(root);
        slider(ctrls, { label: "Bırakılma açısı θ₀ (°)", min: 5, max: 90, step: 1, value: th0, format: (v) => v + "°" }, (v) => { th0 = v; th = rad(v); w = 0; render(); });
        slider(ctrls, { label: "İp uzunluğu L (m)", min: 0.5, max: 3, step: 0.1, value: L }, (v) => { L = v; render(); });
        slider(ctrls, { label: "Kütle m (kg)", min: 0.2, max: 5, step: 0.1, value: m }, (v) => { m = v; render(); });
        player(root, (dt) => {
            for (let i = 0; i < 10; i++) { const h = dt / 10; w += (-(g / L) * Math.sin(th)) * h; th += w * h; }
            // Sayısal kaymayı önlemek için enerjiyi koru
            const E = 1 - Math.cos(rad(th0)), u = 1 - Math.cos(th), v2 = Math.max(0, 2 * (g / L) * (E - u));
            w = Math.sign(w || -th) * Math.sqrt(v2);
            render();
        });
        const readout = readoutEl(root);
        function render() {
            const r = 3 * (L / 3), x = r * Math.sin(th), y = -r * Math.cos(th);
            const h = L * (1 - Math.cos(th)), H = L * (1 - Math.cos(rad(th0)));
            const U = m * g * h, E = m * g * H, K = Math.max(0, E - U), v = Math.sqrt((2 * K) / m);
            plot.setItems([
                { type: "seg", x1: -1, y1: 0, x2: 1, y2: 0, color: C.gray, width: 4 },
                { type: "param", x: (t) => r * Math.sin(t), y: (t) => -r * Math.cos(t), t0: -rad(th0), t1: rad(th0), color: C.gray, width: 1.4, dash: [4, 4], trace: false },
                { type: "hline", y: -r, color: C.gray, width: 1, alpha: 0.5, label: "U = 0" },
                { type: "seg", x1: 0, y1: 0, x2: x, y2: y, color: C.gray, width: 1.8 },
                { type: "point", x, y, color: C.blue, r: 9 },
            ]);
            bars(pb, [{ label: "K", v: K, color: C.green }, { label: "U", v: U, color: C.purple }, { label: "E = K + U", v: E, color: C.orange }]);
            readout.innerHTML = tex(`U = mgh = mgL(1 - \\cos\\theta) = ${N(U)}\\ \\text{J},\\quad K = E - U = ${N(K)}\\ \\text{J}`) + "<br>" +
                tex(`E_{mek} = mgL(1 - \\cos\\theta_0) = ${N(E)}\\ \\text{J}\\ (\\text{sabit}),\\quad v = ${N(v)}\\ \\text{m/s}`) + "<br>" +
                tex(`v_{alt} = \\sqrt{2gL(1 - \\cos\\theta_0)} = ${N(Math.sqrt(2 * g * H))}\\ \\text{m/s},\\quad T_{alt} = mg(3 - 2\\cos\\theta_0) = ${N(m * g * (3 - 2 * Math.cos(rad(th0))))}\\ \\text{N}`);
        }
        render();
    };

    /* ======================= Bölüm 8: Potansiyel enerji eğrisi ======================= */
    const U_PRESETS = [
        { label: "Örnek eğri", U: (x) => 6 * Math.exp(-1.2 * x) + 2.6 * Math.exp(-(((x - 4) / 0.9) ** 2)) - 2.2 * Math.exp(-(((x - 6.3) / 1.1) ** 2)) + 4 / (1 + Math.exp(-3 * (x - 8))) + 0.3, xmin: 0.2, xmax: 11, E: 3, unit: "J", xu: "m" },
        { label: "Yay: U = ½kx²", U: (x) => 0.5 * 2 * x * x, xmin: -3, xmax: 3, E: 4, unit: "J", xu: "m" },
        { label: "Lennard-Jones", U: (x) => 4 * 1.51 * (Math.pow(0.265 / x, 12) - Math.pow(0.265 / x, 6)), xmin: 0.25, xmax: 0.8, E: -0.6, unit: "×10⁻²² J", xu: "nm" },
    ];
    W.potentialCurve = function (root, o) {
        let pi = opt(o.preset, 0), E = U_PRESETS[pi].E, x = 0;
        chips(root, U_PRESETS.map((p) => p.label), pi, (i) => { pi = i; setup(); });
        const plot = makePlot(root, { height: 300, trace: false });
        plot.canvas.parentElement.style.marginTop = "10px";
        const ctrls = controls(root);
        let sE, sx;
        const readout = readoutEl(root);
        const d1 = (U, x) => (U(x + 1e-5) - U(x - 1e-5)) / 2e-5;
        function setup() {
            const p = U_PRESETS[pi];
            E = p.E; x = p.xmin + (p.xmax - p.xmin) * 0.45;
            let lo = Infinity, hi = -Infinity;
            for (let i = 0; i <= 300; i++) { const y = p.U(p.xmin + ((p.xmax - p.xmin) * i) / 300); if (isFinite(y)) { lo = Math.min(lo, y); hi = Math.max(hi, y); } }
            hi = Math.min(hi, lo + (pi === 2 ? 3 : 8));
            p.lo = lo; p.hi = hi;
            ctrls.innerHTML = "";
            sE = slider(ctrls, { label: `Mekanik enerji E (${p.unit})`, min: Math.floor(lo * 10) / 10, max: Math.ceil(hi * 10) / 10, step: 0.05, value: E, format: (v) => fmt(v, 2) }, (v) => { E = v; render(); });
            sx = slider(ctrls, { label: `Konum x (${p.xu})`, min: p.xmin, max: p.xmax, step: (p.xmax - p.xmin) / 300, value: x, format: (v) => fmt(v, 3) }, (v) => { x = v; render(); });
            render();
        }
        function render() {
            const p = U_PRESETS[pi], w = p.xmax - p.xmin, pad = (p.hi - p.lo) * 0.12;
            plot.setView({ xmin: p.xmin - w * 0.03, xmax: p.xmax + w * 0.03, ymin: p.lo - pad, ymax: p.hi + pad });
            // İzinli bölgeler ve denge noktaları
            const n = 400, xs = [], items = [], turns = [], eq = [];
            for (let i = 0; i <= n; i++) xs.push(p.xmin + (w * i) / n);
            let seg = null;
            xs.forEach((t, i) => {
                const ok = p.U(t) <= E;
                if (ok && !seg) seg = [t, t];
                if (ok) seg[1] = t;
                if ((!ok || i === n) && seg) { items.push({ type: "shadeX", a: seg[0], b: seg[1] }); seg = null; }
                if (i > 0) {
                    const a = p.U(xs[i - 1]) - E, b = p.U(t) - E;
                    if (a * b < 0) turns.push(xs[i - 1] + (t - xs[i - 1]) * (a / (a - b)));
                    const da = d1(p.U, xs[i - 1]), db = d1(p.U, t);
                    if (da * db < 0) eq.push({ x: (xs[i - 1] + t) / 2, stable: da < 0 });
                }
            });
            items.push({ type: "fn", f: p.U, color: C.blue, width: 3, xmin: p.xmin, xmax: p.xmax });
            items.push({ type: "hline", y: E, color: C.orange, width: 2, label: `E = ${fmt(E, 2)}` });
            turns.forEach((t) => items.push({ type: "point", x: t, y: E, color: C.orange, r: 5, open: true }));
            eq.forEach((q) => items.push({ type: "point", x: q.x, y: p.U(q.x), color: q.stable ? C.green : C.red, r: 5, label: q.stable ? "kararlı" : "kararsız", labelPos: q.stable ? "se" : "ne" }));
            const U = p.U(x), K = E - U, F = -d1(p.U, x), span = p.hi - p.lo;
            items.push({ type: "vline", x, color: C.gray, width: 1, alpha: 0.6 });
            items.push({ type: "point", x, y: U, color: K >= 0 ? C.pink : C.gray, r: 7 });
            if (Math.abs(F) > 1e-6) items.push(arrow(x, U + span * 0.08, x + Math.sign(F) * w * 0.07, U + span * 0.08, C.purple, "F", { width: 2.4, labelOffset: [0, -10] }));
            items.push(label(plot.view.xmax, plot.view.ymin, `x (${p.xu}) `, C.gray, { align: "right", baseline: "bottom" }), label(plot.view.xmin, plot.view.ymax, `  U (${p.unit})`, C.gray, { align: "left", baseline: "top" }));
            plot.setItems(items);
            let html = tex(`U(x) = ${N(U, 3)},\\quad K = E - U = ${N(K, 3)},\\quad F = -\\frac{dU}{dx} = ${N(F, 3)}`) + "<br>";
            html += K >= 0 ? `<span class="good">K ≥ 0: bu konumda hareket izinli.</span>` : `<span class="bad">K < 0 olamaz: bu konum yasak bölge (U > E).</span>`;
            html += ` Kuvvet ${Math.abs(F) < 1e-6 ? "sıfır (denge)" : F > 0 ? "<b>+x</b> yönünde" : "<b>−x</b> yönünde"}.`;
            if (turns.length) html += `<br>Dönüm noktaları (E = U): ${turns.map((t) => `x ≈ ${fmt(t, 3)}`).join(", ")}`;
            html += `<br><span class="muted">Mavi gölge: izinli bölge (E ≥ U). Yeşil: kararlı denge (minimum), kırmızı: kararsız denge (maksimum).</span>`;
            readout.innerHTML = html;
        }
        setup();
    };

    /* ======================= Bölüm 9: Kütle merkezi ======================= */
    // vektor-araclari.js'deki sürükleme ile aynı mantık: en yakın tutamaç sürüklenir
    function draggable(plot, handles, onDrag, step) {
        const c = plot.canvas, s = step || 0.5;
        c.parentElement.classList.add("draggable");
        let key = null;
        c.addEventListener("pointerdown", (e) => {
            let best = null, bd = 28;
            handles().forEach((h) => {
                const d = Math.hypot(plot.X(h.x) - e.offsetX, plot.Y(h.y) - e.offsetY);
                if (d < bd) { bd = d; best = h.key; }
            });
            if (best === null) return;
            key = best;
            c.setPointerCapture(e.pointerId);
            e.preventDefault();
        });
        c.addEventListener("pointermove", (e) => {
            if (key === null) return;
            const v = plot.view;
            const x = Math.max(v.xmin, Math.min(v.xmax, plot.ix(e.offsetX)));
            const y = Math.max(v.ymin, Math.min(v.ymax, plot.iy(e.offsetY)));
            onDrag(key, Math.round(x / s) * s, Math.round(y / s) * s);
        });
        const end = () => { key = null; };
        c.addEventListener("pointerup", end);
        c.addEventListener("pointercancel", end);
    }

    W.centerOfMass = function (root, o) {
        const unit = o.unit || "m";
        const pts = (o.pts || [[1, 1, 0], [1, 2, 0], [2, 0, 2]]).map(([m, x, y]) => ({ m, x, y }));
        const L = o.range || 4;
        const wrap = root.appendChild(el(`<div class="table-wrap"></div>`));
        const plot = makePlot(root, { height: 300, equal: true, trace: false, zoom: false, view: { xmin: -L, xmax: L, ymin: -L, ymax: L } });
        plot.canvas.parentElement.style.marginTop = "12px";
        const readout = readoutEl(root);
        function build() {
            wrap.innerHTML = `<table class="vtable"><thead><tr><th>Parçacık</th><th>m (kg)</th><th>x (${unit})</th><th>y (${unit})</th></tr></thead><tbody>${pts.map((p, i) => `<tr data-i="${i}">
                <td><b style="color:${Plot.PALETTE[i % Plot.PALETTE.length]}">m${"₁₂₃₄"[i]}</b></td>
                <td><input class="text-input" type="number" step="any" data-k="m" value="${p.m}"></td>
                <td><input class="text-input" type="number" step="any" data-k="x" value="${p.x}"></td>
                <td><input class="text-input" type="number" step="any" data-k="y" value="${p.y}"></td></tr>`).join("")}</tbody></table>`;
            wrap.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", () => {
                const v = Number(inp.value), bad = inp.value.trim() === "" || !isFinite(v) || (inp.dataset.k === "m" && v <= 0);
                inp.classList.toggle("err", bad);
                if (bad) return;
                pts[Number(inp.closest("tr").dataset.i)][inp.dataset.k] = v;
                render();
            }));
        }
        draggable(plot, () => pts.map((p, i) => ({ key: i, x: p.x, y: p.y })), (i, x, y) => {
            pts[i].x = x; pts[i].y = y;
            const row = wrap.querySelector(`tr[data-i="${i}"]`);
            row.querySelector('[data-k="x"]').value = x; row.querySelector('[data-k="y"]').value = y;
            render();
        }, o.step || 0.5);
        function render() {
            const M = pts.reduce((s, p) => s + p.m, 0);
            const xc = pts.reduce((s, p) => s + p.m * p.x, 0) / M, yc = pts.reduce((s, p) => s + p.m * p.y, 0) / M;
            const mmax = Math.max(...pts.map((p) => p.m));
            plot.setItems([
                ...pts.map((p, i) => ({ type: "seg", x1: p.x, y1: p.y, x2: xc, y2: yc, color: C.gray, width: 1, dash: [3, 4], alpha: 0.6 })),
                ...pts.map((p, i) => ({ type: "point", x: p.x, y: p.y, color: Plot.PALETTE[i % Plot.PALETTE.length], r: 5 + 7 * Math.sqrt(p.m / mmax), label: `m${"₁₂₃₄"[i]}` })),
                { type: "point", x: xc, y: yc, color: C.red, r: 6, open: true, label: "KM", labelPos: "se" },
            ]);
            readout.innerHTML = tex(`x_{km} = \\frac{\\sum m_ix_i}{M} = \\frac{${pts.map((p) => `(${N(p.m)})(${N(p.x)})`).join(" + ")}}{${N(M)}} = ${N(xc, 3)}\\ \\text{${unit}}`) + "<br>" +
                tex(`y_{km} = \\frac{\\sum m_iy_i}{M} = \\frac{${pts.map((p) => `(${N(p.m)})(${N(p.y)})`).join(" + ")}}{${N(M)}} = ${N(yc, 3)}\\ \\text{${unit}}`) + "<br>" +
                `<span class="muted">Noktaları sürükleyebilir veya tabloya değer yazabilirsin. KM ağır kütleye daha yakındır.</span>`;
        }
        build(); render();
    };

    /* ======================= Bölüm 9: Bir boyutta çarpışma ======================= */
    W.collision1D = function (root, o) {
        let m1 = opt(o.m1, 0.5), m2 = opt(o.m2, 0.3), v1 = opt(o.v1, 2), v2 = opt(o.v2, -2), e = opt(o.e, 1), t = 0;
        const modes = ["Esnek (e = 1)", "Tamamen esnek olmayan (e = 0)", "Kısmen esnek"];
        let mode = e === 1 ? 0 : e === 0 ? 1 : 2;
        chips(root, modes, mode, (i) => { mode = i; e = i === 0 ? 1 : i === 1 ? 0 : 0.5; se.node.hidden = i !== 2; se.set(e); t = 0; render(); });
        const plot = makePlot(root, { height: 150, trace: false, zoom: false, view: { xmin: -10, xmax: 10, ymin: -1, ymax: 2.5 } });
        plot.canvas.parentElement.style.marginTop = "10px";
        const pb = makePlot(root, { height: 200, trace: false, zoom: false });
        pb.canvas.parentElement.style.marginTop = "10px";
        const ctrls = controls(root);
        slider(ctrls, { label: "m₁ (kg)", min: 0.1, max: 5, step: 0.1, value: m1, format: (v) => fmt(v, 1) }, (v) => { m1 = v; t = 0; render(); });
        slider(ctrls, { label: "m₂ (kg)", min: 0.1, max: 5, step: 0.1, value: m2, format: (v) => fmt(v, 1) }, (v) => { m2 = v; t = 0; render(); });
        slider(ctrls, { label: "v₁ᵢ (m/s)", min: -5, max: 5, step: 0.1, value: v1, format: (v) => fmt(v, 1) }, (v) => { v1 = v; t = 0; render(); });
        slider(ctrls, { label: "v₂ᵢ (m/s)", min: -5, max: 5, step: 0.1, value: v2, format: (v) => fmt(v, 1) }, (v) => { v2 = v; t = 0; render(); });
        const se = slider(ctrls, { label: "Esneklik katsayısı e", min: 0, max: 1, step: 0.05, value: e, format: (v) => fmt(v, 2) }, (v) => { e = v; render(); });
        se.node.hidden = mode !== 2;
        player(root, (dt) => { if (t >= 8) t = 0; t += dt; render(); return t < 8; }, "Çarpıştır");
        const readout = readoutEl(root);
        function render() {
            const M = m1 + m2, P = m1 * v1 + m2 * v2;
            const v1s = (P - m2 * e * (v1 - v2)) / M, v2s = (P + m1 * e * (v1 - v2)) / M;
            const x10 = -4, x20 = 4, w1 = 0.6 + 0.5 * Math.sqrt(m1), w2 = 0.6 + 0.5 * Math.sqrt(m2);
            const gap = x20 - x10 - (w1 + w2) / 2, rel = v1 - v2;
            const tc = rel > 1e-9 ? gap / rel : Infinity;
            const pos = (x0, v, vs) => (t <= tc ? x0 + v * t : x0 + v * tc + vs * (t - tc));
            const x1 = pos(x10, v1, v1s), x2 = pos(x20, v2, v2s), after = t > tc;
            plot.setItems([
                { type: "seg", x1: -10, y1: 0, x2: 10, y2: 0, color: C.gray, width: 2 },
                box(x1, 0, w1, w1, 0, "rgba(0,175,240,.3)", C.blue), box(x2, 0, w2, w2, 0, "rgba(255,79,139,.28)", C.pink),
                label(x1, w1 / 2, "m₁", C.blue), label(x2, w2 / 2, "m₂", C.pink),
                arrow(x1, w1 + 0.4, x1 + (after ? v1s : v1) * 0.5, w1 + 0.4, C.blue, "", { width: 2.4 }),
                arrow(x2, w2 + 0.4, x2 + (after ? v2s : v2) * 0.5, w2 + 0.4, C.pink, "", { width: 2.4 }),
            ]);
            const Ki = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2, Ks = 0.5 * m1 * v1s * v1s + 0.5 * m2 * v2s * v2s;
            bars(pb, [{ label: "pᵢ", v: P, color: C.green }, { label: "pₛ", v: P, color: C.green }, { label: "Kᵢ", v: Ki, color: C.orange }, { label: "Kₛ", v: Ks, color: C.orange }], "");
            let html = tex(`m_1v_{1i} + m_2v_{2i} = ${N(m1)}(${N(v1)}) + ${N(m2)}(${N(v2)}) = ${N(P)}\\ \\text{kg}\\cdot\\text{m/s}`) + "<br>";
            html += tex(`v_{1s} = ${N(v1s)}\\ \\text{m/s},\\quad v_{2s} = ${N(v2s)}\\ \\text{m/s}`) + (mode === 1 ? " (birlikte: " + tex(`V = \\frac{m_1v_{1i} + m_2v_{2i}}{m_1 + m_2}`) + ")" : "") + "<br>";
            html += tex(`K_i = ${N(Ki, 3)}\\ \\text{J},\\quad K_s = ${N(Ks, 3)}\\ \\text{J},\\quad \\Delta K = ${N(Ks - Ki, 3)}\\ \\text{J}`);
            if (rel <= 1e-9) html += `<br><span class="bad">Cisimler birbirine yaklaşmıyor: çarpışma olmaz.</span>`;
            else html += `<br><span class="muted">Momentum (yeşil) her çarpışmada korunur; kinetik enerji (turuncu) sadece esnek çarpışmada korunur.</span>`;
            readout.innerHTML = html;
        }
        render();
    };

    /* ======================= Bölüm 9: İtme ======================= */
    W.impulse = function (root, o) {
        let m = opt(o.m, 0.4), vi = opt(o.vi, -30), vs = opt(o.vs, 20), dt = opt(o.dt, 10);
        const plot = makePlot(root, { height: 230, trace: true });
        const ctrls = controls(root);
        slider(ctrls, { label: "Kütle m (kg)", min: 0.05, max: 2, step: 0.05, value: m, format: (v) => fmt(v, 2) }, (v) => { m = v; render(); });
        slider(ctrls, { label: "İlk hız vᵢ (m/s)", min: -40, max: 40, step: 1, value: vi }, (v) => { vi = v; render(); });
        slider(ctrls, { label: "Son hız vₛ (m/s)", min: -40, max: 40, step: 1, value: vs }, (v) => { vs = v; render(); });
        slider(ctrls, { label: "Temas süresi Δt (ms)", min: 1, max: 50, step: 1, value: dt }, (v) => { dt = v; render(); });
        const readout = readoutEl(root);
        function render() {
            const J = m * (vs - vi), Fa = J / (dt / 1000), Fp = 2 * Fa; // üçgen darbe: tepe = 2 × ortalama
            const f = (t) => (t < 0 || t > dt ? 0 : t < dt / 2 ? (Fp * t) / (dt / 2) : Fp * (1 - (t - dt / 2) / (dt / 2)));
            const top = Math.max(Math.abs(Fp), 1);
            plot.setView({ xmin: -dt * 0.15, xmax: dt * 1.15, ymin: Math.min(0, Fp) - top * 0.15, ymax: Math.max(0, Fp) + top * 0.15 });
            plot.setItems([
                { type: "poly", pts: [[0, 0], [dt / 2, Fp], [dt, 0]], fill: "rgba(0,175,240,.18)" },
                { type: "poly", pts: [[0, 0], [0, Fa], [dt, Fa], [dt, 0]], fill: "rgba(240,140,0,.12)", color: C.orange },
                { type: "fn", f, color: C.blue, width: 3, xmin: -dt * 0.15, xmax: dt * 1.15 },
                { type: "hline", y: Fa, color: C.orange, width: 1.4, dash: [5, 4], label: `F_ort = ${fmt(Fa, 1)} N` },
                label(plot.view.xmax, plot.view.ymin, "t (ms) ", C.gray, { align: "right", baseline: "bottom" }), label(plot.view.xmin, plot.view.ymax, "  F (N)", C.gray, { align: "left", baseline: "top" }),
            ]);
            readout.innerHTML = tex(`J = \\Delta p = m(v_s - v_i) = ${N(m)}(${N(vs)} - ${paren(vi)}) = ${N(J)}\\ \\text{kg}\\cdot\\text{m/s}`) + "<br>" +
                tex(`F_{ort} = \\frac{J}{\\Delta t} = \\frac{${N(J)}}{${N(dt / 1000, 3)}} = ${N(Fa)}\\ \\text{N}`) + "<br>" +
                `<span class="muted">Mavi eğrinin altındaki alan ile turuncu dikdörtgenin alanı aynıdır: ikisi de itmeyi (J) verir. Temas süresini uzatınca ortalama kuvvet azalır (hava yastığı fikri!).</span>`;
        }
        render();
    };

    /* ======================= Bölüm 9: Roket denklemi ======================= */
    W.rocket = function (root, o) {
        let u = opt(o.u, 2000), Mi = opt(o.Mi, 1000), Ms = opt(o.Ms, 400), R = opt(o.R, 10);
        const plot = makePlot(root, { height: 240, trace: true });
        const ctrls = controls(root);
        slider(ctrls, { label: "Bağıl gaz hızı v_bağıl (m/s)", min: 500, max: 4500, step: 50, value: u }, (v) => { u = v; render(); });
        slider(ctrls, { label: "İlk kütle Mᵢ (kg)", min: 100, max: 5000, step: 50, value: Mi }, (v) => { Mi = v; if (Ms > Mi) Ms = Mi; render(); });
        const sMs = slider(ctrls, { label: "Son kütle Mₛ (kg)", min: 10, max: 5000, step: 10, value: Ms }, (v) => { Ms = Math.min(v, Mi); render(); });
        slider(ctrls, { label: "Yakıt yakma hızı R (kg/s)", min: 1, max: 100, step: 1, value: R }, (v) => { R = v; render(); });
        const readout = readoutEl(root);
        function render() {
            sMs.set(Ms);
            const dv = u * Math.log(Mi / Ms), T = (Mi - Ms) / R;
            const V = (t) => (t < 0 ? 0 : u * Math.log(Mi / (Mi - R * Math.min(t, T))));
            plot.setView({ xmin: -T * 0.05 - 1e-3, xmax: T * 1.08 + 1e-3, ymin: -dv * 0.08 - 1, ymax: dv * 1.15 + 1 });
            plot.setItems([
                { type: "fn", f: V, color: C.blue, width: 3, xmin: 0, xmax: T },
                { type: "hline", y: dv, color: C.pink, width: 1.2, dash: [5, 4], label: `Δv = ${fmt(dv, 0)} m/s` },
                label(plot.view.xmax, plot.view.ymin, "t (s) ", C.gray, { align: "right", baseline: "bottom" }), label(plot.view.xmin, plot.view.ymax, "  v − vᵢ (m/s)", C.gray, { align: "left", baseline: "top" }),
            ]);
            readout.innerHTML = tex(`v_s - v_i = v_{bağıl}\\ln\\frac{M_i}{M_s} = ${N(u, 0)}\\ln\\frac{${N(Mi, 0)}}{${N(Ms, 0)}} = ${N(dv, 1)}\\ \\text{m/s}`) + "<br>" +
                tex(`\\text{İtme kuvveti } Rv_{bağıl} = ${N(R * u, 0)}\\ \\text{N},\\quad a_i = \\frac{Rv_{bağıl}}{M_i} = ${N((R * u) / Mi)},\\quad a_s = \\frac{Rv_{bağıl}}{M_s} = ${N((R * u) / Ms)}\\ \\text{m/s}^2`) + "<br>" +
                `<span class="muted">Kütle azaldıkça aynı itme kuvveti daha büyük ivme verir: eğri gittikçe dikleşir. Yanma süresi ${fmt(T, 1)} s.</span>`;
        }
        render();
    };

    // Vektörleri en büyüğü maxLen olacak şekilde ortak ölçekle çizer (sıfır olanlar gizlenir)
    const scaled = (list, maxLen) => {
        const max = Math.max(1e-9, ...list.map((f) => Math.abs(f.v)));
        return list.map((f) => ({ ...f, len: (f.v / max) * maxLen }));
    };

    /* ======================= Bölüm 10: Dönme kinematiği ======================= */
    W.rotationKinematics = function (root, o) {
        let w0 = opt(o.w0, 2), al = opt(o.al, 3.5), r = opt(o.r, 1), t = 0;
        const T = () => opt(o.T, 4), R0 = 1.6;
        const plot = makePlot(root, { height: 300, equal: true, trace: false, zoom: false, view: { xmin: -2.8, xmax: 2.8, ymin: -2.4, ymax: 2.4 } });
        const ctrls = controls(root);
        slider(ctrls, { label: "İlk açısal hız ω₀ (rad/s)", min: -5, max: 5, step: 0.1, value: w0, format: (v) => fmt(v, 1) }, (v) => { w0 = v; render(); });
        slider(ctrls, { label: "Açısal ivme α (rad/s²)", min: -4, max: 4, step: 0.1, value: al, format: (v) => fmt(v, 1) }, (v) => { al = v; render(); });
        slider(ctrls, { label: "Noktanın yarıçapı r (m)", min: 0.2, max: R0, step: 0.1, value: r, format: (v) => fmt(v, 1) }, (v) => { r = v; render(); });
        const st = slider(ctrls, { label: "Zaman t (s)", min: 0, max: T(), step: 0.01, value: 0, format: (v) => fmt(v, 2) }, (v) => { t = v; render(); });
        timePlayer(root, st, T);
        const readout = readoutEl(root);
        function render() {
            const th = w0 * t + 0.5 * al * t * t, w = w0 + al * t;
            const c = Math.cos(th), s = Math.sin(th), px = r * c, py = r * s;
            const v = w * r, at = al * r, ar = w * w * r;
            const [A, B, Cc] = scaled([{ v }, { v: at }, { v: ar }], 1.1);
            plot.setItems([
                { type: "poly", pts: Array.from({ length: 48 }, (_, i) => [R0 * Math.cos((i / 48) * 2 * Math.PI), R0 * Math.sin((i / 48) * 2 * Math.PI)]), fill: "rgba(0,175,240,.10)", color: C.blue },
                { type: "seg", x1: 0, y1: 0, x2: R0 + 0.5, y2: 0, color: C.gray, width: 1.2, dash: [5, 4] },
                { type: "seg", x1: 0, y1: 0, x2: R0 * c, y2: R0 * s, color: C.blue, width: 2.5 },
                { type: "param", x: (u) => 0.45 * Math.cos(u), y: (u) => 0.45 * Math.sin(u), t0: Math.min(0, th % (2 * Math.PI)), t1: Math.max(0, th % (2 * Math.PI)), color: C.orange, width: 2, trace: false },
                label(0.75 * Math.cos((th % (2 * Math.PI)) / 2), 0.75 * Math.sin((th % (2 * Math.PI)) / 2), "θ", C.orange),
                arrow(px, py, px - s * A.len, py + c * A.len, C.green, "v", { labelOffset: [10, -10] }),
                arrow(px, py, px - s * B.len, py + c * B.len, C.pink, "aₜ", { width: 2, dash: [4, 3], labelOffset: [-14, 12] }),
                arrow(px, py, px - c * Cc.len, py - s * Cc.len, C.purple, "aᵣ", { width: 2, labelOffset: [10, 12] }),
                { type: "point", x: px, y: py, color: C.red, r: 6, label: "P", labelPos: "ne" },
                { type: "point", x: 0, y: 0, color: C.gray, r: 3 },
            ]);
            readout.innerHTML = tex(`\\theta = \\omega_0t + \\tfrac12\\alpha t^2 = ${N(th)}\\ \\text{rad} \\;(${N(th / (2 * Math.PI))}\\ \\text{tur}),\\quad \\omega = \\omega_0 + \\alpha t = ${N(w)}\\ \\text{rad/s}`) + "<br>" +
                tex(`v = r\\omega = ${N(v)}\\ \\text{m/s},\\quad a_t = r\\alpha = ${N(at)}\\ \\text{m/s}^2,\\quad a_r = \\omega^2r = ${N(ar)}\\ \\text{m/s}^2`) + "<br>" +
                `<span class="muted">Diskteki her nokta aynı θ, ω ve α'ya sahiptir; ama çizgisel hız ve ivme r ile büyür. Merkezcil ivme (aᵣ) her zaman merkeze doğrudur.</span>`;
        }
        render();
    };

    /* ======================= Bölüm 10: Eylemsizlik momenti ======================= */
    const SHAPES = [
        { name: "Halka (merkez)", k: 1, tex: "MR^2" },
        { name: "Disk / silindir", k: 1 / 2, tex: "\\tfrac12MR^2" },
        { name: "Dolu küre", k: 2 / 5, tex: "\\tfrac25MR^2" },
        { name: "Küresel kabuk", k: 2 / 3, tex: "\\tfrac23MR^2" },
        { name: "Çubuk (merkez)", k: 1 / 12, tex: "\\tfrac1{12}ML^2", rod: true },
    ];
    W.inertia = function (root, o) {
        let si = opt(o.shape, 1), M = opt(o.M, 2), R = opt(o.R, 1), h = opt(o.h, 0);
        chips(root, SHAPES.map((s) => s.name), si, (i) => { si = i; render(); });
        const plot = makePlot(root, { height: 260, equal: true, trace: false, zoom: false, view: { xmin: -3, xmax: 3, ymin: -1.9, ymax: 1.9 } });
        plot.canvas.parentElement.style.marginTop = "10px";
        const pb = makePlot(root, { height: 180, trace: false, zoom: false });
        pb.canvas.parentElement.style.marginTop = "10px";
        const ctrls = controls(root);
        slider(ctrls, { label: "Kütle M (kg)", min: 0.5, max: 10, step: 0.5, value: M, format: (v) => fmt(v, 1) }, (v) => { M = v; render(); });
        slider(ctrls, { label: "Yarıçap R / uzunluk L (m)", min: 0.2, max: 2, step: 0.1, value: R, format: (v) => fmt(v, 1) }, (v) => { R = v; render(); });
        slider(ctrls, { label: "Eksenin KM'den uzaklığı h (m)", min: 0, max: 2, step: 0.05, value: h, format: (v) => fmt(v, 2) }, (v) => { h = v; render(); });
        const readout = readoutEl(root);
        function render() {
            const S = SHAPES[si], Ikm = S.k * M * R * R, I = Ikm + M * h * h, sc = 1.5 / 2;
            const r = R * sc, items = [];
            if (S.rod) items.push({ type: "poly", pts: [[-r, -0.09], [r, -0.09], [r, 0.09], [-r, 0.09]], fill: "rgba(0,175,240,.3)", color: C.blue });
            else if (si === 0 || si === 3) items.push(circle(0, 0, r, C.blue, { width: 5 }));
            else items.push({ type: "poly", pts: Array.from({ length: 48 }, (_, i) => [r * Math.cos((i / 48) * 2 * Math.PI), r * Math.sin((i / 48) * 2 * Math.PI)]), fill: si === 2 ? "rgba(255,79,139,.25)" : "rgba(0,175,240,.25)", color: si === 2 ? C.pink : C.blue });
            items.push({ type: "point", x: 0, y: 0, color: C.gray, r: 4, label: "KM", labelPos: "sw" });
            items.push({ type: "point", x: h * sc, y: 0, color: C.red, r: 6, open: true, label: "eksen", labelPos: "ne" });
            if (h > 0) items.push({ type: "seg", x1: 0, y1: -0.35, x2: h * sc, y2: -0.35, color: C.orange, width: 2, label: "h" });
            plot.setItems(items);
            bars(pb, SHAPES.map((s, i) => ({ label: s.name.split(" ")[0], v: s.k * M * R * R + M * h * h, color: i === si ? C.pink : C.blue })), "");
            readout.innerHTML = tex(`I_{km} = ${S.tex} = ${N(S.k, 3)}(${N(M)})(${N(R)})^2 = ${N(Ikm, 3)}\\ \\text{kg}\\cdot\\text{m}^2`) + "<br>" +
                tex(`I = I_{km} + Mh^2 = ${N(Ikm, 3)} + (${N(M)})(${N(h)})^2 = ${N(I, 3)}\\ \\text{kg}\\cdot\\text{m}^2`) + "<br>" +
                `<span class="muted">Kütle eksenden ne kadar uzaksa I o kadar büyüktür: halka en büyük, dolu küre en küçük katsayıya sahiptir. Eksen KM'den uzaklaştıkça Mh² eklenir (paralel eksen teoremi). Çubukta R yerine L kullanılır.</span>`;
        }
        render();
    };

    /* ======================= Bölüm 10: Tork ======================= */
    W.torque = function (root, o) {
        let F = opt(o.F, 20), r = opt(o.r, 1.5), phi = opt(o.phi, 60);
        const plot = makePlot(root, { height: 280, equal: true, trace: false, zoom: false, view: { xmin: -1, xmax: 4.4, ymin: -2.2, ymax: 2.6 } });
        const ctrls = controls(root);
        slider(ctrls, { label: "Kuvvet F (N)", min: 0, max: 50, step: 1, value: F }, (v) => { F = v; render(); });
        slider(ctrls, { label: "Uzaklık r (m)", min: 0.2, max: 3, step: 0.1, value: r, format: (v) => fmt(v, 1) }, (v) => { r = v; render(); });
        slider(ctrls, { label: "r ile F arasındaki açı φ (°)", min: 0, max: 360, step: 5, value: phi, format: (v) => v + "°" }, (v) => { phi = v; render(); });
        const readout = readoutEl(root);
        function render() {
            const p = rad(phi), s = Math.sin(p), Ft = F * s, Fr = F * Math.cos(p), tau = r * F * s;
            const L = (F / 50) * 2.4 + 0.3, fx = r + L * Math.cos(p), fy = L * Math.sin(p);
            const items = [
                { type: "poly", pts: [[-0.15, -0.08], [r + 0.15, -0.08], [r + 0.15, 0.08], [-0.15, 0.08]], fill: "rgba(120,120,140,.18)", color: C.gray },
                { type: "point", x: 0, y: 0, color: C.gray, r: 6, label: "O", labelPos: "sw" },
                arrow(0, 0, r, 0, C.blue, "r", { width: 2, labelOffset: [0, 14] }),
                arrow(r, 0, fx, fy, C.red, "F", { labelOffset: [10, -8] }),
                arrow(r, 0, r, L * s, C.pink, "Fₜ", { width: 2, dash: [4, 3], labelOffset: [12, 0] }),
                arrow(r, 0, r + L * Math.cos(p), 0, C.green, "Fᵣ", { width: 2, dash: [4, 3], labelOffset: [0, 14] }),
            ];
            if (Math.abs(s) > 0.02 && Math.abs(Math.cos(p)) > 0.02) {
                const fp = r * Math.cos(p); // O'nun F doğrusu üzerindeki dik izdüşümü
                const qx = r - fp * Math.cos(p), qy = -fp * Math.sin(p);
                items.push({ type: "seg", x1: qx, y1: qy, x2: r, y2: 0, color: C.red, width: 1, dash: [3, 4], alpha: 0.6 });
                items.push({ type: "seg", x1: 0, y1: 0, x2: qx, y2: qy, color: C.orange, width: 2, label: "r⊥" });
            }
            plot.setItems(items);
            readout.innerHTML = tex(`\\tau = rF\\sin\\phi = (${N(r)})(${N(F)})\\sin${N(phi, 0)}^\\circ = ${N(tau)}\\ \\text{N}\\cdot\\text{m}`) + "<br>" +
                tex(`\\tau = rF_t = r_\\perp F,\\quad F_t = ${N(Ft)}\\ \\text{N},\\quad F_r = ${N(Fr)}\\ \\text{N},\\quad r_\\perp = ${N(Math.abs(r * s))}\\ \\text{m}`) + "<br>" +
                (Math.abs(tau) < 1e-9 ? `<span class="muted">Kuvvet O'dan geçen doğru boyunca: dönme yok.</span>` : `<b>${tau > 0 ? "Saatin tersi yönünde (τ > 0)" : "Saat yönünde (τ < 0)"}</b> döndürür. <span class="muted">Sadece teğetsel bileşen (Fₜ) döndürür; radyal bileşen (Fᵣ) O'dan geçtiği için katkı yapmaz.</span>`);
        }
        render();
    };

    /* ======================= Bölüm 10: Makaraya sarılı ip ve asılı kütle ======================= */
    W.wheelMass = function (root, o) {
        let m = opt(o.m, 2), M = opt(o.M, 4), R = opt(o.R, 0.3), g = 9.8, t = 0;
        const plot = makePlot(root, { height: 320, equal: true, trace: false, zoom: false, view: { xmin: -2.2, xmax: 2.2, ymin: -4.2, ymax: 1.3 } });
        const ctrls = controls(root);
        slider(ctrls, { label: "Asılı kütle m (kg)", min: 0.5, max: 10, step: 0.5, value: m, format: (v) => fmt(v, 1) }, (v) => { m = v; t = 0; render(); });
        slider(ctrls, { label: "Makara (disk) kütlesi M (kg)", min: 0, max: 20, step: 0.5, value: M, format: (v) => fmt(v, 1) }, (v) => { M = v; t = 0; render(); });
        slider(ctrls, { label: "Makara yarıçapı R (m)", min: 0.1, max: 0.5, step: 0.05, value: R, format: (v) => fmt(v, 2) }, (v) => { R = v; t = 0; render(); });
        player(root, (dt) => { if (t >= 1.5) t = 0; t = Math.min(1.5, t + dt * 0.5); render(); return t < 1.5; }, "Serbest bırak");
        const readout = readoutEl(root);
        function render() {
            const I = 0.5 * M * R * R, a = g / (1 + I / (m * R * R)), T = m * (g - a), al = a / R;
            const y = Math.min(0.5 * a * t * t, 2), sc = 0.8 / 0.5, Rd = R * sc + 0.3, th = -(y / R);
            const yb = -1.2 - y;
            plot.setItems([
                { type: "seg", x1: -1.2, y1: 1.1, x2: 1.2, y2: 1.1, color: C.gray, width: 4 },
                { type: "seg", x1: 0, y1: 1.1, x2: 0, y2: 0, color: C.gray, width: 2 },
                { type: "poly", pts: Array.from({ length: 40 }, (_, i) => [Rd * Math.cos((i / 40) * 2 * Math.PI), Rd * Math.sin((i / 40) * 2 * Math.PI)]), fill: "rgba(0,175,240,.2)", color: C.blue },
                { type: "seg", x1: 0, y1: 0, x2: Rd * Math.cos(th), y2: Rd * Math.sin(th), color: C.blue, width: 2.5 },
                { type: "seg", x1: Rd, y1: 0, x2: Rd, y2: yb + 0.6, color: C.orange, width: 2 },
                box(Rd, yb - 0.1, 0.9, 0.7, 0, "rgba(255,79,139,.28)", C.pink), label(Rd, yb + 0.25, "m", C.pink),
                arrow(Rd - 0.6, yb + 0.6, Rd - 0.6, yb + 0.6 + 0.9 * (T / (m * g)), C.green, "T", { width: 2.4, labelOffset: [-14, 0] }),
                arrow(Rd + 0.6, yb - 0.1, Rd + 0.6, yb - 1, C.red, "mg", { width: 2.4, labelOffset: [16, 0] }),
            ]);
            readout.innerHTML = tex(`I = \\tfrac12MR^2 = ${N(I, 3)}\\ \\text{kg}\\cdot\\text{m}^2,\\qquad a = \\frac{g}{1 + I/(mR^2)} = ${N(a)}\\ \\text{m/s}^2`) + "<br>" +
                tex(`T = m(g - a) = ${N(T)}\\ \\text{N},\\qquad \\alpha = \\frac aR = ${N(al)}\\ \\text{rad/s}^2`) + "<br>" +
                `<span class="muted">Makara kütlesizse (M = 0) kütle serbest düşer (a = g, T = 0). Makara ağırlaştıkça daha fazla tork gerekir: ivme azalır, ip gerilmesi artar.</span>`;
        }
        render();
    };

    /* ======================= Bölüm 11: Yuvarlanma ======================= */
    W.rolling = function (root, o) {
        let v = opt(o.v, 2), mode = 2, x = 0;
        const R = 1;
        chips(root, ["Saf ötelenme", "Saf dönme", "Yuvarlanma (toplam)"], mode, (i) => { mode = i; render(); });
        const plot = makePlot(root, { height: 300, equal: true, trace: false, zoom: false, view: { xmin: -3.4, xmax: 3.4, ymin: -1.6, ymax: 3.4 } });
        plot.canvas.parentElement.style.marginTop = "10px";
        const ctrls = controls(root);
        slider(ctrls, { label: "Kütle merkezi hızı v_km (m/s)", min: 0.5, max: 4, step: 0.1, value: v, format: (vv) => fmt(vv, 1) }, (vv) => { v = vv; render(); });
        player(root, (dt) => { x += dt * 0.4; render(); }, "Yuvarla");
        const readout = readoutEl(root);
        const pts = [["T", Math.PI / 2], ["O", null], ["P", -Math.PI / 2], ["A", Math.PI / 6], ["B", Math.PI]];
        function render() {
            const w = v / R, th = -(x % (2 * Math.PI * R)) / R, k = 0.45;
            const items = [
                { type: "seg", x1: -3.4, y1: -R, x2: 3.4, y2: -R, color: C.gray, width: 2 },
                circle(0, 0, R, C.blue, { width: 3 }),
                { type: "seg", x1: 0, y1: 0, x2: R * Math.cos(th + Math.PI / 2), y2: R * Math.sin(th + Math.PI / 2), color: C.blue, width: 1.5, dash: [4, 3] },
            ];
            pts.forEach(([nm, a]) => {
                const px = a === null ? 0 : R * Math.cos(a), py = a === null ? 0 : R * Math.sin(a);
                const tr = mode !== 1 ? [v, 0] : [0, 0];
                const rot = mode !== 0 ? [w * py, -w * px] : [0, 0]; // ω saat yönünde (sağa yuvarlanma)
                const vx = tr[0] + rot[0], vy = tr[1] + rot[1];
                items.push(arrow(px, py, px + vx * k, py + vy * k, nm === "P" ? C.red : C.green, "", { width: 2.4 }));
                items.push({ type: "point", x: px, y: py, color: C.gray, r: 4, label: `${nm}: ${fmt(Math.hypot(vx, vy), 2)}`, labelPos: nm === "P" ? "se" : "nw" });
            });
            if (mode === 2) items.push({ type: "seg", x1: 0, y1: -R, x2: R * Math.cos(Math.PI / 6), y2: R * Math.sin(Math.PI / 6), color: C.orange, width: 1, dash: [3, 4], alpha: 0.7 });
            plot.setItems(items);
            readout.innerHTML = tex(`v_{km} = R\\omega \\;\\Rightarrow\\; \\omega = \\frac{v_{km}}{R} = ${N(w)}\\ \\text{rad/s}\\quad (R = 1\\ \\text{m})`) + "<br>" +
                (mode === 2 ? tex(`v_T = 2v_{km} = ${N(2 * v)},\\quad v_O = v_{km} = ${N(v)},\\quad v_P = 0\\ \\text{m/s}`) + "<br><span class=\"muted\">Yuvarlanma = ötelenme + dönme. Değme noktası P anlık olarak durur; tekerlek P etrafında saf dönme yapıyormuş gibi davranır: her noktanın hızı P'ye olan uzaklıkla orantılı ve o doğruya diktir (turuncu kesikli çizgi).</span>"
                    : mode === 0 ? `<span class="muted">Saf ötelenmede tüm noktaların hızı aynıdır: v_km.</span>` : `<span class="muted">Saf dönmede merkez durur; çember üzerindeki noktaların hızı Rω'dır ve çembere teğettir.</span>`);
        }
        render();
    };

    /* ======================= Bölüm 11: Eğik düzlemde yuvarlanma yarışı ======================= */
    W.rollingRace = function (root, o) {
        let th = opt(o.th, 30), Lr = opt(o.L, 4), g = 9.8, t = 0;
        const bodies = [
            { name: "Kayan blok", c: 0, color: C.gray },
            { name: "Dolu küre", c: 2 / 5, color: C.pink },
            { name: "Silindir", c: 1 / 2, color: C.blue },
            { name: "Halka", c: 1, color: C.orange },
        ];
        const plot = makePlot(root, { height: 280, equal: true, trace: false, zoom: false });
        const pb = makePlot(root, { height: 170, trace: false, zoom: false });
        pb.canvas.parentElement.style.marginTop = "10px";
        const ctrls = controls(root);
        slider(ctrls, { label: "Eğim açısı θ (°)", min: 5, max: 60, step: 1, value: th, format: (v) => v + "°" }, (v) => { th = v; t = 0; render(); });
        slider(ctrls, { label: "Eğim uzunluğu (m)", min: 1, max: 10, step: 0.5, value: Lr, format: (v) => fmt(v, 1) }, (v) => { Lr = v; t = 0; render(); });
        const tEnd = () => Math.sqrt((2 * Lr * 2) / (g * Math.sin(rad(th))));
        player(root, (dt) => { if (t >= tEnd()) t = 0; t = Math.min(tEnd(), t + dt * 0.6); render(); return t < tEnd(); }, "Yarışı başlat");
        const readout = readoutEl(root);
        function render() {
            const s = Math.sin(rad(th)), c = Math.cos(rad(th)), D = 8;
            const H = D * Math.tan(rad(th));
            plot.setView({ xmin: -0.8, xmax: D + 0.8, ymin: -0.8, ymax: Math.max(H, 2) + 1.2 });
            const items = [{ type: "poly", pts: [[0, 0], [D, 0], [0, H]], fill: "rgba(120,120,140,.12)", color: C.gray }];
            const len = D / c;
            bodies.forEach((b, i) => {
                const a = (g * s) / (1 + b.c), d = Math.min(Lr, 0.5 * a * t * t), f = d / Lr;
                const off = 0.25 + i * 0.0;
                const px = f * len * c + off * s, py = H - f * len * s + off * c;
                if (b.c === 0) items.push(box(px - off * s, py - off * c, 0.45, 0.45, -rad(th), b.color + "55", b.color));
                else items.push(circle(px, py, 0.25, b.color, { width: b.c === 1 ? 4 : 2.5 }));
                items.push(label(px + 0.2, py + 0.55 + i * 0.32, b.name.split(" ")[0], b.color, { font: "700 11px Inter, sans-serif" }));
            });
            plot.setItems(items);
            const times = bodies.map((b) => Math.sqrt((2 * Lr * (1 + b.c)) / (g * s)));
            bars(pb, bodies.map((b, i) => ({ label: b.name, v: times[i], color: b.color })), " s");
            readout.innerHTML = tex(`a_{km} = \\frac{g\\sin\\theta}{1 + I_{km}/(MR^2)}`) + ": " +
                bodies.map((b, i) => `<b style="color:${b.color}">${b.name}</b> ${tex(`${N((g * s) / (1 + b.c))}\\ \\text{m/s}^2`)}`).join(" · ") + "<br>" +
                `<span class="muted">Sonuç kütle ve yarıçaptan bağımsızdır; sadece kütlenin nasıl dağıldığına (I/MR²) bağlıdır. Sürtünmesiz kayan blok önce, sonra küre, silindir ve en son halka gelir. Çubuklar varış sürelerini gösterir.</span>`;
        }
        render();
    };

    /* ======================= Bölüm 11: Açısal momentumun korunumu ======================= */
    W.skater = function (root, o) {
        let I0 = opt(o.I0, 6), mw = opt(o.m, 3), ri = opt(o.ri, 0.9), rs = opt(o.rs, 0.2), wi = opt(o.wi, 2), ang = 0, rr = ri;
        const plot = makePlot(root, { height: 260, equal: true, trace: false, zoom: false, view: { xmin: -1.6, xmax: 1.6, ymin: -1.3, ymax: 1.3 } });
        const pb = makePlot(root, { height: 170, trace: false, zoom: false });
        pb.canvas.parentElement.style.marginTop = "10px";
        const ctrls = controls(root);
        slider(ctrls, { label: "Gövde + tabure I₀ (kg·m²)", min: 1, max: 10, step: 0.5, value: I0, format: (v) => fmt(v, 1) }, (v) => { I0 = v; render(); });
        slider(ctrls, { label: "Her eldeki kütle m (kg)", min: 0, max: 6, step: 0.5, value: mw, format: (v) => fmt(v, 1) }, (v) => { mw = v; render(); });
        slider(ctrls, { label: "İlk açısal hız ωᵢ (rad/s)", min: 0.5, max: 5, step: 0.1, value: wi, format: (v) => fmt(v, 1) }, (v) => { wi = v; render(); });
        const sr = slider(ctrls, { label: "Kolların yarıçapı r (m)", min: 0.15, max: 1.2, step: 0.05, value: rr, format: (v) => fmt(v, 2) }, (v) => { rr = v; render(); });
        player(root, (dt) => { ang += dt * w() * 0.5; render(); }, "Döndür");
        const readout = readoutEl(root);
        const Iof = (r) => I0 + 2 * mw * r * r;
        const w = () => (Iof(ri) * wi) / Iof(rr);
        function render() {
            const Ii = Iof(ri), Is = Iof(rr), ws = w(), L = Ii * wi;
            const c = Math.cos(ang), s = Math.sin(ang);
            plot.setItems([
                circle(0, 0, 0.35, C.blue, { width: 3 }),
                { type: "seg", x1: -rr * c, y1: -rr * s, x2: rr * c, y2: rr * s, color: C.blue, width: 3 },
                { type: "point", x: rr * c, y: rr * s, color: C.pink, r: 6 + mw * 1.3 },
                { type: "point", x: -rr * c, y: -rr * s, color: C.pink, r: 6 + mw * 1.3 },
                circle(0, 0, ri, C.gray, { width: 1, dash: [3, 4] }),
            ]);
            bars(pb, [{ label: "Lᵢ", v: L, color: C.green }, { label: "Lₛ", v: Is * ws, color: C.green }, { label: "Kᵢ", v: 0.5 * Ii * wi * wi, color: C.orange }, { label: "Kₛ", v: 0.5 * Is * ws * ws, color: C.orange }], "");
            readout.innerHTML = tex(`I_i = I_0 + 2mr_i^2 = ${N(Ii)},\\quad I_s = I_0 + 2mr^2 = ${N(Is)}\\ \\text{kg}\\cdot\\text{m}^2`) + "<br>" +
                tex(`I_i\\omega_i = I_s\\omega_s \\;\\Rightarrow\\; \\omega_s = \\frac{I_i}{I_s}\\omega_i = ${N(ws)}\\ \\text{rad/s}`) + "<br>" +
                tex(`K_i = ${N(0.5 * Ii * wi * wi)}\\ \\text{J},\\quad K_s = ${N(0.5 * Is * ws * ws)}\\ \\text{J}`) + "<br>" +
                `<span class="muted">Kollarını toplayınca (r küçülünce) I azalır, ω artar; açısal momentum (yeşil) değişmez. Kinetik enerji artar: bu enerjiyi kollarını içeri çeken kişinin kasları sağlar.</span>`;
        }
        render();
    };
})(window);
