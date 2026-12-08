/*
 * Bölüm 8 - Potansiyel Enerji ve Enerjinin Korunumu: çoktan seçmeli testler + alıştırma problemleri.
 * Problemler ders notlarındaki (s. 168-197) konulara göre hazırlanmıştır.
 */
(function (global) {
    "use strict";

    const R = String.raw;
    const mc = (q, options, correct, why) => ({ q, options, correct, why });

    const tests = [
        {
            id: "test-8-1", title: "Test · Potansiyel Enerji ve Korunum", sections: ["8.1", "8.2", "8.3"],
            desc: "ΔU = −W, korunumlu kuvvetler, U = mgy, U = ½kx², mekanik enerjinin korunumu.",
            questions: [
                mc(R`Potansiyel enerji değişimi ile korunumlu kuvvetin işi arasındaki bağıntı nedir?`, [R`$\Delta U = -W$`, R`$\Delta U = W$`, R`$\Delta U = W^2$`, R`$\Delta U = 0$`], 0, "Kuvvet pozitif iş yapınca U azalır."),
                mc("Korunumlu bir kuvvetin işi neye bağlıdır?", ["Sadece ilk ve son konuma", "İzlenen yola", "Hıza", "Zamana"], 0, "Yoldan bağımsızdır."),
                mc("Hangisi korunumlu kuvvettir?", ["Yay kuvveti", "Kinetik sürtünme", "Hava direnci", "İtme kuvveti"], 0, "Enerjiyi geri verir."),
                mc(R`3 kg'lık cisim 4 m yükseltiliyor. Potansiyel enerji artışı kaç J'dür? ($g = 10$)`, ["120", "12", "1200", "−120"], 0, R`$mg\Delta y$.`),
                mc(R`$k = 100$ N/m'lik yay 20 cm uzatılmış. Potansiyel enerjisi kaç J'dür?`, ["2", "20", "4", "1"], 0, R`$\tfrac12\cdot100\cdot0{,}04$.`),
                mc(R`Sürtünmesiz ortamda 20 m yükseklikten bırakılan cismin yere çarpma hızı kaç m/s'dir? ($g = 10$)`, ["20", "400", "10", "14,1"], 0, R`$\sqrt{2gh}$.`),
                mc(R`Aynı cisim 15 m yükseklikteyken hızı kaç m/s'dir?`, ["10", "17,3", "5", "15"], 0, R`$\sqrt{2g(20 - 15)}$.`),
                mc(R`Sarkaç $60^\circ$'den bırakılıyor ($L = 2$ m). En alt noktadaki hızı kaç m/s'dir? ($g = 10$)`, ["√20 ≈ 4,47", "2", "√40", "10"], 0, R`$\sqrt{2gL(1 - \cos60^\circ)} = \sqrt{20}$.`),
                mc(R`Aynı sarkaçta ($m = 1$ kg) alt noktadaki ip gerilmesi kaç N'dur?`, ["20", "10", "30", "40"], 0, R`$mg(3 - 2\cos60^\circ) = 10\cdot2$.`),
                mc(R`Sürtünmesiz yüzeyde 2 m/s ile giden 0,5 kg'lık blok $k = 50$ N/m'lik yayı en çok kaç cm sıkıştırır?`, ["20", "10", "40", "2"], 0, R`$x = v\sqrt{m/k} = 2 \cdot 0{,}1$.`),
            ],
        },
        {
            id: "test-8-2", title: "Test · Potansiyel Eğrisi ve Sürtünme", sections: ["8.4", "8.5"],
            desc: "F = −dU/dx, dönüm ve denge noktaları, korunumsuz kuvvetlerin işi.",
            questions: [
                mc(R`$U(x) = 2x^3$ (J) ise $x = 1$ m'de kuvvet kaç N'dur?`, ["−6", "6", "−2", "2"], 0, R`$F = -6x^2$.`),
                mc("Potansiyel enerji eğrisinin minimum noktası ne tür bir dengedir?", ["Kararlı", "Kararsız", "Nötr", "Denge değildir"], 0, "Geri çağırıcı kuvvet oluşur."),
                mc("Dönüm noktalarında hangisi doğrudur?", [R`$K = 0$, $E = U$`, R`$U = 0$`, R`$F = 0$`, R`$E = 0$`], 0, "Cisim bir an durur ve geri döner."),
                mc(R`$dU/dx > 0$ olan bölgede kuvvet hangi yöndedir?`, [R`$-x$`, R`$+x$`, "Sıfır", "Belirlenemez"], 0, R`$F = -dU/dx < 0$.`),
                mc(R`Lennard-Jones potansiyelinde denge uzaklığı hangisidir?`, [R`$2^{1/6}\sigma$`, R`$\sigma$`, R`$2\sigma$`, R`$\sigma/2$`], 0, R`$F = 0 \Rightarrow x^6 = 2\sigma^6$.`),
                mc(R`$U(x, y) = x^2y$ ise $F_y$ nedir?`, [R`$-x^2$`, R`$-2xy$`, R`$x^2$`, R`$2xy$`], 0, R`$-\partial U/\partial y$.`),
                mc("Korunumsuz kuvvet varken mekanik enerjinin değişimi neye eşittir?", ["Korunumsuz kuvvetin işine", "Sıfıra", "Potansiyel enerjiye", "Kinetik enerjiye"], 0, R`$\Delta E_{mek} = W_{korunumsuz}$.`),
                mc(R`10 kg'lık cisim sürtünmeli yüzeyde 6 m/s'den durana kadar kayıyor. Isıya dönüşen enerji kaç J'dür?`, ["180", "60", "360", "30"], 0, R`$\tfrac12\cdot10\cdot36$.`),
                mc(R`$\mu_k = 0{,}25$ olan düzlükte 10 m/s ile giren kayakçı kaç m'de durur? ($g = 10$)`, ["20", "40", "10", "25"], 0, R`$d = v^2/(2\mu_kg)$.`),
                mc("Sürtünmesiz rampadan kayan cismin tabandaki hızı neye bağlı değildir?", ["Rampanın şekline", "Yüksekliğe", "g'ye", "İlk hıza"], 0, R`$v = \sqrt{v_0^2 + 2gh}$.`),
            ],
        },
    ];

    const problemSets = [
        {
            id: "problemler-8", title: "Alıştırma Problemleri · Potansiyel Enerji ve Enerjinin Korunumu", src: "Ders notu konularından · s. 168–197", whole: true,
            sections: ["8.1", "8.2", "8.3", "8.4", "8.5"],
            problems: [
                { no: 1, q: R`0,5 kg'lık bir top yerden 15 m/s hızla yukarı atılıyor ($g = 10$ m/s², sürtünme yok). (a) Maksimum yükseklik? (b) 5 m yükseklikteki hızı?`, a: R`(a) $11{,}25$ m, (b) $\approx 11{,}2$ m/s`, s: [R`(a) $\tfrac12mv_0^2 = mgh \Rightarrow h = 225/20 = 11{,}25$ m.`, R`(b) $v = \sqrt{v_0^2 - 2gy} = \sqrt{225 - 100} \approx 11{,}2$ m/s.`] },
                { no: 2, q: R`Bir lunapark treni 30 m yükseklikteki tepeden 2 m/s ile geçiyor. Sürtünme yoksa 10 m yükseklikteki ikinci tepede hızı nedir? ($g = 10$)`, a: R`$\approx 20{,}1$ m/s`, s: [R`$\tfrac12v_1^2 + gh_1 = \tfrac12v_2^2 + gh_2$.`, R`$v_2 = \sqrt{4 + 2(10)(20)} = \sqrt{404} \approx 20{,}1$ m/s.`] },
                { no: 3, q: R`$k = 600$ N/m'lik düşey yay 10 cm sıkıştırılıp üstüne 0,2 kg'lık top konuyor ve bırakılıyor. Top yayın serbest ucundan ne kadar yükselir? ($g = 10$)`, a: R`$1{,}4$ m (bırakılma noktasından $1{,}5$ m)`, s: [R`$\tfrac12kx^2 = 3$ J $= mgH \Rightarrow H = 3/2 = 1{,}5$ m (bırakılma noktasından).`, R`Yayın serbest ucundan: $1{,}5 - 0{,}1 = 1{,}4$ m.`] },
                { no: 4, q: R`1 m'lik ipe bağlı 0,3 kg'lık sarkaç yataydan ($90^\circ$) bırakılıyor. En alt noktada hızı ve ip gerilmesi nedir? ($g = 10$)`, a: R`$v \approx 4{,}47$ m/s, $\;T = 9$ N`, s: [R`$v = \sqrt{2gL} = \sqrt{20} \approx 4{,}47$ m/s.`, R`$T = mg(3 - 2\cos90^\circ) = 3mg = 9$ N.`] },
                { no: 5, q: R`Atwood düzeneğinde 2 kg ve 6 kg'lık bloklar aynı seviyede durgun bırakılıyor. Bloklar arası düşey uzaklık 1 m olduğunda hızları nedir? ($g = 10$)`, a: R`$v = \sqrt5 \approx 2{,}24$ m/s`, s: [R`Her blok $0{,}5$ m hareket eder: 6 kg iner, 2 kg çıkar.`, R`$(6 - 2)(10)(0{,}5) = \tfrac12(8)v^2 \Rightarrow 20 = 4v^2 \Rightarrow v = \sqrt5 \approx 2{,}24$ m/s.`] },
                { no: 6, q: R`Bir cismin potansiyel enerjisi $U(x) = x^3 - 3x$ (J). Denge noktalarını bulup türlerini belirleyiniz.`, a: R`$x = 1$ (kararlı), $x = -1$ (kararsız)`, s: [R`$F = -dU/dx = -(3x^2 - 3) = 0 \Rightarrow x = \pm1$.`, R`$U'' = 6x$: $x = 1$'de $U'' > 0$ (minimum, kararlı); $x = -1$'de $U'' < 0$ (maksimum, kararsız).`] },
                { no: 7, q: R`Problem 6'daki cismin mekanik enerjisi $E = 0$ J ise $x$ ekseninin hangi bölgesinde hareket edebilir? (İzinli bölgeyi ve dönüm noktalarını bulunuz.)`, a: R`$0 \le x \le \sqrt3$ (ve $x \le -\sqrt3$)`, s: [R`$U = E$: $x^3 - 3x = 0 \Rightarrow x = 0, \pm\sqrt3$.`, R`$U \le 0$ olan bölgeler: $x \le -\sqrt3$ ve $0 \le x \le \sqrt3$. Kararlı nokta $x = 1$ çevresindeki bölge $[0, \sqrt3]$'tür.`] },
                { no: 8, q: R`2 kg'lık blok $37^\circ$'lik eğik düzlemde 5 m kayıyor; $\mu_k = 0{,}25$. Tepede durgunsa tabandaki hızı nedir? ($g = 10$, $\sin37^\circ = 0{,}6$)`, a: R`$v \approx 6{,}32$ m/s`, s: [R`$mgh = 2(10)(3) = 60$ J.`, R`$W_f = -\mu_kmg\cos\theta\,d = -0{,}25(20)(0{,}8)(5) = -20$ J.`, R`$\tfrac12(2)v^2 = 40 \Rightarrow v = \sqrt{40} \approx 6{,}32$ m/s.`] },
                { no: 9, q: R`3 kg'lık blok 8 m/s ile sürtünmeli yatay yüzeyde ($\mu_k = 0{,}2$) 5 m kaydıktan sonra $k = 1000$ N/m'lik bir yaya çarpıyor. Yayın maksimum sıkışması nedir? (Yaydaki sıkışma sırasındaki sürtünmeyi ihmal ediniz, $g = 10$.)`, a: R`$x \approx 0{,}36$ m`, s: [R`Yaya ulaşırken: $\tfrac12(3)v^2 = 96 - 0{,}2(30)(5) = 66 \Rightarrow v^2 = 44$.`, R`$\tfrac12(1000)x^2 = 66 \Rightarrow x = \sqrt{0{,}132} \approx 0{,}36$ m.`] },
                { no: 10, q: R`60 kg'lık paraşütçü 1000 m yükseklikten atlıyor ve yere 5 m/s ile iniyor. Hava direncinin yaptığı iş nedir? ($g = 10$)`, a: R`$W \approx -5{,}99 \times 10^{5}$ J`, s: [R`$\Delta K = \tfrac12(60)(25) = 750$ J, $\;\Delta U = -60(10)(1000) = -6 \times 10^5$ J.`, R`$W = \Delta K + \Delta U = 750 - 600\,000 \approx -5{,}99 \times 10^{5}$ J.`] },
            ],
        },
    ];

    global.PRACTICE = global.PRACTICE || { tests: [], problemSets: [] };
    tests.forEach((t) => (t.chapter = "potansiyel-enerji"));
    problemSets.forEach((s) => (s.chapter = "potansiyel-enerji"));
    global.PRACTICE.tests.push(...tests);
    global.PRACTICE.problemSets.push(...problemSets);
})(window);
