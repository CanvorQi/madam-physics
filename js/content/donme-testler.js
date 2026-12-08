/*
 * Bölüm 10 - Dönme: çoktan seçmeli testler + alıştırma problemleri.
 * Problemler ders notlarındaki (s. 235-270) konulara göre hazırlanmıştır.
 */
(function (global) {
    "use strict";

    const R = String.raw;
    const mc = (q, options, correct, why) => ({ q, options, correct, why });

    const tests = [
        {
            id: "test-10-1", title: "Test · Dönme Kinematiği", sections: ["10.1", "10.2", "10.3"],
            desc: "θ, ω, α; sabit açısal ivmeli dönme; v = ωr, aₜ = αr, aᵣ = ω²r.",
            questions: [
                mc("180° kaç radyandır?", ["π", "2π", "π/2", "180"], 0, R`$360^\circ = 2\pi$.`),
                mc(R`$\theta(t) = 2t^3$ rad ise $t = 1$ s'de açısal ivme kaç rad/s²'dir?`, ["12", "6", "2", "18"], 0, R`$\alpha = 12t$.`),
                mc(R`Bir çark 4 rad/s'den 20 rad/s'ye 8 s'de düzgün hızlanıyor. Açısal ivmesi kaç rad/s²'dir?`, ["2", "2,5", "16", "0,5"], 0, R`$16/8$.`),
                mc("Aynı çark bu sürede kaç radyan döner?", ["96", "128", "160", "64"], 0, R`$\dfrac{4 + 20}{2}\cdot8$.`),
                mc(R`10 rad/s ile dönen bir disk $-2$ rad/s² ile yavaşlıyor. Durana kadar kaç radyan döner?`, ["25", "50", "5", "100"], 0, R`$\omega_0^2 = 2|\alpha|\Delta\theta$.`),
                mc(R`Yarıçapı 0,4 m olan tekerlek 5 rad/s ile dönüyor. Kenarındaki noktanın hızı kaç m/s'dir?`, ["2", "12,5", "0,08", "5,4"], 0, R`$v = \omega r$.`),
                mc("Aynı noktanın merkezcil ivmesi kaç m/s²'dir?", ["10", "2", "62,5", "4"], 0, R`$\omega^2r = 25 \cdot 0{,}4$.`),
                mc("Dönen katı cisim üzerindeki tüm noktalar için hangisi aynıdır?", ["Açısal hız", "Çizgisel hız", "Merkezcil ivme", "Aldığı yol"], 0, "Katı cisim: tüm noktalar aynı θ, ω, α."),
                mc(R`Frekansı 50 Hz olan bir motorun açısal hızı kaç rad/s'dir?`, ["100π", "50", "50π", "25π"], 0, R`$\omega = 2\pi f$.`),
                mc("Sabit açısal hızla dönen tekerleğin kenarındaki noktanın teğetsel ivmesi nedir?", ["Sıfır", "ω²r", "ωr", "g"], 0, R`$a_t = r\alpha$, $\alpha = 0$.`),
            ],
        },
        {
            id: "test-10-2", title: "Test · Eylemsizlik Momenti, Tork ve Enerji", sections: ["10.4", "10.5", "10.6", "10.7"],
            desc: "K = ½Iω², I tablosu, paralel eksen, τ = rF sinφ, τ = Iα, W = ∫τdθ, P = τω.",
            questions: [
                mc(R`1 m'lik hafif çubuğun uçlarında 2'şer kg kütle var. Ortadan dik eksene göre $I$ kaç kg·m²'dir?`, ["1", "2", "4", "0,5"], 0, R`$2 \cdot 2 \cdot 0{,}5^2$.`),
                mc("Kütlesi 4 kg, yarıçapı 0,5 m olan dolu diskin (simetri ekseni) I'sı kaç kg·m²'dir?", ["0,5", "1", "0,25", "2"], 0, R`$\tfrac12\cdot4\cdot0{,}25$.`),
                mc(R`Aynı disk 10 rad/s ile dönerse dönme kinetik enerjisi kaç J'dür?`, ["25", "50", "5", "100"], 0, R`$\tfrac12\cdot0{,}5\cdot100$.`),
                mc(R`Kütle merkezinden geçen eksene göre $I_{km} = 2$ kg·m² olan 3 kg'lık cisim için, 1 m uzaktaki paralel eksene göre $I$ kaç kg·m²'dir?`, ["5", "3", "2", "11"], 0, R`$2 + 3 \cdot 1^2$.`),
                mc("Hangisi aynı M ve R için en küçük eylemsizlik momentine sahiptir?", ["Dolu küre", "Halka", "Disk", "Küresel kabuk"], 0, R`$\tfrac25 < \tfrac12 < \tfrac23 < 1$.`),
                mc(R`0,3 m'lik bir anahtara dik olarak 40 N uygulanıyor. Tork kaç N·m'dir?`, ["12", "133", "40", "1,2"], 0, R`$rF$.`),
                mc(R`Aynı kuvvet anahtarla $30^\circ$ açı yaparsa tork kaç N·m olur?`, ["6", "12", "10,4", "3"], 0, R`$12\sin30^\circ$.`),
                mc(R`$I = 4$ kg·m² olan bir çarka 8 N·m net tork uygulanıyor. Açısal ivme kaç rad/s²'dir?`, ["2", "32", "0,5", "12"], 0, R`$\tau/I$.`),
                mc(R`Duran bir tekerlek ($I = 2$ kg·m²) 6 rad/s'ye çıkarılıyor. Yapılan iş kaç J'dür?`, ["36", "12", "72", "18"], 0, R`$\tfrac12\cdot2\cdot36$.`),
                mc(R`Ucundan dönebilen $L$ uzunluklu çubuk yataydan bırakılınca ilk açısal ivmesi nedir?`, [R`$\dfrac{3g}{2L}$`, R`$\dfrac gL$`, R`$\dfrac{g}{2L}$`, R`$\dfrac{3g}{L}$`], 0, R`$Mg\dfrac L2 = \tfrac13ML^2\alpha$.`),
            ],
        },
    ];

    const problemSets = [
        {
            id: "problemler-10", title: "Alıştırma Problemleri · Dönme", src: "Ders notu konularından · s. 235–270", whole: true,
            sections: ["10.1", "10.2", "10.3", "10.4", "10.5", "10.6", "10.7"],
            problems: [
                { no: 1, q: R`Bir çarkın açısal konumu $\theta(t) = 2 + 4t^2 - t^3$ rad ile veriliyor. $t = 2$ s anında açısal hızı ve açısal ivmesi nedir?`, a: R`$\omega = 4$ rad/s, $\;\alpha = -4$ rad/s²`, s: [R`$\omega = 8t - 3t^2 \Rightarrow \omega(2) = 16 - 12 = 4$ rad/s.`, R`$\alpha = 8 - 6t \Rightarrow \alpha(2) = -4$ rad/s².`] },
                { no: 2, q: R`Dakikada 1200 tur atan bir motor kapatılınca 20 s'de düzgün yavaşlayarak duruyor. Açısal ivmesini ve durana kadar attığı tur sayısını bulunuz.`, a: R`$\alpha \approx -6{,}28$ rad/s², $\;200$ tur`, s: [R`$\omega_0 = 1200 \cdot \dfrac{2\pi}{60} = 40\pi \approx 125{,}7$ rad/s.`, R`$\alpha = \dfrac{0 - 40\pi}{20} = -2\pi \approx -6{,}28$ rad/s².`, R`$\Delta\theta = \dfrac{\omega_0}{2}t = 20\pi \cdot 20 = 400\pi$ rad $= 200$ tur.`] },
                { no: 3, q: R`Yarıçapı 0,5 m olan bir tekerlek durgun hâlden 2 rad/s² ile hızlanıyor. $t = 3$ s'de kenarındaki bir noktanın teğetsel, radyal ve toplam ivmesini bulunuz.`, a: R`$a_t = 1$, $a_r = 18$, $a \approx 18{,}0$ m/s²`, s: [R`$\omega = \alpha t = 6$ rad/s.`, R`$a_t = r\alpha = 1$ m/s²; $\;a_r = \omega^2r = 36 \cdot 0{,}5 = 18$ m/s².`, R`$a = \sqrt{1 + 324} \approx 18{,}03$ m/s².`] },
                { no: 4, q: R`Kütleleri 1 kg, 2 kg ve 3 kg olan üç parçacık $x$ ekseni üzerinde sırasıyla $x = 0$, $x = 1$ m ve $x = 2$ m'dedir. Sistemin (a) $x = 0$'dan, (b) kütle merkezinden geçen $y$-eksenine paralel eksene göre eylemsizlik momentini bulunuz.`, a: R`(a) $14$ kg·m², (b) $\approx 3{,}33$ kg·m²`, s: [R`(a) $I = 1(0) + 2(1)^2 + 3(2)^2 = 14$ kg·m².`, R`$x_{km} = \dfrac{0 + 2 + 6}{6} = \dfrac43$ m.`, R`(b) Paralel eksen: $I_{km} = I - Mh^2 = 14 - 6\left(\dfrac43\right)^2 = 14 - 10{,}67 \approx 3{,}33$ kg·m².`] },
                { no: 5, q: R`Kütlesi 3 kg, yarıçapı 0,2 m olan dolu bir küre 30 rad/s ile kendi ekseni etrafında dönüyor. Dönme kinetik enerjisi nedir?`, a: R`$K = 21{,}6$ J`, s: [R`$I = \tfrac25MR^2 = \tfrac25(3)(0{,}04) = 0{,}048$ kg·m².`, R`$K = \tfrac12(0{,}048)(900) = 21{,}6$ J.`] },
                { no: 6, q: R`Kütlesi 6 kg ve uzunluğu 2 m olan bir çubuğun ucundan 0,5 m içeride (çubuğa dik) geçen eksene göre eylemsizlik momentini bulunuz.`, a: R`$I = 3{,}5$ kg·m²`, s: [R`$I_{km} = \tfrac1{12}(6)(4) = 2$ kg·m².`, R`KM'ye uzaklık $h = 1 - 0{,}5 = 0{,}5$ m: $I = 2 + 6(0{,}25) = 3{,}5$ kg·m².`] },
                { no: 7, q: R`Bir kapı kolu menteşeden 0,8 m uzaktadır. Kapıya 25 N kuvvet, kapı yüzeyiyle $60^\circ$ açı yapacak şekilde uygulanıyor. Tork nedir? Aynı torku menteşeden 0,4 m uzakta dik kuvvetle sağlamak için kaç N gerekir?`, a: R`$\tau \approx 17{,}3$ N·m; $\;\approx 43{,}3$ N`, s: [R`$\tau = rF\sin\phi = 0{,}8 \times 25 \times \sin60^\circ \approx 17{,}3$ N·m.`, R`$F' = \tau / 0{,}4 \approx 43{,}3$ N.`] },
                { no: 8, q: R`Kütlesi 4 kg, yarıçapı 0,2 m olan disk biçimli makaraya sarılı ipin ucunda 1 kg'lık kütle asılıdır. Sistem serbest bırakılıyor ($g = 9{,}8$ m/s²). İvmeyi, gerilmeyi ve 2 s sonraki açısal hızı bulunuz.`, a: R`$a \approx 3{,}27$ m/s², $\;T \approx 6{,}53$ N, $\;\omega \approx 32{,}7$ rad/s`, s: [R`$I = \tfrac12(4)(0{,}04) = 0{,}08$ kg·m²; $\;I/(mR^2) = 0{,}08/0{,}04 = 2$.`, R`$a = \dfrac{g}{1 + 2} \approx 3{,}27$ m/s²; $\;T = m(g - a) \approx 6{,}53$ N.`, R`$\alpha = a/R \approx 16{,}3$ rad/s²; $\;\omega = \alpha t \approx 32{,}7$ rad/s.`] },
                { no: 9, q: R`Ucundan menteşeli 1,5 m'lik düzgün bir çubuk yatay konumdan serbest bırakılıyor ($g = 9{,}8$ m/s²). Düşey konumdan geçerken açısal hızı ve uç noktasının hızı nedir?`, a: R`$\omega \approx 4{,}43$ rad/s, $\;v_{uç} \approx 6{,}64$ m/s`, s: [R`$\omega = \sqrt{3g/L} = \sqrt{29{,}4/1{,}5} = \sqrt{19{,}6} \approx 4{,}43$ rad/s.`, R`$v_{uç} = L\omega \approx 6{,}64$ m/s.`] },
                { no: 10, q: R`Bir elektrik motoru 0,5 kg·m²'lik bir volanı 4 s içinde durgun hâlden 120 rad/s'ye sabit torkla çıkarıyor. (a) Torku, (b) yapılan işi, (c) son andaki gücü bulunuz.`, a: R`(a) $15$ N·m, (b) $3600$ J, (c) $1800$ W`, s: [R`(a) $\alpha = 120/4 = 30$ rad/s²; $\;\tau = I\alpha = 15$ N·m.`, R`(b) $W = \Delta K = \tfrac12(0{,}5)(120)^2 = 3600$ J.`, R`(c) $P = \tau\omega = 15 \times 120 = 1800$ W.`] },
            ],
        },
    ];

    global.PRACTICE = global.PRACTICE || { tests: [], problemSets: [] };
    tests.forEach((t) => (t.chapter = "donme"));
    problemSets.forEach((s) => (s.chapter = "donme"));
    global.PRACTICE.tests.push(...tests);
    global.PRACTICE.problemSets.push(...problemSets);
})(window);
