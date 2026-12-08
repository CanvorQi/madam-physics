/*
 * Bölüm 9 - Kütle Merkezi ve Çizgisel Momentum: çoktan seçmeli testler + alıştırma problemleri.
 * Problemler ders notlarındaki (s. 198-234) konulara göre hazırlanmıştır.
 */
(function (global) {
    "use strict";

    const R = String.raw;
    const mc = (q, options, correct, why) => ({ q, options, correct, why });

    const tests = [
        {
            id: "test-9-1", title: "Test · Kütle Merkezi, Momentum ve İtme", sections: ["9.1", "9.2", "9.3", "9.4"],
            desc: "Kütle merkezi, Ma_km = F_net, p = mv, itme ve ortalama kuvvet.",
            questions: [
                mc(R`1 kg'lık kütle $x = 1$ m'de, 3 kg'lık kütle $x = 5$ m'de. Kütle merkezi kaç m'dedir?`, ["4", "3", "2", "4,5"], 0, R`$\dfrac{1 + 15}{4}$.`),
                mc(R`2 kg $(0, 0)$, 2 kg $(4, 0)$ ve 4 kg $(2, 4)$ noktalarında. Kütle merkezi nerededir?`, ["(2, 2)", "(2, 4)", "(2, 1)", "(3, 2)"], 0, R`$x = 16/8$, $y = 16/8$.`),
                mc(R`Kütlesi $M$, uzunluğu $L$ olan homojen çubuğun kütle merkezi uçtan ne kadar uzaktadır?`, [R`$L/2$`, R`$L/3$`, R`$2L/3$`, R`$L$`], 0, "Simetri merkezi."),
                mc("Bir sistemin kütle merkezinin ivmesini ne belirler?", ["Sadece dış kuvvetlerin toplamı", "Sadece iç kuvvetler", "İç ve dış kuvvetlerin toplamı", "Sistemin hızı"], 0, R`İç kuvvetler (3. yasa) birbirini götürür.`),
                mc(R`3 kg'lık cisim 4 m/s hızla gidiyor. Momentumu kaç kg·m/s'dir?`, ["12", "24", "7", "0,75"], 0, R`$p = mv$.`),
                mc(R`1 kg, $(3\,\hat i)$ m/s ve 2 kg, $(-3\,\hat j)$ m/s ile gidiyor. Sistemin momentumu nedir?`, [R`$3\,\hat i - 6\,\hat j$ kg·m/s`, R`$3\,\hat i + 6\,\hat j$ kg·m/s`, R`$-3\,\hat i$ kg·m/s`, R`$0$`], 0, R`$\vec P = \sum m_i\vec v_i$.`),
                mc(R`Bir cisme 0,02 s boyunca ortalama 500 N kuvvet etkiyor. İtme kaç N·s'dir?`, ["10", "25 000", "500", "0,04"], 0, R`$J = F\Delta t$.`),
                mc(R`0,5 kg'lık top 8 m/s ile duvara dik çarpıp 6 m/s ile geri dönüyor. İtmenin büyüklüğü kaç kg·m/s'dir?`, ["7", "1", "14", "3,5"], 0, R`$0{,}5(6 + 8)$.`),
                mc(R`Aynı top için temas süresi 7 ms ise ortalama kuvvet kaç N'dur?`, ["1000", "100", "7", "49"], 0, R`$7/0{,}007$.`),
                mc("Kuvvet-zaman grafiğinin altındaki alan neyi verir?", ["İtmeyi (momentum değişimini)", "İşi", "Gücü", "Kinetik enerjiyi"], 0, R`$J = \int F\,dt$.`),
            ],
        },
        {
            id: "test-9-2", title: "Test · Korunum, Çarpışmalar ve Roketler", sections: ["9.5", "9.6", "9.7"],
            desc: "Momentumun korunumu, esnek ve esnek olmayan çarpışmalar, iki boyutta çarpışma, roket denklemleri.",
            questions: [
                mc("Hangi durumda bir sistemin toplam momentumu korunur?", ["Net dış kuvvet sıfırsa", "Net iç kuvvet sıfırsa", "Kinetik enerji korunuyorsa", "Cisimler durgunsa"], 0, R`$d\vec P/dt = \vec F_{net,dış}$.`),
                mc(R`4 kg'lık tüfekten 10 g'lık mermi 400 m/s ile çıkıyor. Tüfeğin geri tepme hızı kaç m/s'dir?`, ["1", "4", "0,1", "40"], 0, R`$0{,}01 \cdot 400/4$.`),
                mc(R`3 kg'lık araba 4 m/s ile duran 1 kg'lık arabaya çarpıp yapışıyor. Ortak hız kaç m/s'dir?`, ["3", "4", "1", "12"], 0, R`$12/4$.`),
                mc("Önceki çarpışmada kinetik enerji kaybı kaç J'dür?", ["6", "24", "18", "0"], 0, R`$K_i = 24$, $K_s = \tfrac12\cdot4\cdot9 = 18$.`),
                mc("Esnek çarpışmada hangileri korunur?", ["Momentum ve kinetik enerji", "Sadece momentum", "Sadece kinetik enerji", "Hiçbiri"], 0, "Tanım."),
                mc(R`Esnek çarpışmada 1 kg'lık top 6 m/s ile duran 2 kg'lık topa çarpıyor. İlk topun son hızı kaç m/s'dir?`, ["−2", "2", "0", "4"], 0, R`$\dfrac{1 - 2}{3}\cdot6$.`),
                mc("Aynı çarpışmada ikinci topun son hızı kaç m/s'dir?", ["4", "2", "6", "3"], 0, R`$\dfrac{2\cdot1}{3}\cdot6$.`),
                mc(R`20 g'lık mermi 2 kg'lık balistik sarkaca saplanıyor ve sarkaç 5 cm yükseliyor. Merminin hızı kaç m/s'dir? ($g = 10$)`, ["101", "1", "50", "202"], 0, R`$\dfrac{2{,}02}{0{,}02}\sqrt{2 \cdot 10 \cdot 0{,}05} = 101 \cdot 1$.`),
                mc("İki boyutta çarpışmada momentum korunumu nasıl uygulanır?", ["x ve y bileşenleri için ayrı ayrı", "Sadece büyüklükler için", "Sadece hareket yönünde", "Uygulanamaz"], 0, "Momentum vektördür."),
                mc(R`$v_{bağıl} = 2000$ m/s, $M_i/M_s = e^2$ olan roketin hız artışı kaç m/s'dir?`, ["4000", "2000", "14 800", "1000"], 0, R`$2000 \ln e^2$.`),
            ],
        },
    ];

    const problemSets = [
        {
            id: "problemler-9", title: "Alıştırma Problemleri · Kütle Merkezi ve Çizgisel Momentum", src: "Ders notu konularından · s. 198–234", whole: true,
            sections: ["9.1", "9.2", "9.3", "9.4", "9.5", "9.6", "9.7"],
            problems: [
                { no: 1, q: R`Kütleleri 2 kg, 3 kg ve 5 kg olan üç parçacık sırasıyla $(0, 0)$, $(4, 0)$ ve $(0, 2)$ m noktalarındadır. Kütle merkezini bulunuz.`, a: R`$\vec r_{km} = 1{,}2\,\hat i + 1{,}0\,\hat j$ m`, s: [R`$M = 10$ kg.`, R`$x_{km} = \dfrac{0 + 12 + 0}{10} = 1{,}2$ m.`, R`$y_{km} = \dfrac{0 + 0 + 10}{10} = 1{,}0$ m.`] },
                { no: 2, q: R`Uzunluğu $L = 2$ m olan bir çubuğun çizgisel yoğunluğu $\lambda = 3x^2$ kg/m'dir ($x$ sol uçtan). Kütlesini ve kütle merkezini bulunuz.`, a: R`$M = 8$ kg, $\;x_{km} = 1{,}5$ m`, s: [R`$M = \displaystyle\int_0^2 3x^2\,dx = x^3\Big|_0^2 = 8$ kg.`, R`$x_{km} = \dfrac1M\displaystyle\int_0^2 3x^3\,dx = \dfrac18\cdot\dfrac{3x^4}{4}\Big|_0^2 = \dfrac18\cdot12 = 1{,}5$ m.`] },
                { no: 3, q: R`Kütleleri 1 kg ve 4 kg olan iki cismin hızları sırasıyla $(5\,\hat i)$ m/s ve $(-\hat i + 2\,\hat j)$ m/s'dir. Sistemin momentumunu ve kütle merkezinin hızını bulunuz.`, a: R`$\vec P = \hat i + 8\,\hat j$ kg·m/s, $\;\vec v_{km} = 0{,}2\,\hat i + 1{,}6\,\hat j$ m/s`, s: [R`$\vec P = 1(5\,\hat i) + 4(-\hat i + 2\,\hat j) = \hat i + 8\,\hat j$ kg·m/s.`, R`$\vec v_{km} = \vec P/M = (\hat i + 8\,\hat j)/5$.`] },
                { no: 4, q: R`Durgun hâldeki 6 kg'lık bir bomba iki parçaya ayrılıyor. 2 kg'lık parça $+x$ yönünde 12 m/s ile gidiyor. Diğer parçanın hızı nedir? Açığa çıkan kinetik enerji ne kadardır?`, a: R`$-6\,\hat i$ m/s; $\;216$ J`, s: [R`$0 = 2(12) + 4v \Rightarrow v = -6$ m/s.`, R`$K = \tfrac12(2)(144) + \tfrac12(4)(36) = 144 + 72 = 216$ J.`] },
                { no: 5, q: R`0,15 kg'lık bir beyzbol topu 40 m/s ile yatay geliyor; sopa vurduktan sonra ters yönde 50 m/s ile gidiyor. Temas süresi 2 ms ise itmeyi ve ortalama kuvveti bulunuz.`, a: R`$J = 13{,}5$ kg·m/s, $\;F_{ort} = 6750$ N`, s: [R`$J = m(v_s - v_i) = 0{,}15[50 - (-40)] = 13{,}5$ kg·m/s.`, R`$F_{ort} = J/\Delta t = 13{,}5/0{,}002 = 6750$ N.`] },
                { no: 6, q: R`Hortumdan saniyede 2 kg su, 10 m/s hızla bir duvara dik çarpıyor ve geri sekmeden duruyor. Suyun duvara uyguladığı ortalama kuvvet nedir?`, a: R`$20$ N`, s: [R`Seri çarpışma: $F = \dfrac{\Delta m}{\Delta t}\,|\Delta v| = 2 \times 10 = 20$ N.`] },
                { no: 7, q: R`1500 kg'lık bir otomobil 20 m/s ile giderken, aynı yönde 10 m/s ile giden 2500 kg'lık bir kamyona arkadan çarpıyor ve birbirlerine kenetleniyorlar. Ortak hız ve kinetik enerji kaybı nedir?`, a: R`$V = 13{,}75$ m/s; $\;\Delta K \approx -4{,}69 \times 10^4$ J`, s: [R`$V = \dfrac{1500(20) + 2500(10)}{4000} = \dfrac{55\,000}{4000} = 13{,}75$ m/s.`, R`$K_i = \tfrac12(1500)(400) + \tfrac12(2500)(100) = 425\,000$ J.`, R`$K_s = \tfrac12(4000)(13{,}75)^2 = 378\,125$ J; $\;\Delta K \approx -46\,875$ J.`] },
                { no: 8, q: R`Kütlesi 10 g olan bir mermi 1,99 kg'lık balistik sarkaca saplanıyor; sarkaç 20 cm yükseliyor ($g = 9{,}8$ m/s²). Merminin hızını bulunuz.`, a: R`$v \approx 396$ m/s`, s: [R`$V = \sqrt{2gy} = \sqrt{2(9{,}8)(0{,}2)} \approx 1{,}98$ m/s.`, R`$v = \dfrac{m + M}{m}V = \dfrac{2}{0{,}01}(1{,}98) \approx 396$ m/s.`] },
                { no: 9, q: R`3 kg'lık bir blok 4 m/s ile duran 1 kg'lık bir bloğa esnek ve merkezi olarak çarpıyor. Çarpışmadan sonraki hızları bulunuz.`, a: R`$v_{1s} = 2$ m/s, $\;v_{2s} = 6$ m/s`, s: [R`$v_{1s} = \dfrac{3 - 1}{4}(4) = 2$ m/s.`, R`$v_{2s} = \dfrac{2(3)}{4}(4) = 6$ m/s.`, R`Kontrol: $P$: $12 = 6 + 6$ ✓; $\;K$: $24 = 6 + 18$ ✓.`] },
                { no: 10, q: R`2 kg'lık disk $+x$ yönünde 5 m/s ile giderken durgun 3 kg'lık diske çarpıyor. Çarpışmadan sonra 2 kg'lık disk $+y$ yönünde 2 m/s ile gidiyor. 3 kg'lık diskin hızını bulunuz. Çarpışma esnek mi?`, a: R`$\vec v_2 \approx 3{,}33\,\hat i - 1{,}33\,\hat j$ m/s ($\approx 3{,}59$ m/s); esnek değil`, s: [R`$x$: $2(5) = 3v_x \Rightarrow v_x \approx 3{,}33$ m/s.`, R`$y$: $0 = 2(2) + 3v_y \Rightarrow v_y \approx -1{,}33$ m/s; $\;v_2 = \sqrt{3{,}33^2 + 1{,}33^2} \approx 3{,}59$ m/s.`, R`$K_i = 25$ J; $\;K_s = \tfrac12(2)(4) + \tfrac12(3)(12{,}9) \approx 4 + 19{,}3 = 23{,}3$ J $< K_i$: esnek olmayan çarpışma.`] },
            ],
        },
    ];

    global.PRACTICE = global.PRACTICE || { tests: [], problemSets: [] };
    tests.forEach((t) => (t.chapter = "momentum"));
    problemSets.forEach((s) => (s.chapter = "momentum"));
    global.PRACTICE.tests.push(...tests);
    global.PRACTICE.problemSets.push(...problemSets);
})(window);
