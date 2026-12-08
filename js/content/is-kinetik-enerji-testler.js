/*
 * Bölüm 7 - Kinetik Enerji ve İş: çoktan seçmeli testler + alıştırma problemlerinin çözümleri.
 * Problemler ders notlarındaki (s. 142-167) konulara göre hazırlanmıştır.
 */
(function (global) {
    "use strict";

    const R = String.raw;
    const mc = (q, options, correct, why) => ({ q, options, correct, why });

    const tests = [
        {
            id: "test-7-1", title: "Test · İş ve Kinetik Enerji", sections: ["7.1", "7.2"],
            desc: "Kinetik enerji, sabit kuvvetin işi, skaler çarpım, net iş, iş-kinetik enerji teoremi, yerçekiminin işi.",
            questions: [
                mc("Joule hangi birimlere eşittir?", ["kg·m²/s²", "kg·m/s²", "kg·m/s", "N/m"], 0, R`$\tfrac12mv^2$.`),
                mc(R`4 kg'lık cismin hızı 5 m/s ise kinetik enerjisi kaç J'dür?`, ["50", "100", "20", "10"], 0, R`$\tfrac12\cdot4\cdot25$.`),
                mc(R`Kuvvet ile yer değiştirme arasındaki açı $120^\circ$ ise iş için ne söylenebilir?`, ["Negatiftir", "Pozitiftir", "Sıfırdır", "Açıya bağlı değildir"], 0, R`$\cos120^\circ < 0$.`),
                mc(R`$\vec F = 2\,\hat i + 3\,\hat j$ N, $\;\vec d = 4\,\hat i - 2\,\hat j$ m ise iş kaç J'dür?`, ["2", "14", "−2", "8"], 0, R`$8 - 6$.`),
                mc("Düzgün dairesel harekette merkezcil kuvvetin yaptığı iş nedir?", ["Sıfır", "Pozitif", "Negatif", R`$mv^2$`], 0, "Kuvvet hıza (yer değiştirmeye) hep diktir."),
                mc(R`3 kg'lık durgun cisme sürtünmesiz yatayda 6 N'luk kuvvet 4 m boyunca etkiyor. Son hızı kaç m/s'dir?`, ["4", "16", "8", "2"], 0, R`$24 = \tfrac32v^2$.`),
                mc(R`10 m/s ile kayan 2 kg'lık disk sürtünmeyle duruyor. Sürtünmenin yaptığı iş kaç J'dür?`, ["−100", "100", "−200", "−20"], 0, R`$\Delta K = 0 - 100$.`),
                mc(R`5 kg'lık bir cisim 4 m yukarı kaldırılıyor. Yerçekiminin işi kaç J'dür? ($g = 10$)`, ["−200", "200", "0", "−20"], 0, R`$-mgd$.`),
                mc("Bir cismin hızı sabitse aşağıdakilerden hangisi kesinlikle doğrudur?", ["Net iş sıfırdır", "Hiçbir kuvvet iş yapmaz", "Sürtünme yoktur", "Kinetik enerji sıfırdır"], 0, R`$\Delta K = 0$.`),
                mc("İş-kinetik enerji teoremi neyi söyler?", [R`$W_{net} = \Delta K$`, R`$W = Fd$`, R`$K = mv$`, R`$P = W/t$`], 0, "Net iş = kinetik enerji değişimi."),
            ],
        },
        {
            id: "test-7-2", title: "Test · Değişken Kuvvet, Yay ve Güç", sections: ["7.3", "7.4"],
            desc: "F-x grafiğinin altındaki alan, integral ile iş, Hooke yasası, yay kuvvetinin işi, güç.",
            questions: [
                mc("F-x grafiğinin altındaki alan neyi verir?", ["İşi", "Gücü", "Momentumu", "İvmeyi"], 0, R`$W = \int F\,dx$.`),
                mc(R`$F = 2x$ (N) kuvvetinin $x = 1$ m'den $x = 3$ m'ye işi kaç J'dür?`, ["8", "9", "4", "6"], 0, R`$x^2\big|_1^3 = 9 - 1$.`),
                mc("Hooke yasası hangisidir?", [R`$F = -kx$`, R`$F = kx^2$`, R`$F = mg$`, R`$F = -\tfrac12kx^2$`], 0, "Geri çağırıcı doğrusal kuvvet."),
                mc(R`Bir yaya 30 N asılınca 6 cm uzuyor. Yay sabiti kaç N/m'dir?`, ["500", "5", "180", "50"], 0, R`$k = 30/0{,}06$.`),
                mc(R`$k = 800$ N/m'lik yayı 0'dan 10 cm sıkıştırmak için yapılması gereken iş kaç J'dür?`, ["4", "8", "40", "0,4"], 0, R`$\tfrac12\cdot800\cdot0{,}01$.`),
                mc(R`Yay $x_i = 0{,}1$ m'den $x_s = 0{,}2$ m'ye uzatılırken yay kuvvetinin işi ($k = 100$ N/m)?`, ["−1,5 J", "1,5 J", "−2 J", "−0,5 J"], 0, R`$\tfrac12\cdot100(0{,}01 - 0{,}04)$.`),
                mc("Bir motor 2 kW gücünde. 30 s'de yaptığı iş kaç kJ'dür?", ["60", "15", "600", "6"], 0, R`$W = Pt$.`),
                mc("Kilowatt-saat neyin birimidir?", ["Enerji (iş)", "Güç", "Kuvvet", "Zaman"], 0, R`$1$ kW·sa $= 3{,}6 \times 10^6$ J.`),
                mc(R`Sabit hızla 3 m/s ile çekilen bir kutuda ip gerilmesi 200 N ise gücü kaç W'tır?`, ["600", "66,7", "200", "1800"], 0, R`$P = Fv$.`),
                mc(R`Güç ile kuvvet ve hız arasındaki bağıntı hangisidir?`, [R`$P = \vec F\cdot\vec v$`, R`$P = \vec F\times\vec v$`, R`$P = F/v$`, R`$P = Fv^2$`], 0, R`$P = Fv\cos\varphi$.`),
            ],
        },
    ];

    const problemSets = [
        {
            id: "problemler-7", title: "Alıştırma Problemleri · Kinetik Enerji ve İş", src: "Ders notu konularından · s. 142–167", whole: true,
            sections: ["7.1", "7.2", "7.3", "7.4"],
            problems: [
                { no: 1, q: R`40 kg'lık bir sandık yatayla $30^\circ$ açı yapan 100 N'luk kuvvetle yatayda 8 m çekiliyor. $\mu_k = 0{,}2$ ($g = 10$ m/s²). Her kuvvetin işini ve net işi bulunuz.`, a: R`$W_F \approx 693$ J, $W_f = -560$ J, $W_{mg} = W_N = 0$, $W_{net} \approx 133$ J`, s: [R`$W_F = 100 \cdot 8\cos30^\circ \approx 692{,}8$ J.`, R`$N = 400 - 100\sin30^\circ = 350$ N, $f_k = 70$ N, $W_f = -70 \cdot 8 = -560$ J.`, R`$mg$ ve $N$ harekete dik: iş yapmaz.`, R`$W_{net} \approx 692{,}8 - 560 \approx 133$ J.`] },
                { no: 2, q: R`Problem 1'deki sandık durgun başladıysa 8 m sonundaki hızı nedir?`, a: R`$v \approx 2{,}58$ m/s`, s: [R`$W_{net} = \tfrac12mv^2 \Rightarrow 133 = 20v^2$.`, R`$v = \sqrt{6{,}64} \approx 2{,}58$ m/s.`] },
                { no: 3, q: R`0,15 kg'lık bir beyzbol topu 40 m/s ile atılıyor. Topu yakalayan oyuncunun eldiveni top 0,2 m'de durana kadar geri gidiyor. Eldivenin topa uyguladığı ortalama kuvvet nedir?`, a: R`$600$ N`, s: [R`$\Delta K = 0 - \tfrac12(0{,}15)(1600) = -120$ J.`, R`$W = -F d \Rightarrow F = 120/0{,}2 = 600$ N.`] },
                { no: 4, q: R`Bir cisim üzerindeki kuvvet $F(x) = 6x - 3x^2$ (N). $x = 0$'dan $x = 3$ m'ye kuvvetin işini bulunuz.`, a: R`$W = 0$`, s: [R`$W = \displaystyle\int_0^3(6x - 3x^2)\,dx = \left[3x^2 - x^3\right]_0^3$.`, R`$= 27 - 27 = 0$: pozitif ve negatif alanlar birbirini götürür.`] },
                { no: 5, q: R`$\vec F = (2y\,\hat i + x^2\,\hat j)$ N kuvveti bir cismi orijinden önce $x$ ekseni boyunca $(2, 0)$'a, sonra düşey olarak $(2, 3)$'e taşıyor. Toplam işi bulunuz.`, a: R`$W = 12$ J`, s: [R`1. kısım ($y = 0$, $dy = 0$): $\int_0^2 2(0)\,dx = 0$.`, R`2. kısım ($x = 2$, $dx = 0$): $\int_0^3 (2)^2\,dy = 12$ J.`, R`Toplam: $12$ J.`] },
                { no: 6, q: R`Bir yayı 4 cm uzatmak için 2 J iş yapmak gerekiyor. Yayı 4 cm'den 8 cm'ye uzatmak için ne kadar iş gerekir?`, a: R`$6$ J`, s: [R`$\tfrac12k(0{,}04)^2 = 2 \Rightarrow k = 2500$ N/m.`, R`$W = \tfrac12k(0{,}08^2 - 0{,}04^2) = 1250(0{,}0048) = 6$ J.`] },
                { no: 7, q: R`2 kg'lık bir blok sürtünmesiz yatay yüzeyde 3 m/s ile $k = 800$ N/m'lik bir yaya çarpıyor. Maksimum sıkışma nedir?`, a: R`$x_m = 0{,}15$ m`, s: [R`$\tfrac12kx_m^2 = \tfrac12mv^2 \Rightarrow x_m = v\sqrt{m/k} = 3\sqrt{2/800} = 3(0{,}05)$.`] },
                { no: 8, q: R`0,5 kg'lık bir blok $k = 50$ N/m'lik yaya bağlıdır; yay 20 cm sıkıştırılıp bırakılıyor. Yüzeydeki sürtünme kuvveti sabit 1 N ise blok dengeden geçerken hızı ne olur?`, a: R`$v = \sqrt{3{,}2} \approx 1{,}79$ m/s`, s: [R`$W_{yay} = \tfrac12(50)(0{,}04) = 1$ J.`, R`$W_f = -1(0{,}2) = -0{,}2$ J.`, R`$\tfrac12(0{,}5)v^2 = 0{,}8 \Rightarrow v^2 = 3{,}2 \Rightarrow v \approx 1{,}79$ m/s.`] },
                { no: 9, q: R`700 kg'lık bir asansör 10 s'de 20 m sabit hızla yükseliyor (sürtünme yok, $g = 10$ m/s²). Motorun gücü nedir?`, a: R`$P = 14$ kW`, s: [R`$T = mg = 7000$ N, $\;v = 2$ m/s.`, R`$P = Tv = 14\,000$ W.`] },
                { no: 10, q: R`Bir araç motoru 60 kW'lık sabit güçle çalışıyor. Toplam direnç kuvveti 2000 N ise aracın ulaşabileceği en büyük sabit hız nedir?`, a: R`$30$ m/s ($108$ km/sa)`, s: [R`Sabit hızda motor kuvveti = direnç kuvveti = 2000 N.`, R`$v = P/F = 60\,000/2000 = 30$ m/s.`] },
            ],
        },
    ];

    global.PRACTICE = global.PRACTICE || { tests: [], problemSets: [] };
    tests.forEach((t) => (t.chapter = "is-kinetik-enerji"));
    problemSets.forEach((s) => (s.chapter = "is-kinetik-enerji"));
    global.PRACTICE.tests.push(...tests);
    global.PRACTICE.problemSets.push(...problemSets);
})(window);
