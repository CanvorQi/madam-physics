/*
 * Vektör araçları - Bölüm 2 (Vektörler) derslerindeki etkileşimli araçlar ve vektör hesap makinesi.
 * widgets.js'deki Widgets nesnesine eklenir: Widgets[name](root, opts).
 */
(function (global) {
    "use strict";

    const W = global.Widgets;
    const { el, tex, texNum, fmt, makePlot, slider, chips } = W._helpers;
    const C = Plot.COLORS;
    const RAD = Math.PI / 180;
    const UNITS = ["\\hat{\\imath}", "\\hat{\\jmath}", "\\hat{k}"];

    const clean = (v) => (Math.abs(v) < 1e-9 ? 0 : v);
    const N = (v, d) => texNum(clean(v), d === undefined ? 2 : d);
    const len = (v) => Math.hypot(v[0], v[1], v[2] || 0);
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + (a[2] || 0) * (b[2] || 0);
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const add = (a, b) => a.map((v, i) => v + b[i]);
    const sub = (a, b) => a.map((v, i) => v - b[i]);
    const scale = (a, s) => a.map((v) => v * s);
    const angDeg = (x, y) => { const d = Math.atan2(y, x) / RAD; return d < 0 ? d + 360 : d; };
    const between = (a, b) => {
        const la = len(a), lb = len(b);
        if (la < 1e-9 || lb < 1e-9) return null;
        return Math.acos(Math.max(-1, Math.min(1, dot(a, b) / (la * lb)))) / RAD;
    };

    // [3, -2, 0] → "3\hat\imath - 2\hat\jmath"
    function ijk(v, d) {
        let out = "";
        v.forEach((x, i) => {
            x = clean(x);
            if (!x) return;
            const a = Math.abs(x), coef = Math.abs(a - 1) < 1e-9 ? "" : N(a, d);
            out += out ? (x < 0 ? " - " : " + ") : (x < 0 ? "-" : "");
            out += coef + UNITS[i];
        });
        return out || "\\vec{0}";
    }
    const paren = (v) => (v < 0 ? `(${N(v)})` : N(v));
    const times = (u, v) => `${paren(u)}\\cdot ${paren(v)}`;

    function arrow(from, to, color, label, extra) {
        return Object.assign({
            type: "seg", x1: from[0], y1: from[1], x2: to[0], y2: to[1], color, width: 3.2, arrow: true, label,
            hidden: Math.hypot(to[0] - from[0], to[1] - from[1]) < 1e-9,
        }, extra || {});
    }
    const handle = (p, color) => ({ type: "point", x: p[0], y: p[1], color: color || C.gray, r: 6, open: true });
    const readoutEl = (root) => root.appendChild(el(`<div class="readout"></div>`));
    const hint = (root, text) => root.appendChild(el(`<p class="muted" style="font-size:13px;margin:8px 0 0">${text}</p>`));

    // Okların uçlarını sürükleme: handles() → [{ key, x, y }]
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

    /* ---------- 3B çizim: eğik izdüşüm + sürükleyerek döndürme ---------- */
    function projector(cam) {
        const ca = Math.cos(cam.az), sa = Math.sin(cam.az), ce = Math.cos(cam.el), se = Math.sin(cam.el);
        return (p) => [-p[0] * sa + p[1] * ca, -p[0] * ca * se - p[1] * sa * se + p[2] * ce];
    }
    function axes3(P, L) {
        const items = [];
        [["x", [L, 0, 0]], ["y", [0, L, 0]], ["z", [0, 0, L]]].forEach(([n, e]) => {
            items.push(arrow(P([0, 0, 0]), P(e), C.gray, "", { width: 1.5, alpha: 0.85 }));
            items.push(arrow(P([0, 0, 0]), P(scale(e, -0.6)), C.gray, "", { width: 1.2, alpha: 0.35, arrow: false, dash: [4, 4] }));
            const t = P(scale(e, 1.13));
            items.push({ type: "text", x: t[0], y: t[1], text: n, color: C.gray, font: "italic 700 14px Inter, sans-serif" });
        });
        return items;
    }
    function orbit(plot, cam, render) {
        const c = plot.canvas, home = { az: cam.az, el: cam.el };
        c.parentElement.classList.add("draggable");
        let last = null;
        c.addEventListener("pointerdown", (e) => { last = [e.offsetX, e.offsetY]; c.setPointerCapture(e.pointerId); });
        c.addEventListener("pointermove", (e) => {
            if (!last) return;
            cam.az -= (e.offsetX - last[0]) * 0.012;
            cam.el = Math.max(-1.3, Math.min(1.5, cam.el + (e.offsetY - last[1]) * 0.012));
            last = [e.offsetX, e.offsetY];
            render();
        });
        const end = () => { last = null; };
        c.addEventListener("pointerup", end);
        c.addEventListener("pointercancel", end);
        const b = el(`<button class="plot-tool" type="button" title="Görünümü sıfırla">⟲</button>`);
        b.addEventListener("click", () => { cam.az = home.az; cam.el = home.el; render(); });
        c.parentElement.querySelector(".plot-tools").appendChild(b);
    }

    /* ---------------- Geometrik toplama / çıkarma ---------------- */
    W.vecAdd = function (root, o) {
        let A = (o.A || [3, 1]).slice(), B = (o.B || [1, 3]).slice();
        let mode = o.mode === "sub" ? 2 : o.mode === "par" ? 1 : 0;
        chips(root, ["Uç uca ekle", "Paralelkenar", "Çıkarma a − b"], mode, (i) => { mode = i; render(); });
        const plot = makePlot(root, { view: { xmin: -6, xmax: 6, ymin: -4, ymax: 6 }, equal: true, height: 320, trace: false });
        plot.canvas.parentElement.style.marginTop = "12px";
        hint(root, "Okların uçlarındaki halkaları sürükle.");
        const readout = readoutEl(root);
        const bTip = () => (mode === 0 ? add(A, B) : B);
        draggable(plot, () => [{ key: "a", x: A[0], y: A[1] }, { key: "b", x: bTip()[0], y: bTip()[1] }], (k, x, y) => {
            if (k === "a") A = [x, y]; else B = mode === 0 ? [x - A[0], y - A[1]] : [x, y];
            render();
        });

        function render() {
            const O = [0, 0], minus = mode === 2;
            const R = minus ? sub(A, B) : add(A, B);
            const items = [];
            if (mode === 0) {
                items.push(arrow(O, B, C.green, "", { alpha: 0.25, dash: [5, 5], width: 2 }));
                items.push(arrow(O, A, C.blue, "a"), arrow(A, R, C.green, "b"), arrow(O, R, C.pink, "a + b", { width: 3.8 }));
            } else if (mode === 1) {
                items.push({ type: "poly", pts: [O, A, R, B], fill: "rgba(255,79,139,.10)" });
                items.push(arrow(A, R, C.green, "", { dash: [5, 5], width: 2, alpha: 0.55 }), arrow(B, R, C.blue, "", { dash: [5, 5], width: 2, alpha: 0.55 }));
                items.push(arrow(O, A, C.blue, "a"), arrow(O, B, C.green, "b"), arrow(O, R, C.pink, "a + b", { width: 3.8 }));
            } else {
                items.push(arrow(B, A, C.pink, "", { alpha: 0.35, dash: [4, 4], width: 2 }));
                items.push(arrow(O, A, C.blue, "a"), arrow(O, B, C.green, "b"), arrow(A, R, C.orange, "−b", { dash: [6, 5] }), arrow(O, R, C.pink, "a − b", { width: 3.8 }));
            }
            items.push(handle(A, C.blue), handle(bTip(), C.green));
            plot.setItems(items);

            const a = len(A), b = len(B), r = len(R), th = between(A, B), sg = minus ? "-" : "+";
            let html = tex(`\\vec a = ${ijk(A)},\\qquad \\vec b = ${ijk(B)}`) + "<br>" +
                tex(`\\vec a ${sg} \\vec b = ${ijk(R)}`);
            if (th !== null) {
                html += `<br><b>Kosinüs teoremi</b> (aradaki açı θ = ${fmt(th, 1)}°):<br>` +
                    tex(`|\\vec a ${sg} \\vec b| = \\sqrt{a^2 + b^2 ${sg} 2ab\\cos\\theta} = \\sqrt{${N(a * a)} + ${N(b * b)} ${sg} 2\\cdot ${N(a)}\\cdot ${N(b)}\\cdot\\cos ${N(th, 1)}^\\circ} \\approx ${N(r)}`);
            }
            if (r > 1e-9) html += `<br>Yönü: +x ekseniyle <b>${fmt(angDeg(R[0], R[1]), 1)}°</b>`;
            if (mode !== 2 && th !== null && th < 0.5) html += `<br><span class="good">Aynı yönde: büyüklükler doğrudan toplanır (a + b).</span>`;
            if (mode !== 2 && th !== null && th > 179.5) html += `<br><span class="bad">Zıt yönde: büyüklükler çıkarılır (|a − b|).</span>`;
            readout.innerHTML = html;
        }
        render();
    };

    /* ---------------- Bileşenler (ve birim vektörler) ---------------- */
    W.vecComp = function (root, o) {
        let mag = o.mag || 4, ang = o.angle === undefined ? 35 : o.angle;
        const nm = o.name || "a";
        const plot = makePlot(root, { view: { xmin: -6, xmax: 6, ymin: -5, ymax: 5 }, equal: true, height: 320, trace: false });
        const ctrls = el(`<div class="controls"></div>`);
        root.appendChild(ctrls);
        const sm = slider(ctrls, { label: `Büyüklük ${nm}`, min: 0.5, max: 6, step: 0.1, value: mag }, (v) => { mag = v; render(); });
        const sa = slider(ctrls, { label: "Açı θ (+x ekseninden)", min: 0, max: 360, step: 1, value: ang, format: (v) => `${v}°` }, (v) => { ang = v; render(); });
        hint(root, "Okun ucunu sürükleyebilir ya da kaydırıcıları kullanabilirsin.");
        const readout = readoutEl(root);
        draggable(plot, () => [{ key: "a", x: mag * Math.cos(ang * RAD), y: mag * Math.sin(ang * RAD) }], (k, x, y) => {
            mag = Math.max(0.5, Math.min(6, Math.round(Math.hypot(x, y) * 10) / 10));
            ang = Math.round(angDeg(x, y)) % 360;
            sm.set(mag); sa.set(ang);
            render();
        }, 0.1);

        function render() {
            const t = ang * RAD, ax = clean(mag * Math.cos(t)), ay = clean(mag * Math.sin(t)), O = [0, 0], T = [ax, ay];
            const items = [
                { type: "seg", x1: ax, y1: ay, x2: 0, y2: ay, color: C.gray, dash: [4, 4], width: 1.6 },
                arrow(O, [0, ay], C.orange, "", { alpha: 0.35, width: 2.4 }),
                { type: "param", x: (u) => 0.8 * Math.cos(u), y: (u) => 0.8 * Math.sin(u), t0: 0, t1: t, color: C.orange, width: 2 },
                arrow(O, [ax, 0], C.green, `${nm}x`, { labelOffset: [0, ay >= 0 ? 14 : -14] }),
                arrow([ax, 0], T, C.orange, `${nm}y`, { labelOffset: [ax >= 0 ? 16 : -16, 0] }),
                arrow(O, T, C.blue, nm, { width: 3.8, labelOffset: [ax * ay >= 0 ? -12 : 12, -12] }),
            ];
            if (o.unit) {
                items.push(arrow(O, [1, 0], C.purple, "î", { width: 2.6, labelOffset: [0, 12] }), arrow(O, [0, 1], C.purple, "ĵ", { width: 2.6, labelOffset: [-12, 0] }));
                items.push(arrow(O, [ax / mag, ay / mag], C.pink, "", { width: 2.6 }));
            }
            items.push(handle(T, C.blue));
            plot.setItems(items);

            const q = ax > 0 && ay > 0 ? "I" : ax < 0 && ay > 0 ? "II" : ax < 0 && ay < 0 ? "III" : ax > 0 && ay < 0 ? "IV" : null;
            let html = tex(`${nm}_x = ${nm}\\cos\\theta = ${N(mag, 1)}\\cos ${ang}^\\circ \\approx ${N(ax)}`) + "<br>" +
                tex(`${nm}_y = ${nm}\\sin\\theta = ${N(mag, 1)}\\sin ${ang}^\\circ \\approx ${N(ay)}`) + "<br>" +
                tex(`${nm} = \\sqrt{${nm}_x^2 + ${nm}_y^2} = \\sqrt{${paren(ax)}^2 + ${paren(ay)}^2} \\approx ${N(Math.hypot(ax, ay))}`);
            if (q) html += `<br>Vektör <b>${q}. bölgede</b> (` + tex(`${nm}_x ${ax > 0 ? ">" : "<"} 0,\\ ${nm}_y ${ay > 0 ? ">" : "<"} 0`) + ").";
            if (Math.abs(ax) > 1e-9) {
                const naive = Math.atan(ay / ax) / RAD;
                html += "<br>" + tex(`\\tan\\theta = \\frac{${nm}_y}{${nm}_x} = ${N(ay / ax, 3)}`);
                if (ax < 0) html += ` → hesap makinesi <b>${fmt(naive, 1)}°</b> verir, ama ` + tex(`${nm}_x < 0`) + ` olduğundan <span class="bad">180° ekle</span>: θ = ${fmt(naive + 180, 1)}°`;
                else if (ay < 0) html += ` → hesap makinesi <b>${fmt(naive, 1)}°</b> verir; bu, ${fmt(naive + 360, 1)}° ile aynı yöndür.`;
            }
            if (o.unit) {
                html += "<br>" + tex(`\\vec ${nm} = ${ijk([ax, ay, 0])}`) + "<br>" +
                    `<span style="color:var(--pink)">Birim vektör</span> ` + tex(`\\hat ${nm} = \\frac{\\vec ${nm}}{${nm}} \\approx ${ijk([ax / mag, ay / mag, 0], 3)}`) + `, boyu daima 1.`;
            }
            readout.innerHTML = html;
        }
        render();
    };

    /* ---------------- Skalerle çarpma ---------------- */
    W.vecScale = function (root, o) {
        let A = (o.A || [2, 1]).slice(), s = o.s === undefined ? 2 : o.s;
        const plot = makePlot(root, { view: { xmin: -7, xmax: 7, ymin: -5, ymax: 5 }, equal: true, height: 300, trace: false });
        const ctrls = el(`<div class="controls"></div>`);
        root.appendChild(ctrls);
        slider(ctrls, { label: "Skaler s", min: -3, max: 3, step: 0.5, value: s }, (v) => { s = v; render(); });
        hint(root, "Mavi okun ucunu sürükle, s'yi kaydır.");
        const readout = readoutEl(root);
        draggable(plot, () => [{ key: "a", x: A[0], y: A[1] }], (k, x, y) => { A = [x, y]; render(); });

        function render() {
            const S = scale(A, s), O = [0, 0];
            plot.setItems([
                arrow(O, S, C.pink, "s·a", { width: 6, alpha: 0.75, labelOffset: [14, 14] }),
                arrow(O, A, C.blue, "a"),
                handle(A, C.blue),
            ]);
            const dir = s > 0 ? `<span class="good">s > 0: aynı yönde</span>` : s < 0 ? `<span class="bad">s < 0: ters yönde</span>${s === -1 ? " (bu, vektörün <b>negatifi</b>: −a)" : ""}` : "s = 0: sıfır vektörü";
            readout.innerHTML = tex(`${N(s, 1)}\\cdot\\vec a = ${N(s, 1)}\\,(${ijk(A)}) = ${ijk(S)}`) + "<br>" +
                tex(`|s\\vec a| = |s|\\cdot a = ${N(Math.abs(s), 1)}\\cdot ${N(len(A))} = ${N(len(S))}`) + "<br>" + dir +
                (Math.abs(s) > 1 ? " · boyu uzar" : Math.abs(s) < 1 && s !== 0 ? " · boyu kısalır" : "");
        }
        render();
    };

    /* ---------------- Skaler (nokta) çarpım ---------------- */
    W.vecDot = function (root, o) {
        const [na, nb] = o.names || ["a", "b"];
        let A = (o.A || [4, 1]).slice(), B = (o.B || [2, 3]).slice();
        const plot = makePlot(root, { view: { xmin: -6, xmax: 6, ymin: -4, ymax: 5 }, equal: true, height: 320, trace: false });
        hint(root, "Okların uçlarını sürükle: açı dar, dik ve geniş olduğunda çarpımın işaretine bak.");
        const readout = readoutEl(root);
        draggable(plot, () => [{ key: "a", x: A[0], y: A[1] }, { key: "b", x: B[0], y: B[1] }], (k, x, y) => {
            if (k === "a") A = [x, y]; else B = [x, y];
            render();
        });

        function render() {
            const O = [0, 0], a = len(A), b = len(B), d = dot(A, B), th = between(A, B);
            const items = [];
            if (a > 1e-9) {
                const P = scale(A, d / (a * a));
                items.push({ type: "seg", x1: -A[0] * 20, y1: -A[1] * 20, x2: A[0] * 20, y2: A[1] * 20, color: C.gray, width: 1, alpha: 0.4 });
                items.push({ type: "seg", x1: B[0], y1: B[1], x2: P[0], y2: P[1], color: C.gray, dash: [4, 4], width: 1.6 });
                items.push({ type: "seg", x1: 0, y1: 0, x2: P[0], y2: P[1], color: d >= 0 ? C.green : C.red, width: 7, alpha: 0.45 });
            }
            if (th !== null) {
                const a0 = Math.atan2(A[1], A[0]), dd = Math.atan2(A[0] * B[1] - A[1] * B[0], d);
                items.push({ type: "param", x: (u) => 0.7 * Math.cos(u), y: (u) => 0.7 * Math.sin(u), t0: a0, t1: a0 + dd, color: C.orange, width: 2 });
            }
            items.push(arrow(O, A, C.blue, na), arrow(O, B, C.purple, nb), handle(A, C.blue), handle(B, C.purple));
            plot.setItems(items);

            let html = tex(`\\vec ${na}\\cdot\\vec ${nb} = ${na}_x ${nb}_x + ${na}_y ${nb}_y = ${times(A[0], B[0])} + ${times(A[1], B[1])} = ${N(d)}`);
            if (th !== null) {
                html += "<br>" + tex(`${na}\\,${nb}\\cos\\varphi = ${N(a)}\\cdot ${N(b)}\\cdot\\cos ${N(th, 1)}^\\circ \\approx ${N(a * b * Math.cos(th * RAD))}`) +
                    "<br>" + tex(`${nb}\\cos\\varphi \\approx ${N(b * Math.cos(th * RAD))}`) + ` = ${nb}'nin ${na} yönündeki bileşeni (kalın çizgi)`;
                html += "<br>" + (Math.abs(d) < 1e-9 ? `<b>Dik (φ = 90°): çarpım 0.</b>` : d > 0 ? `<span class="good">Dar açı → çarpım pozitif</span>` : `<span class="bad">Geniş açı → çarpım negatif</span>`);
            }
            if (o.work) html += `<br><b>İş:</b> ` + tex(`W = \\vec ${na}\\cdot\\vec ${nb} = ${N(d)}\\ \\text{J}`) + (Math.abs(d) < 1e-9 ? " — kuvvet harekete dik, iş yapmaz." : d < 0 ? " — kuvvet harekete karşı (ör. sürtünme)." : "");
            readout.innerHTML = html;
        }
        render();
    };

    /* ---------------- Vektörel (çapraz) çarpım: 3B ---------------- */
    W.vecCross = function (root, o) {
        let ma = 2.5, mb = 2, phi = 60, rev = false;
        const cam = { az: 0.55, el: 0.42 };
        chips(root, ["a × b", "b × a"], 0, (i) => { rev = i === 1; render(); });
        const plot = makePlot(root, { view: { xmin: -4, xmax: 4, ymin: -3, ymax: 5 }, equal: true, height: 340, trace: false, grid: false, zoom: false });
        plot.canvas.parentElement.style.marginTop = "12px";
        orbit(plot, cam, () => render());
        const ctrls = el(`<div class="controls"></div>`);
        root.appendChild(ctrls);
        slider(ctrls, { label: "Büyüklük a", min: 0.5, max: 3, step: 0.5, value: ma }, (v) => { ma = v; render(); });
        slider(ctrls, { label: "Büyüklük b", min: 0.5, max: 3, step: 0.5, value: mb }, (v) => { mb = v; render(); });
        slider(ctrls, { label: "a'dan b'ye açı φ", min: 0, max: 360, step: 5, value: phi, format: (v) => `${v}°` }, (v) => { phi = v; render(); });
        hint(root, "Çizimi sürükleyerek döndür. Çarpım vektörü çizimde ½ ölçekli gösterilir.");
        const readout = readoutEl(root);

        function render() {
            const P = projector(cam), t = phi * RAD;
            const A = [ma, 0, 0], B = [mb * Math.cos(t), mb * Math.sin(t), 0].map(clean);
            const Cv = rev ? cross(B, A) : cross(A, B), O = [0, 0, 0];
            const items = axes3(P, 4);
            items.push({ type: "poly", pts: [P(O), P(A), P(add(A, B)), P(B)], fill: "rgba(124,77,255,.16)", color: C.purple, alpha: 0.4, dash: [4, 4] });
            items.push({ type: "param", x: (u) => P([0.7 * Math.cos(u), 0.7 * Math.sin(u), 0])[0], y: (u) => P([0.7 * Math.cos(u), 0.7 * Math.sin(u), 0])[1], t0: 0, t1: t, color: C.orange, width: 2 });
            items.push(arrow(P(O), P(A), C.blue, "a"), arrow(P(O), P(B), C.green, "b"));
            items.push(arrow(P(O), P(scale(Cv, 0.5)), C.pink, rev ? "b × a" : "a × b", { width: 4, labelOffset: [30, 0] }));
            plot.setItems(items);

            const c = len(Cv), s = Math.sin(t), name = rev ? "\\vec b\\times\\vec a" : "\\vec a\\times\\vec b";
            const zdir = Math.abs(Cv[2]) < 1e-9 ? `<b>Sıfır vektörü</b> — a ile b ${phi % 360 === 0 ? "paralel" : "antiparalel"}.` :
                Cv[2] > 0 ? `<span class="good">+z yönünde (yukarı)</span>` : `<span class="bad">−z yönünde (aşağı)</span>`;
            readout.innerHTML = tex(`|${name}| = ab\\,|\\sin\\varphi| = ${N(ma, 1)}\\cdot ${N(mb, 1)}\\cdot |\\sin ${phi}^\\circ| \\approx ${N(c)}`) +
                `<br>Yönü: ${zdir} Hem a'ya hem b'ye diktir.` +
                `<br>Bileşenler: ` + tex(`\\vec a = ${ijk(A)},\\ \\vec b = ${ijk(B)} \\Rightarrow ${name} = ${ijk(Cv)}`) +
                `<br>Mor paralelkenarın alanı = ${fmt(c, 2)} = |${rev ? "b × a" : "a × b"}|` +
                (rev ? `<br><span class="bad">Sıra değişti → yön ters döndü: b × a = −(a × b).</span>` : "") +
                (s < -1e-9 && !rev ? `<br>φ > 180°: b, a'nın saat yönündeki tarafında → sağ el kuralı aşağıyı gösterir.` : "");
        }
        render();
    };

    /* ---------------- Bileşenlerle toplama (birden çok vektör) ---------------- */
    W.vecSum = function (root, o) {
        const names = o.names || "ABCDE";
        const unit = o.unit || "m";
        let vecs = (o.vecs || [[5, 0], [2.1, 20], [0.5, 90]]).map(([m, a]) => ({ m, a }));
        const wrap = el(`<div class="table-wrap"></div>`);
        root.appendChild(wrap);
        const btns = el(`<div class="ex-actions"><button type="button" class="btn small ghost" data-add>＋ Vektör ekle</button><button type="button" class="btn small ghost" data-del>− Son vektörü sil</button></div>`);
        root.appendChild(btns);
        const plot = makePlot(root, { view: { xmin: -2, xmax: 8, ymin: -2, ymax: 4 }, equal: true, height: 300, trace: false });
        plot.canvas.parentElement.style.marginTop = "12px";
        const readout = readoutEl(root);
        const comps = (v) => [clean(v.m * Math.cos(v.a * RAD)), clean(v.m * Math.sin(v.a * RAD))];

        function build() {
            wrap.innerHTML = `<table class="vtable"><thead><tr><th>Vektör</th><th>Büyüklük (${unit})</th><th>Açı θ (°)</th><th>x-bileşeni</th><th>y-bileşeni</th></tr></thead>
                <tbody>${vecs.map((v, i) => `<tr data-i="${i}"><td><b style="color:${Plot.PALETTE[i % Plot.PALETTE.length]}">${names[i]}</b></td>
                    <td><input class="text-input" type="number" step="any" data-k="m" value="${v.m}"></td>
                    <td><input class="text-input" type="number" step="any" data-k="a" value="${v.a}"></td>
                    <td data-cx></td><td data-cy></td></tr>`).join("")}
                <tr class="total"><td>R</td><td data-rm></td><td data-ra></td><td data-rx></td><td data-ry></td></tr></tbody></table>`;
            wrap.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", () => {
                const v = Number(inp.value);
                inp.classList.toggle("err", inp.value.trim() === "" || !isFinite(v));
                if (inp.value.trim() === "" || !isFinite(v)) return;
                vecs[Number(inp.closest("tr").dataset.i)][inp.dataset.k] = v;
                render();
            }));
            btns.querySelector("[data-add]").disabled = vecs.length >= names.length;
            btns.querySelector("[data-del]").disabled = vecs.length <= 1;
            render();
        }
        btns.querySelector("[data-add]").addEventListener("click", () => { vecs.push({ m: 1, a: 45 }); build(); });
        btns.querySelector("[data-del]").addEventListener("click", () => { vecs.pop(); build(); });

        function render() {
            let cur = [0, 0];
            const items = [], pts = [[0, 0]];
            vecs.forEach((v, i) => {
                const [x, y] = comps(v), nxt = [cur[0] + x, cur[1] + y];
                items.push(arrow(cur, nxt, Plot.PALETTE[i % Plot.PALETTE.length], names[i]));
                const row = wrap.querySelector(`tr[data-i="${i}"]`);
                row.querySelector("[data-cx]").textContent = fmt(x, 2);
                row.querySelector("[data-cy]").textContent = fmt(y, 2);
                cur = nxt;
                pts.push(nxt);
            });
            const R = cur, r = Math.hypot(R[0], R[1]);
            items.push(arrow([0, 0], R, C.pink, "R", { width: 4, dash: [8, 5], labelOffset: [0, 14] }));
            const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
            const pad = 0.15 * Math.max(2, Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
            plot.setView({ xmin: Math.min(...xs) - pad, xmax: Math.max(...xs) + pad, ymin: Math.min(...ys) - pad, ymax: Math.max(...ys) + pad });
            plot.setItems(items);
            wrap.querySelector("[data-rx]").textContent = fmt(R[0], 2);
            wrap.querySelector("[data-ry]").textContent = fmt(R[1], 2);
            wrap.querySelector("[data-rm]").textContent = fmt(r, 2);
            wrap.querySelector("[data-ra]").textContent = r > 1e-9 ? fmt(angDeg(R[0], R[1]), 1) : "—";
            readout.innerHTML = tex(`R_x = ${vecs.map((v, i) => `${names[i]}_x`).join(" + ")} \\approx ${N(R[0])}\\ \\text{${unit}}`) + "<br>" +
                tex(`R_y = ${vecs.map((v, i) => `${names[i]}_y`).join(" + ")} \\approx ${N(R[1])}\\ \\text{${unit}}`) + "<br>" +
                tex(`\\vec R \\approx ${ijk([R[0], R[1], 0])}\\ \\text{${unit}},\\quad R = \\sqrt{R_x^2 + R_y^2} \\approx ${N(r)}\\ \\text{${unit}}`) +
                (r > 1e-9 ? "<br>" + tex(`\\theta = \\arctan\\frac{R_y}{R_x} \\approx ${N(angDeg(R[0], R[1]), 1)}^\\circ`) + " (+x ekseninden)" : "");
        }
        build();
    };

    /* ---------------- Vektör hesap makinesi (3B) ---------------- */
    function parseVec(text) {
        const s = String(text).replace(/−/g, "-").replace(/î/g, "i").replace(/ĵ/g, "j").replace(/k̂/g, "k").trim().toLowerCase();
        if (!s) return null;
        if (/[ijk]/.test(s)) {
            const t = s.replace(/\s+/g, "").replace(/\*/g, "").replace(/,/g, ".");
            const out = [0, 0, 0], re = /([+-]?)(\d*\.?\d*)([ijk])/g;
            let m, used = 0;
            while ((m = re.exec(t))) {
                const c = m[2] === "" ? 1 : Number(m[2]);
                if (!isFinite(c)) return null;
                out["ijk".indexOf(m[3])] += (m[1] === "-" ? -1 : 1) * c;
                used += m[0].length;
            }
            return used === t.length ? out : null;
        }
        const parts = s.replace(/^[(\[<]\s*|\s*[)\]>]$/g, "").split(/\s*[;,]\s*|\s+/).filter((x) => x !== "").map(Number);
        if (parts.length < 2 || parts.length > 3 || parts.some((x) => !isFinite(x))) return null;
        return [parts[0], parts[1], parts[2] || 0];
    }

    W.vecCalc = function (root) {
        let st = { a: "2i - j + 3k", b: "-4i + 2j - k" };
        try { st = Object.assign(st, JSON.parse(localStorage.getItem("madamf_vec") || "{}")); } catch (e) { /* yok say */ }
        const cam = { az: 0.55, el: 0.42 };
        const form = el(`<div class="controls" style="margin-top:0"></div>`);
        root.appendChild(form);
        const inputs = {};
        [["a", "A vektörü"], ["b", "B vektörü"]].forEach(([k, label]) => {
            const node = el(`<label class="ctrl"><span class="ctrl-label"><span>${label}</span></span><input class="text-input" type="text" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="ör. 2i - j + 3k  ya da  (2, -1, 3)"></label>`);
            const inp = node.querySelector("input");
            inp.value = st[k];
            inp.addEventListener("input", () => { st[k] = inp.value; render(); });
            form.appendChild(node);
            inputs[k] = inp;
        });
        const show = { sum: true, cross: true };
        const toggles = el(`<div class="chip-row" style="margin-top:10px"><button type="button" class="chip active" data-t="sum">A + B</button><button type="button" class="chip active" data-t="cross">A × B</button></div>`);
        toggles.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => { show[b.dataset.t] = !show[b.dataset.t]; b.classList.toggle("active", show[b.dataset.t]); render(); }));
        root.appendChild(toggles);
        const plot = makePlot(root, { view: { xmin: -6, xmax: 6, ymin: -5, ymax: 6 }, equal: true, height: 360, trace: false, grid: false, zoom: false });
        plot.canvas.parentElement.style.marginTop = "12px";
        orbit(plot, cam, () => render());
        hint(root, "Çizimi sürükleyerek döndür. Çizim otomatik ölçeklenir; A × B çok uzunsa yönü korunarak kısaltılır.");
        const out = el(`<div class="readout"></div>`);
        root.appendChild(out);

        function render() {
            const A = parseVec(st.a), B = parseVec(st.b);
            inputs.a.classList.toggle("err", !A);
            inputs.b.classList.toggle("err", !B);
            try { localStorage.setItem("madamf_vec", JSON.stringify(st)); } catch (e) { /* yok say */ }
            if (!A || !B) {
                plot.setItems(axes3(projector(cam), 4));
                out.innerHTML = `<span class="bad">Vektör anlaşılamadı.</span> Şöyle yazabilirsin: <code>2i - j + 3k</code>, <code>3i + 4j</code> ya da <code>(2, -1, 3)</code>.`;
                return;
            }
            const S = add(A, B), D = sub(A, B), X = cross(A, B), d = dot(A, B), a = len(A), b = len(B), x = len(X), th = between(A, B);
            // A, B, A + B ortak ölçekte; A × B (farklı birimde) kendi ölçeğinde, en fazla aynı ölçekte
            const k = 4 / Math.max(1e-9, ...[A, B].concat(show.sum ? [S] : []).map(len));
            const kx = Math.min(k, 4 / Math.max(1e-9, x));
            const P = projector(cam), Q = (v) => P(scale(v, k));
            const items = axes3(P, 4.6), O = [0, 0, 0];
            if (show.sum) items.push(arrow(Q(O), Q(S), C.pink, "A + B", { dash: [7, 5], width: 2.6 }), arrow(Q(A), Q(S), C.green, "", { alpha: 0.3, width: 2, dash: [4, 4] }));
            if (show.cross) items.push(arrow(P(O), P(scale(X, kx)), C.purple, kx < k - 1e-9 ? "A × B (küçültülmüş)" : "A × B", { width: 3.4 }));
            items.push(arrow(Q(O), Q(A), C.blue, "A"), arrow(Q(O), Q(B), C.green, "B"));
            plot.setItems(items);

            const row = (label, val) => `<div style="padding:6px 0;border-bottom:1px solid var(--line)"><b>${label}</b><br>${val}</div>`;
            out.innerHTML =
                row("Büyüklükler", tex(`A = \\sqrt{${A.map(paren).map((v) => v + "^2").join(" + ")}} \\approx ${N(a, 3)},\\quad B \\approx ${N(b, 3)}`)) +
                row("Toplam ve fark", tex(`\\vec A + \\vec B = ${ijk(S)}`) + "<br>" + tex(`\\vec A - \\vec B = ${ijk(D)}`) + "<br>" + tex(`|\\vec A + \\vec B| \\approx ${N(len(S), 3)},\\quad |\\vec A - \\vec B| \\approx ${N(len(D), 3)}`)) +
                row("Skaler (nokta) çarpım", tex(`\\vec A\\cdot\\vec B = ${A.map((v, i) => times(v, B[i])).join(" + ")} = ${N(d, 3)}`) +
                    (th !== null ? "<br>" + tex(`\\cos\\theta = \\frac{\\vec A\\cdot\\vec B}{AB} \\approx \\frac{${N(d, 3)}}{${N(a * b, 3)}} \\approx ${N(d / (a * b), 4)} \\Rightarrow \\theta \\approx ${N(th, 2)}^\\circ`) : "")) +
                row("Vektörel (çapraz) çarpım", tex(`\\vec A\\times\\vec B = \\hat\\imath\\,(A_yB_z - A_zB_y) - \\hat\\jmath\\,(A_xB_z - A_zB_x) + \\hat k\\,(A_xB_y - A_yB_x)`) + "<br>" +
                    tex(`= \\hat\\imath\\,[${times(A[1], B[2])} - ${times(A[2], B[1])}] - \\hat\\jmath\\,[${times(A[0], B[2])} - ${times(A[2], B[0])}] + \\hat k\\,[${times(A[0], B[1])} - ${times(A[1], B[0])}]`) + "<br>" +
                    tex(`= ${ijk(X)},\\qquad |\\vec A\\times\\vec B| \\approx ${N(x, 3)}`) + " (A ile B'nin oluşturduğu paralelkenarın alanı)") +
                row("Birim vektörler ve izdüşüm", (a > 1e-9 ? tex(`\\hat A \\approx ${ijk(scale(A, 1 / a), 3)}`) : "A sıfır vektörü") + "<br>" +
                    (b > 1e-9 ? tex(`\\hat B \\approx ${ijk(scale(B, 1 / b), 3)}`) + "<br>" + tex(`A\\cos\\theta = \\frac{\\vec A\\cdot\\vec B}{B} \\approx ${N(d / b, 3)}`) + " (A'nın B yönündeki bileşeni)" : "B sıfır vektörü"));
        }
        render();

        // Büyüklük + açı → bileşen çevirici
        const conv = el(`<div style="margin-top:16px"><div class="section-title" style="margin:0 0 8px">Büyüklük ve açıdan bileşenlere (2B)</div>
            <div class="controls" style="margin-top:0">
                <label class="ctrl"><span class="ctrl-label"><span>Büyüklük</span></span><input class="text-input" type="number" step="any" value="240" data-m></label>
                <label class="ctrl"><span class="ctrl-label"><span>Açı θ (°, +x ekseninden)</span></span><input class="text-input" type="number" step="any" value="152" data-a></label>
            </div><div class="readout" data-out></div></div>`);
        root.appendChild(conv);
        const cm = conv.querySelector("[data-m]"), ca = conv.querySelector("[data-a]"), co = conv.querySelector("[data-out]");
        function convert() {
            const m = Number(cm.value), a = Number(ca.value);
            if (!isFinite(m) || !isFinite(a) || cm.value === "" || ca.value === "") { co.innerHTML = `<span class="bad">Sayı gir.</span>`; return; }
            const x = m * Math.cos(a * RAD), y = m * Math.sin(a * RAD);
            co.innerHTML = tex(`x = ${N(m)}\\cos ${N(a)}^\\circ \\approx ${N(x, 3)},\\quad y = ${N(m)}\\sin ${N(a)}^\\circ \\approx ${N(y, 3)}`) + "<br>" +
                tex(`\\vec v \\approx ${ijk([x, y, 0], 3)}`) +
                ` <button type="button" class="btn small ghost" style="margin-left:6px" data-use>A'ya aktar</button>`;
            co.querySelector("[data-use]").addEventListener("click", () => {
                st.a = `${fmt(x, 3).replace("−", "-")}i ${y < 0 ? "-" : "+"} ${fmt(Math.abs(y), 3)}j`;
                inputs.a.value = st.a;
                render();
            });
        }
        cm.addEventListener("input", convert);
        ca.addEventListener("input", convert);
        convert();
    };

    W._vec = { parseVec, ijk, len, dot, cross };
})(window);
