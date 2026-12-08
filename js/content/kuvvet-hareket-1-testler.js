/*
 * Bölüm 5 - Kuvvet ve Hareket I: çoktan seçmeli testler + alıştırma problemlerinin çözümleri.
 * Problemler ders notlarındaki (s. 104-123) konulara göre hazırlanmıştır.
 */
(function (global) {
    "use strict";

    const R = String.raw;
    const mc = (q, options, correct, why) => ({ q, options, correct, why });

    const tests = [
        {
            id: "test-5-1", title: "Test · Newton Yasaları ve Kuvvetler", sections: ["5.1", "5.2", "5.3"],
            desc: "Eylemsizlik, F = ma, ağırlık ve kütle, kütle çekimi, normal kuvvet, gerilme, etki-tepki.",
            questions: [
                mc("Newton yasaları hangi durumda geçersiz olur?", ["Işık hızına yakın hızlarda", "Gezegen hareketlerinde", "Sürtünmeli yüzeylerde", "Eğik atışta"], 0, "Özel görelilik gerekir."),
                mc("1 N kuvvet hangisine eşittir?", ["1 kg·m/s²", "1 kg·m/s", "1 kg/s²", "1 g·cm/s²"], 0, R`$F = ma$.`),
                mc(R`4 kg'lık cisme $\vec F_1 = 6\,\hat i$ N ve $\vec F_2 = 8\,\hat j$ N etkiyor. İvmesinin büyüklüğü kaçtır?`, ["2,5 m/s²", "3,5 m/s²", "10 m/s²", "0,5 m/s²"], 0, R`$F_{net} = 10$ N, $a = 10/4$.`),
                mc("Net kuvvet sıfır olan bir cisim için hangisi kesinlikle doğrudur?", ["İvmesi sıfırdır", "Duruyordur", "Hızı artıyordur", "Üzerinde hiç kuvvet yoktur"], 0, "Sabit hızla da gidiyor olabilir."),
                mc(R`Ay'da $g = 1{,}7$ m/s² ise 10 kg'lık bir cismin Ay'daki kütlesi ve ağırlığı nedir?`, ["10 kg ve 17 N", "1,7 kg ve 17 N", "10 kg ve 98 N", "17 kg ve 10 N"], 0, "Kütle değişmez, W = mg."),
                mc("İki kütle arasındaki uzaklık yarıya inerse çekim kuvveti kaç katına çıkar?", ["4", "2", "1/2", "1/4"], 0, R`$F \propto 1/r^2$.`),
                mc(R`3 kg'lık kutu yatay masada dururken kutu yukarı doğru 10 N'luk bir kuvvetle çekiliyor. Normal kuvvet kaçtır? ($g = 10$ m/s²)`, ["20 N", "30 N", "40 N", "10 N"], 0, R`$N + 10 - 30 = 0$.`),
                mc("Etki-tepki kuvvetleri neden birbirini dengelemez?", ["Farklı cisimlere etki ederler", "Büyüklükleri farklıdır", "Aynı yöndedirler", "Sadece hareketli cisimlerde oluşurlar"], 0, "Denge için kuvvetlerin aynı cisme etkimesi gerekir."),
                mc("Masadaki kitabın ağırlığına karşılık gelen tepki kuvveti hangisidir?", ["Kitabın Dünya'yı çekmesi", "Masanın kitaba uyguladığı normal kuvvet", "Kitabın masaya uyguladığı kuvvet", "Sürtünme kuvveti"], 0, "Ağırlık: Dünya–kitap etkileşmesi."),
                mc("Kütlesiz, uzamayan bir ipteki gerilme için hangisi doğrudur?", ["İpin her noktasında aynıdır", "Uçlarda sıfırdır", "Ortada en büyüktür", "İp cismi iter"], 0, "Kabuller gereği T her yerde aynıdır."),
            ],
        },
        {
            id: "test-5-2", title: "Test · Newton Yasalarının Uygulamaları", sections: ["5.4"],
            desc: "Serbest cisim diyagramı, denge, eğik düzlem, temas eden bloklar, asansör, Atwood düzeneği.",
            questions: [
                mc(R`Sürtünmesiz $37^\circ$'lik eğik düzlemde kayan bloğun ivmesi kaçtır? ($g = 10$ m/s², $\sin37^\circ = 0{,}6$)`, ["6 m/s²", "8 m/s²", "10 m/s²", "3,7 m/s²"], 0, R`$a = g\sin\theta$.`),
                mc(R`5 kg'lık bir blok $30^\circ$'lik sürtünmesiz eğik düzlemde duruyor. Normal kuvvet kaçtır? ($g = 10$ m/s²)`, ["≈ 43,3 N", "25 N", "50 N", "86,6 N"], 0, R`$N = 50\cos30^\circ$.`),
                mc("Aynı bloğu eğik düzlemde sabit tutmak için eğime paralel kaç N'luk kuvvet gerekir?", ["25 N", "43,3 N", "50 N", "0"], 0, R`$F = mg\sin30^\circ$.`),
                mc(R`Sürtünmesiz yüzeyde temas eden 2 kg ve 3 kg'lık bloklara (2 kg'a) 20 N uygulanıyor. Bloklar arasındaki kuvvet kaçtır?`, ["12 N", "8 N", "20 N", "4 N"], 0, R`$a = 4$ m/s², $F_{21} = 3 \cdot 4$.`),
                mc(R`70 kg'lık kişi 3 m/s² ile aşağı ivmelenen asansörde tartıda kaç N görür? ($g = 10$ m/s²)`, ["490 N", "700 N", "910 N", "210 N"], 0, R`$N = m(g - a)$.`),
                mc("Asansörün ipi koparsa içindeki tartı ne gösterir?", ["Sıfır", "mg", "2mg", "mg/2"], 0, R`$a = -g$: $N = m(g - g) = 0$.`),
                mc(R`Atwood düzeneğinde $m_1 = 3$ kg, $m_2 = 5$ kg ise ivme kaçtır? ($g = 10$ m/s²)`, ["2,5 m/s²", "4 m/s²", "5 m/s²", "1,25 m/s²"], 0, R`$a = \dfrac{2}{8}\cdot10$.`),
                mc(R`Aynı düzenekte ipteki gerilme kaçtır?`, ["37,5 N", "30 N", "50 N", "40 N"], 0, R`$T = \dfrac{2\cdot3\cdot5}{8}\cdot10$.`),
                mc("Bir lamba iki iple asılı. İplerin yatayla yaptığı açılar eşitse gerilmeler için ne söylenebilir?", ["Eşittir", "Soldaki büyüktür", "Sağdaki büyüktür", "Lambanın ağırlığına eşittir"], 0, R`$\sum F_x = 0 \Rightarrow T_1\cos\alpha = T_2\cos\alpha$.`),
                mc("Serbest cisim diyagramında hangisi gösterilmez?", ["Cismin başka cisimlere uyguladığı kuvvetler", "Ağırlık", "Normal kuvvet", "İpteki gerilme"], 0, "Sadece cisme etkiyen kuvvetler çizilir."),
            ],
        },
    ];

    const problemSets = [
        {
            id: "problemler-5", title: "Alıştırma Problemleri · Kuvvet ve Hareket I", src: "Ders notu konularından · s. 104–123", whole: true,
            sections: ["5.1", "5.2", "5.3", "5.4"],
            problems: [
                { no: 1, q: R`1500 kg'lık bir otomobil 10 s'de durgun hâlden 25 m/s hıza ulaşıyor. Otomobile etkiyen ortalama net kuvveti bulunuz.`, a: R`$3750$ N`, s: [R`$a = \Delta v/\Delta t = 2{,}5$ m/s².`, R`$F = ma = 1500 \times 2{,}5 = 3750$ N.`] },
                { no: 2, q: R`3 kg'lık bir cisme $\vec F_1 = (4\,\hat i - 2\,\hat j)$ N ve $\vec F_2 = (2\,\hat i + 10\,\hat j)$ N kuvvetleri etkiyor. İvme vektörünü ve büyüklüğünü bulunuz.`, a: R`$\vec a = 2\,\hat i + 2{,}67\,\hat j$ m/s², $\;a \approx 3{,}33$ m/s²`, s: [R`$\vec F_{net} = 6\,\hat i + 8\,\hat j$ N, $\;F = 10$ N.`, R`$\vec a = \vec F/m = 2\,\hat i + 2{,}67\,\hat j$ m/s², $\;a = 10/3 \approx 3{,}33$ m/s².`] },
                { no: 3, q: R`20 kg'lık bir sandık iki iple tavana asılıdır; ipler düşeyle $30^\circ$'lik eşit açılar yapıyor. İplerdeki gerilmeleri bulunuz ($g = 9{,}8$ m/s²).`, a: R`$T \approx 113$ N`, s: [R`Simetri: $T_1 = T_2 = T$.`, R`$\sum F_y$: $2T\cos30^\circ = mg = 196$ N.`, R`$T = \dfrac{196}{2 \times 0{,}866} \approx 113$ N.`] },
                { no: 4, q: R`10 kg'lık bir blok, sürtünmesiz yatay yüzeyde yatayla $37^\circ$ yukarı açı yapan 50 N'luk bir kuvvetle çekiliyor ($g = 10$ m/s², $\cos37^\circ = 0{,}8$). İvmeyi ve normal kuvveti bulunuz.`, a: R`$a = 4$ m/s², $\;N = 70$ N`, s: [R`$\sum F_x = 50\cos37^\circ = 40 = 10a \Rightarrow a = 4$ m/s².`, R`$\sum F_y = N + 50\sin37^\circ - 100 = 0 \Rightarrow N = 100 - 30 = 70$ N.`] },
                { no: 5, q: R`Sürtünmesiz $30^\circ$'lik eğik düzlemin tepesinden serbest bırakılan blok 10 m'lik eğimi kaç saniyede iner ve tabana hangi hızla ulaşır? ($g = 10$ m/s²)`, a: R`$t = 2$ s, $\;v = 10$ m/s`, s: [R`$a = g\sin30^\circ = 5$ m/s².`, R`$10 = \tfrac12(5)t^2 \Rightarrow t = 2$ s.`, R`$v = at = 10$ m/s (veya $v = \sqrt{2ad}$).`] },
                { no: 6, q: R`Sürtünmesiz yüzeyde 1 kg, 2 kg ve 3 kg'lık üç blok yan yana duruyor; 1 kg'lık bloğa 24 N'luk yatay kuvvet uygulanıyor. Sistemin ivmesini ve her iki temas yüzeyindeki kuvveti bulunuz.`, a: R`$a = 4$ m/s²; $F_{1\text{-}2} = 20$ N, $\;F_{2\text{-}3} = 12$ N`, s: [R`$a = \dfrac{24}{6} = 4$ m/s².`, R`3 kg'lık blok: $F_{2\text{-}3} = 3 \times 4 = 12$ N.`, R`2+3 kg'lık bloklar: $F_{1\text{-}2} = 5 \times 4 = 20$ N.`] },
                { no: 7, q: R`80 kg'lık bir adam asansörde baskülün üzerinde duruyor ($g = 10$ m/s²). Baskül 960 N gösteriyorsa asansörün ivmesi nedir? 640 N gösterirse?`, a: R`$+2$ m/s² (yukarı); $\;-2$ m/s² (aşağı)`, s: [R`$N - mg = ma \Rightarrow 960 - 800 = 80a \Rightarrow a = 2$ m/s² (yukarı).`, R`$640 - 800 = 80a \Rightarrow a = -2$ m/s² (aşağı).`] },
                { no: 8, q: R`Atwood düzeneğinde $m_1 = 4$ kg, $m_2 = 6$ kg. Sistem durgun hâlden bırakılıyor ($g = 9{,}8$ m/s²). (a) İvmeyi ve gerilmeyi, (b) 2 s sonra kütlelerin hızını bulunuz.`, a: R`$a = 1{,}96$ m/s², $T = 47{,}0$ N, $v = 3{,}92$ m/s`, s: [R`(a) $a = \dfrac{6 - 4}{10}(9{,}8) = 1{,}96$ m/s²; $\;T = \dfrac{2(4)(6)}{10}(9{,}8) = 47{,}0$ N.`, R`(b) $v = at = 1{,}96 \times 2 = 3{,}92$ m/s.`] },
                { no: 9, q: R`Sürtünmesiz $30^\circ$'lik eğik düzlemdeki $m_2 = 8$ kg'lık blok, tepedeki makaradan geçen iple asılı $m_1 = 2$ kg'lık bloğa bağlıdır ($g = 10$ m/s²). İvmeyi ve gerilmeyi bulunuz.`, a: R`$a = 2$ m/s² ($m_2$ aşağı kayar), $\;T = 24$ N`, s: [R`$m_2g\sin30^\circ = 40$ N $> m_1g = 20$ N: $m_2$ aşağı kayar.`, R`$a = \dfrac{40 - 20}{10} = 2$ m/s².`, R`$T = m_1(g + a) = 2 \times 12 = 24$ N.`] },
                { no: 10, q: R`Yatay sürtünmesiz masadaki $m_2 = 3$ kg'lık blok, masanın kenarındaki makaradan geçen iple asılı $m_1 = 2$ kg'lık bloğa bağlıdır ($g = 10$ m/s²). İvmeyi ve gerilmeyi bulunuz.`, a: R`$a = 4$ m/s², $\;T = 12$ N`, s: [R`$m_1g = (m_1 + m_2)a \Rightarrow a = \dfrac{20}{5} = 4$ m/s².`, R`$T = m_2a = 12$ N (kontrol: $m_1g - T = 20 - 12 = 8 = m_1a$ ✓).`] },
            ],
        },
    ];

    global.PRACTICE = global.PRACTICE || { tests: [], problemSets: [] };
    tests.forEach((t) => (t.chapter = "kuvvet-hareket-1"));
    problemSets.forEach((s) => (s.chapter = "kuvvet-hareket-1"));
    global.PRACTICE.tests.push(...tests);
    global.PRACTICE.problemSets.push(...problemSets);
})(window);
