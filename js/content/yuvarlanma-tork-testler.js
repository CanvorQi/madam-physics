/*
 * Bölüm 11 - Yuvarlanma, Tork ve Açısal Momentum: çoktan seçmeli testler + alıştırma problemleri.
 * Problemler ders notlarındaki (s. 271-300) konulara göre hazırlanmıştır.
 */
(function (global) {
    "use strict";

    const R = String.raw;
    const mc = (q, options, correct, why) => ({ q, options, correct, why });

    const tests = [
        {
            id: "test-11-1", title: "Test · Yuvarlanma", sections: ["11.1", "11.2"],
            desc: "v_km = Rω, yuvarlanmada kinetik enerji, eğik düzlemde yuvarlanma, yo-yo.",
            questions: [
                mc(R`Kaymadan yuvarlanan tekerleğin zeminle değme noktasının anlık hızı nedir?`, ["Sıfır", R`$v_{km}$`, R`$2v_{km}$`, R`$Rω/2$`], 0, "Değme noktası anlık durur."),
                mc(R`Yarıçapı 0,4 m olan tekerlek 10 rad/s ile kaymadan yuvarlanıyor. Kütle merkezinin hızı kaç m/s'dir?`, ["4", "25", "8", "0,04"], 0, R`$v = R\omega$.`),
                mc(R`2 kg'lık halka 3 m/s ile kaymadan yuvarlanıyor. Toplam kinetik enerjisi kaç J'dür?`, ["18", "9", "13,5", "36"], 0, R`$\tfrac12(1 + 1)Mv^2$.`),
                mc(R`Aynı kütle ve hızdaki dolu küre için toplam kinetik enerji kaç J'dür?`, ["12,6", "9", "18", "10,8"], 0, R`$\tfrac12(1 + \tfrac25)(2)(9) = 12{,}6$.`),
                mc(R`Dolu bir küre $h$ yüksekliğinden kaymadan yuvarlanarak iniyor. Dipteki hızı nedir?`, [R`$\sqrt{\tfrac{10}{7}gh}$`, R`$\sqrt{2gh}$`, R`$\sqrt{gh}$`, R`$\sqrt{\tfrac43gh}$`], 0, R`$mgh = \tfrac{7}{10}mv^2$.`),
                mc(R`Eğik düzlemden yuvarlanan dolu silindirin ivmesi, kayan sürtünmesiz bloğun ivmesinin kaç katıdır?`, ["2/3", "1/2", "5/7", "1"], 0, R`$\dfrac{1}{1 + 1/2}$.`),
                mc("Eğik düzlemde kaymadan yuvarlanan cisme dönme sağlayan kuvvet hangisidir?", ["Statik sürtünme", "Kinetik sürtünme", "Normal kuvvet", "Ağırlık"], 0, "KM'ye göre torku olan tek kuvvet."),
                mc("Yatay zeminde sabit hızla kaymadan yuvarlanan topa etki eden sürtünme kuvveti nedir?", ["Sıfır", "μₛmg", "μₖmg", "mg"], 0, "Kayma eğilimi yok."),
                mc(R`Disk biçimli bir yo-yo ($R_0 = R/2$) ip boyunca iniyor. İvmesi nedir? ($I = \tfrac12MR^2$)`, [R`$g/3$`, R`$2g/3$`, R`$g/2$`, R`$g/9$`], 0, R`$\dfrac{g}{1 + \tfrac12\cdot4}$.`),
                mc(R`Dikey çemberde turu tamamlamak için yuvarlanan dolu küre en az hangi yükseklikten bırakılmalıdır?`, [R`$2{,}7R$`, R`$2{,}5R$`, R`$2R$`, R`$3R$`], 0, R`$2R + \tfrac{7}{10}R$.`),
            ],
        },
        {
            id: "test-11-2", title: "Test · Açısal Momentum ve Korunumu", sections: ["11.3", "11.4", "11.5"],
            desc: "τ = r × F, ℓ = r × p, L = Iω, τ = dL/dt, açısal momentumun korunumu.",
            questions: [
                mc(R`$\vec r = 3\,\hat i$ m, $\vec F = 4\,\hat j$ N ise tork nedir?`, [R`$12\,\hat k$ N·m`, R`$-12\,\hat k$ N·m`, R`$12\,\hat i$ N·m`, R`$7\,\hat k$ N·m`], 0, R`$\hat i \times \hat j = \hat k$.`),
                mc(R`$\vec r = \hat j$ m'deki 2 kg'lık cismin hızı $\vec v = 5\,\hat i$ m/s'dir. Açısal momentumu nedir?`, [R`$-10\,\hat k$ kg·m²/s`, R`$10\,\hat k$ kg·m²/s`, R`$10\,\hat i$ kg·m²/s`, R`$0$`], 0, R`$\hat j \times \hat i = -\hat k$.`),
                mc("Açısal momentumun SI birimi hangisidir?", ["kg·m²/s", "kg·m/s", "N·m", "kg·m²/s²"], 0, R`$\ell = rmv$.`),
                mc(R`$I = 0{,}5$ kg·m² olan bir disk 8 rad/s ile dönüyor. Açısal momentumu kaç kg·m²/s'dir?`, ["4", "16", "32", "2"], 0, R`$L = I\omega$.`),
                mc(R`Sabit 2 N·m tork 5 s boyunca uygulanırsa açısal momentum kaç kg·m²/s değişir?`, ["10", "2,5", "0,4", "7"], 0, R`$\Delta L = \tau\Delta t$.`),
                mc("Hangi durumda bir sistemin açısal momentumu korunur?", ["Net dış tork sıfırsa", "Net dış kuvvet sıfırsa", "Kinetik enerji korunuyorsa", "Cisim dönmüyorsa"], 0, R`$d\vec L/dt = \vec\tau_{net}$.`),
                mc(R`Dönen bir platform ($I = 100$ kg·m²) 1 rad/s ile dönerken üzerindeki çocuk merkeze yürüyor ve $I$ 60 kg·m²'ye düşüyor. Yeni açısal hız kaç rad/s'dir?`, ["≈ 1,67", "0,6", "1", "40"], 0, R`$100/60$.`),
                mc("Patenci kollarını açınca ne olur?", ["Yavaşlar", "Hızlanır", "Hızı değişmez", "Durur"], 0, R`$I$ artar, $\omega$ azalır.`),
                mc("Yeryüzü güneşe yaklaştıkça (eliptik yörüngede) yörünge hızı nasıl değişir?", ["Artar", "Azalır", "Değişmez", "Sıfır olur"], 0, R`$\ell = mrv$ sabit: $r$ azalınca $v$ artar.`),
                mc(R`Duran bir döner kapıya (menteşeye göre $I = 2$ kg·m²) 0,5 kg'lık top menteşeden 1 m uzağa 4 m/s ile dik çarpıp yapışıyor. Açısal hız kaç rad/s olur?`, ["0,8", "1", "2", "4"], 0, R`$\dfrac{1 \cdot 0{,}5 \cdot 4}{2 + 0{,}5}$.`),
            ],
        },
    ];

    const problemSets = [
        {
            id: "problemler-11", title: "Alıştırma Problemleri · Yuvarlanma, Tork ve Açısal Momentum", src: "Ders notu konularından · s. 271–300", whole: true,
            sections: ["11.1", "11.2", "11.3", "11.4", "11.5"],
            problems: [
                { no: 1, q: R`Yarıçapı 0,35 m olan bir otomobil tekerleği kaymadan yuvarlanırken otomobil 72 km/sa ile gidiyor. Tekerleğin açısal hızını ve en üst noktasının yere göre hızını bulunuz.`, a: R`$\omega \approx 57{,}1$ rad/s, $\;v_T = 40$ m/s`, s: [R`$v = 72/3{,}6 = 20$ m/s.`, R`$\omega = v/R = 20/0{,}35 \approx 57{,}1$ rad/s; $\;v_T = 2v = 40$ m/s.`] },
                { no: 2, q: R`Kütlesi 4 kg, yarıçapı 0,2 m olan dolu silindir 5 m/s ile kaymadan yuvarlanıyor. Kinetik enerjisinin ne kadarı ötelenme, ne kadarı dönmedir?`, a: R`$K_{öt} = 50$ J, $\;K_{dön} = 25$ J`, s: [R`$K_{öt} = \tfrac12(4)(25) = 50$ J.`, R`$K_{dön} = \tfrac12\left(\tfrac12MR^2\right)(v/R)^2 = \tfrac14Mv^2 = 25$ J.`] },
                { no: 3, q: R`Dolu bir küre 1,4 m yükseklikteki eğik düzlemin tepesinden ilk hızsız bırakılıyor ve kaymadan yuvarlanıyor ($g = 9{,}8$ m/s²). Dipteki hızı nedir? Aynı yükseklikten sürtünmesiz kayan bir blok hangi hızla iner?`, a: R`Küre: $\approx 4{,}43$ m/s; blok: $\approx 5{,}24$ m/s`, s: [R`Küre: $mgh = \tfrac{7}{10}mv^2 \Rightarrow v = \sqrt{\tfrac{10}{7}(9{,}8)(1{,}4)} = \sqrt{19{,}6} \approx 4{,}43$ m/s.`, R`Blok: $v = \sqrt{2gh} = \sqrt{27{,}44} \approx 5{,}24$ m/s.`] },
                { no: 4, q: R`Kütlesi 2 kg, yarıçapı 0,1 m olan bir halka $37^\circ$'lik eğik düzlemden kaymadan yuvarlanıyor ($g = 10$ m/s², $\sin37^\circ = 0{,}6$). Kütle merkezinin ivmesini ve statik sürtünme kuvvetini bulunuz.`, a: R`$a = 3$ m/s², $\;f_s = 6$ N`, s: [R`$a = \dfrac{g\sin\theta}{1 + 1} = \dfrac{6}{2} = 3$ m/s².`, R`$f_s = I\dfrac{a}{R^2} = Ma = 2 \times 3 = 6$ N.`] },
                { no: 5, q: R`Bir yo-yo'nun kütlesi 0,1 kg, eylemsizlik momenti $5\times10^{-5}$ kg·m², aks yarıçapı 0,5 cm'dir. Yo-yo'nun ivmesini ve ipteki gerilmeyi bulunuz ($g = 9{,}8$ m/s²).`, a: R`$a \approx 0{,}467$ m/s², $\;T \approx 0{,}933$ N`, s: [R`$MR_0^2 = 0{,}1 \times (0{,}005)^2 = 2{,}5\times10^{-6}$; $\;I/(MR_0^2) = 20$.`, R`$a = \dfrac{9{,}8}{21} \approx 0{,}467$ m/s²; $\;T = M(g - a) \approx 0{,}933$ N.`] },
                { no: 6, q: R`3 kg'lık bir parçacık $\vec r = 2\,\hat i + 4\,\hat j$ m konumunda, $\vec v = 3\,\hat i - \hat j$ m/s hızıyla hareket ediyor. Orijine göre açısal momentumunu bulunuz.`, a: R`$\vec\ell = -42\,\hat k$ kg·m²/s`, s: [R`$\vec p = 9\,\hat i - 3\,\hat j$.`, R`$\ell_z = xp_y - yp_x = 2(-3) - 4(9) = -6 - 36 = -42$.`] },
                { no: 7, q: R`Kütlesi 2 kg ve yarıçapı 0,5 m olan bir disk, merkezinden geçen eksen etrafında 120 dev/dk ile dönüyor. Açısal momentumunu ve bu diski 4 s'de durdurmak için gereken sabit torku bulunuz.`, a: R`$L \approx 3{,}14$ kg·m²/s; $\;\tau \approx -0{,}785$ N·m`, s: [R`$I = \tfrac12(2)(0{,}25) = 0{,}25$ kg·m²; $\;\omega = 120 \cdot \dfrac{2\pi}{60} = 4\pi$ rad/s.`, R`$L = I\omega = \pi \approx 3{,}14$ kg·m²/s.`, R`$\tau = \Delta L/\Delta t = -\pi/4 \approx -0{,}785$ N·m.`] },
                { no: 8, q: R`Bir patenci kolları açıkken $I = 3{,}6$ kg·m² ile saniyede 1 tur atıyor. Kollarını toplayınca $I = 1{,}2$ kg·m²'ye düşüyor. Yeni dönme hızını ve kinetik enerjideki değişimi bulunuz.`, a: R`$3$ dev/s; $\;\Delta K \approx +142$ J`, s: [R`$\omega_s = \dfrac{3{,}6}{1{,}2}(1) = 3$ dev/s $= 6\pi$ rad/s.`, R`$K_i = \tfrac12(3{,}6)(2\pi)^2 \approx 71{,}1$ J; $\;K_s = \tfrac12(1{,}2)(6\pi)^2 \approx 213{,}2$ J.`, R`$\Delta K \approx 142$ J (kasların yaptığı iş).`] },
                { no: 9, q: R`$I = 500$ kg·m² olan, 0,5 rad/s ile dönen bir atlıkarıncanın kenarına (yarıçap 2 m) 40 kg'lık bir çocuk sıçrayıp tutunuyor (çocuğun ilk açısal momentumu ihmal). Yeni açısal hız nedir?`, a: R`$\omega_s \approx 0{,}379$ rad/s`, s: [R`$I_s = 500 + 40(2)^2 = 660$ kg·m².`, R`$\omega_s = \dfrac{500 \times 0{,}5}{660} \approx 0{,}379$ rad/s.`] },
                { no: 10, q: R`Ucundan dönebilen, kütlesi 3 kg ve uzunluğu 1,2 m olan çubuk yatay masada durgun duruyor. 20 g'lık bir mermi 300 m/s ile çubuğun serbest ucuna dik çarpıp saplanıyor. Çubuğun açısal hızını bulunuz.`, a: R`$\omega \approx 4{,}9$ rad/s`, s: [R`$L_i = lmv = 1{,}2 \times 0{,}02 \times 300 = 7{,}2$ kg·m²/s.`, R`$I_s = \tfrac13Ml^2 + ml^2 = 1{,}44 + 0{,}0288 = 1{,}4688$ kg·m².`, R`$\omega = 7{,}2/1{,}4688 \approx 4{,}9$ rad/s.`] },
            ],
        },
    ];

    global.PRACTICE = global.PRACTICE || { tests: [], problemSets: [] };
    tests.forEach((t) => (t.chapter = "yuvarlanma-tork"));
    problemSets.forEach((s) => (s.chapter = "yuvarlanma-tork"));
    global.PRACTICE.tests.push(...tests);
    global.PRACTICE.problemSets.push(...problemSets);
})(window);
