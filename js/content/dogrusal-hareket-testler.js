/*
 * Bölüm 3 - Bir Doğru Boyunca Hareket: çoktan seçmeli testler + alıştırma problemlerinin çözümleri.
 * Problemler ders notlarındaki (s. 49-76) konulara göre hazırlanmıştır.
 */
(function (global) {
    "use strict";

    const R = String.raw;
    const mc = (q, options, correct, why) => ({ q, options, correct, why });

    const tests = [
        {
            id: "test-3-1", title: "Test · Konum, Hız ve Sürat", sections: ["3.1", "3.2", "3.3"],
            desc: "Yer değiştirme ve yol, ortalama hız, ortalama sürat, anlık hız ve türev.",
            questions: [
                mc(R`Bir cisim $x_1 = 4$ m'den $x_2 = -3$ m'ye gidiyor. Yer değiştirmesi kaçtır?`, ["−7 m", "7 m", "1 m", "−1 m"], 0, R`$\Delta x = -3 - 4$.`),
                mc("Hangisi her zaman pozitif (ya da sıfır) olmak zorundadır?", ["Alınan toplam yol", "Yer değiştirme", "Ortalama hız", "Anlık hız"], 0, "Yol bir uzunluktur; diğerleri yöne göre eksi olabilir."),
                mc("Bir cisim 10 m doğuya gidip 4 m batıya dönüyor. Yol ve yer değiştirmenin büyüklüğü sırasıyla nedir?", ["14 m ve 6 m", "6 m ve 14 m", "14 m ve 14 m", "6 m ve 6 m"], 0, R`Yol $10 + 4$, $\;\Delta x = 10 - 4$.`),
                mc(R`Bir cisim $t = 1$ s'de $x = 2$ m, $t = 5$ s'de $x = 14$ m konumundadır. Ortalama hızı kaçtır?`, ["3 m/s", "2,8 m/s", "4 m/s", "12 m/s"], 0, R`$\dfrac{14 - 2}{5 - 1} = \dfrac{12}{4}$.`),
                mc("Konum-zaman grafiği pozitif eğimli bir doğru olan cisim için hangisi doğrudur?", ["+x yönünde sabit hızla gider", "Duruyordur", "Hızlanıyordur", "−x yönünde gider"], 0, "Doğrunun eğimi sabit ve pozitif: sabit, pozitif hız."),
                mc("Bir öğrenci evden okula 1,2 km'yi 10 dakikada gidip aynı yoldan 20 dakikada dönüyor. Bütün hareket için ortalama sürati kaç km/dk'dır?", ["0,08", "0", "0,04", "0,12"], 0, R`Yol $2{,}4$ km, süre $30$ dk.`),
                mc("Aynı öğrencinin bütün hareket için ortalama hızı kaçtır?", ["0", "0,08 km/dk", "0,04 km/dk", "0,12 km/dk"], 0, R`Eve geri döndü: $\Delta x = 0$.`),
                mc(R`$x(t) = 5t^2 - 3t + 1$ (m) ise $v(t)$ nedir?`, [R`$10t - 3$`, R`$5t - 3$`, R`$10t - 3 + 1$`, R`$10t^2 - 3t$`], 0, R`$\dfrac{d}{dt}(5t^2) = 10t$, $\dfrac{d}{dt}(-3t) = -3$, sabitin türevi $0$.`),
                mc(R`$x(t) = 2t^3$ (m) ise $t = 1$ s'deki anlık hız kaçtır?`, ["6 m/s", "2 m/s", "3 m/s", "12 m/s"], 0, R`$v = 6t^2$.`),
                mc(R`Anlık hız ortalama hızın hangi limitidir?`, [R`$\Delta t \to 0$`, R`$\Delta x \to 0$`, R`$\Delta t \to \infty$`, R`$v \to 0$`], 0, R`$v = \lim_{\Delta t\to0}\Delta x/\Delta t = dx/dt$.`),
            ],
        },
        {
            id: "test-3-2", title: "Test · İvme ve Sabit İvmeli Hareket", sections: ["3.4", "3.5"],
            desc: "Ortalama ve anlık ivme, hızlanma/yavaşlama, dört sabit ivme denklemi.",
            questions: [
                mc("Hızı 5 s'de 10 m/s'den 25 m/s'ye çıkan aracın ortalama ivmesi kaçtır?", ["3 m/s²", "5 m/s²", "7 m/s²", "15 m/s²"], 0, R`$\dfrac{25 - 10}{5}$.`),
                mc("İvmenin SI birimi nedir?", ["m/s²", "m/s", "m²/s", "s/m"], 0, R`$\Delta v / \Delta t$: (m/s)/s.`),
                mc(R`$v = +8$ m/s ve $a = -2$ m/s² olan bir cisim için hangisi doğrudur?`, ["Yavaşlıyordur", "Hızlanıyordur", "−x yönünde gidiyordur", "Duruyordur"], 0, R`$v$ ile $a$ zıt işaretli.`),
                mc(R`$x(t) = 4t^2 - t$ (m) olan cismin ivmesi kaçtır?`, ["8 m/s²", "4 m/s²", "−1 m/s²", "8t m/s²"], 0, R`$v = 8t - 1$, $a = 8$.`),
                mc(R`Durgun hâlden $a = 4$ m/s² ile harekete başlayan cisim 5 s sonunda kaç m/s hıza ulaşır?`, ["20", "9", "50", "100"], 0, R`$v = 0 + 4\cdot5$.`),
                mc(R`Durgun hâlden $a = 4$ m/s² ile harekete başlayan cisim ilk 5 s'de kaç metre yol alır?`, ["50 m", "20 m", "100 m", "10 m"], 0, R`$\tfrac12\cdot4\cdot5^2$.`),
                mc("30 m/s hızla giden bir araç sabit ivmeyle 6 s'de duruyor. Duruncaya kadar kaç metre yol alır?", ["90 m", "180 m", "60 m", "5 m"], 0, R`$x - x_0 = \tfrac12(v_0 + v)t = \tfrac12(30 + 0)\cdot6$.`),
                mc("10 m/s ile giden araç sabit ivmeyle 48 m'de hızını 14 m/s'ye çıkarıyor. İvmesi kaçtır?", ["1 m/s²", "2 m/s²", "0,5 m/s²", "4 m/s²"], 0, R`$196 = 100 + 2a\cdot48 \Rightarrow a = 96/96$.`),
                mc(R`Zamanın verilmediği ve sorulmadığı bir sabit ivme probleminde hangi denklem kullanılır?`, [R`$v^2 = v_0^2 + 2a(x - x_0)$`, R`$v = v_0 + at$`, R`$x - x_0 = v_0t + \tfrac12at^2$`, R`$x - x_0 = \tfrac12(v_0 + v)t$`], 0, R`İçinde $t$ olmayan tek denklem.`),
                mc("Hız-zaman grafiğinin eğimi neyi verir?", ["İvmeyi", "Konumu", "Yer değiştirmeyi", "Sürati"], 0, R`$a = dv/dt$.`),
            ],
        },
        {
            id: "test-3-3", title: "Test · Serbest Düşme, Grafikler, Alan", sections: ["3.6", "3.7", "3.8"],
            desc: "Düşey atış ve serbest düşme, x-t / v-t / a-t grafikleri, integral ve eğri altındaki alan.",
            questions: [
                mc(R`Serbest bırakılan bir cismin 3 s sonundaki hızının büyüklüğü kaçtır? ($g = 10$ m/s²)`, ["30 m/s", "45 m/s", "10 m/s", "15 m/s"], 0, R`$|v| = gt$.`),
                mc(R`Serbest bırakılan bir cisim 3 s'de kaç metre düşer? ($g = 10$ m/s²)`, ["45 m", "30 m", "90 m", "15 m"], 0, R`$\tfrac12\cdot10\cdot9$.`),
                mc(R`Yukarı doğru 20 m/s ile atılan top en fazla kaç metre yükselir? ($g = 10$ m/s²)`, ["20 m", "40 m", "10 m", "2 m"], 0, R`$0 = 400 - 20h$.`),
                mc(R`Yukarı doğru 20 m/s ile atılan top kaç saniye sonra atıldığı noktaya geri döner? ($g = 10$ m/s²)`, ["4 s", "2 s", "8 s", "1 s"], 0, R`$t = 2v_0/g$.`),
                mc("y ekseni yukarı pozitif alınırsa serbest düşmedeki ivme nedir?", ["−g", "+g", "0", "Zamanla artar"], 0, "Yerçekimi ivmesi aşağı doğrudur."),
                mc("Duran bir cismin hız-zaman grafiği nasıldır?", ["t ekseni üzerinde (v = 0)", "Yatay ama eksenin üstünde", "Eğik doğru", "Parabol"], 0, "Hız sıfırdır."),
                mc("Sabit hızla giden bir cismin konum-zaman grafiği nasıldır?", ["Eğik doğru", "Yatay doğru", "Parabol", "Dikey doğru"], 0, R`$x = x_0 + vt$: doğrusal.`),
                mc(R`$v$-$t$ grafiğinde hız 0'dan 4 s'de düzgünce 8 m/s'ye çıkıyor. Bu sürede yer değiştirme kaçtır?`, ["16 m", "32 m", "8 m", "2 m"], 0, R`Üçgenin alanı: $\tfrac12\cdot4\cdot8$.`),
                mc(R`$a(t) = 2t$ (m/s²) ve $v_0 = 1$ m/s ise $t = 3$ s'deki hız kaçtır?`, ["10 m/s", "9 m/s", "7 m/s", "6 m/s"], 0, R`$v = 1 + \int_0^3 2t\,dt = 1 + 9$.`),
                mc("İvme sabit değilse hangisi doğrudur?", ["Hız, a-t grafiğinin altındaki alanla bulunur", "v = v₀ + at her zaman kullanılır", "Hız sabit kalır", "Konum hesaplanamaz"], 0, R`$v = v_0 + \int a\,dt$; sabit ivme formülleri geçerli değildir.`),
            ],
        },
    ];

    const problemSets = [
        {
            id: "problemler-3", title: "Alıştırma Problemleri · Bir Doğru Boyunca Hareket", src: "Ders notu konularından · s. 49–76", whole: true,
            sections: ["3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "3.7", "3.8"],
            problems: [
                { no: 1, q: R`Bir cisim $x = 3$ m'den $x = 15$ m'ye, oradan $x = -5$ m'ye gidiyor. Toplam yolu ve yer değiştirmeyi bulunuz.`, a: R`Yol $= 32$ m, $\;\Delta x = -8$ m`, s: [R`Yol: $|15 - 3| + |-5 - 15| = 12 + 20 = 32$ m.`, R`$\Delta x = -5 - 3 = -8$ m ($-x$ yönünde).`] },
                { no: 2, q: R`Bir koşucu düz bir yolda 100 m'yi 20 s'de koşuyor, sonra 50 m'yi 25 s'de yürüyerek geri dönüyor. Ortalama hızını ve ortalama süratini bulunuz.`, a: R`$v_{ort} \approx 1{,}11$ m/s, ortalama sürat $\approx 3{,}33$ m/s`, s: [R`$\Delta x = 100 - 50 = 50$ m, $\;\Delta t = 20 + 25 = 45$ s.`, R`$v_{ort} = \dfrac{50}{45} \approx 1{,}11$ m/s.`, R`Yol $= 150$ m: ortalama sürat $= \dfrac{150}{45} \approx 3{,}33$ m/s.`] },
                { no: 3, q: R`Bir araç yolun ilk yarısını 60 km/sa, ikinci yarısını 40 km/sa hızla gidiyor. Bütün yoldaki ortalama hızı kaçtır?`, a: R`$48$ km/sa (50 değil!)`, s: [R`Yolun her yarısı $d$ olsun. Süreler: $t_1 = \dfrac{d}{60}$, $\;t_2 = \dfrac{d}{40}$.`, R`$v_{ort} = \dfrac{2d}{\frac{d}{60} + \frac{d}{40}} = \dfrac{2}{\frac{5}{120}} = 48$ km/sa.`, R`Yavaş giden yarıda daha uzun zaman geçtiği için ortalama, basit ortalamadan (50) küçüktür.`] },
                { no: 4, q: R`$x(t) = t^3 - 6t^2 + 9t$ (m). (a) $v(t)$ ve $a(t)$'yi bulunuz. (b) Cisim hangi anlarda durur?`, a: R`$v = 3t^2 - 12t + 9$, $a = 6t - 12$; $t = 1$ s ve $t = 3$ s`, s: [R`(a) $v = \dfrac{dx}{dt} = 3t^2 - 12t + 9$, $\;a = \dfrac{dv}{dt} = 6t - 12$.`, R`(b) $v = 0$: $3(t^2 - 4t + 3) = 3(t - 1)(t - 3) = 0$.`] },
                { no: 5, q: R`$x(t) = 2t^2 + 3t - 4$ (m). $t = 1$ s ile $t = 3$ s arasındaki ortalama hızı ve $t = 3$ s'deki anlık hızı bulunuz.`, a: R`$v_{ort} = 11$ m/s, $\;v(3) = 15$ m/s`, s: [R`$x(1) = 1$ m, $\;x(3) = 18 + 9 - 4 = 23$ m.`, R`$v_{ort} = \dfrac{23 - 1}{2} = 11$ m/s.`, R`$v = 4t + 3 \Rightarrow v(3) = 15$ m/s.`] },
                { no: 6, q: R`Durgun hâlden harekete geçen bir uçak, 1200 m'lik pistte sabit ivmeyle 60 m/s kalkış hızına ulaşıyor. İvmesini ve kalkış süresini bulunuz.`, a: R`$a = 1{,}5$ m/s², $\;t = 40$ s`, s: [R`$v^2 = v_0^2 + 2a\Delta x$: $\;3600 = 0 + 2a\cdot1200 \Rightarrow a = 1{,}5$ m/s².`, R`$v = v_0 + at$: $\;60 = 1{,}5\,t \Rightarrow t = 40$ s.`] },
                { no: 7, q: R`72 km/sa hızla giden bir sürücü önündeki engeli görüp 0,5 s sonra frene basıyor ve araç $5$ m/s² ile yavaşlıyor. Sürücü engeli gördüğü andan durana kadar araç ne kadar yol alır?`, a: R`$50$ m`, s: [R`$72$ km/sa $= 20$ m/s.`, R`Tepki süresinde sabit hız: $20\cdot0{,}5 = 10$ m.`, R`Frenleme: $0 = 20^2 + 2(-5)\Delta x \Rightarrow \Delta x = 40$ m.`, R`Toplam: $10 + 40 = 50$ m.`] },
                { no: 8, q: R`Bir cismin ivmesi $0$–$4$ s'de $3$ m/s², $4$–$10$ s'de $0$, $10$–$12$ s'de $-6$ m/s²'dir. Cisim durgun hâlden başlıyorsa $t = 12$ s'deki hızını ve toplam yer değiştirmesini bulunuz.`, a: R`$v(12) = 0$, $\;\Delta x = 108$ m`, s: [R`$0$–$4$ s: $v = 12$ m/s, $\;\Delta x_1 = \tfrac12\cdot3\cdot16 = 24$ m.`, R`$4$–$10$ s: $\Delta x_2 = 12\cdot6 = 72$ m.`, R`$10$–$12$ s: $v = 12 - 6\cdot2 = 0$, $\;\Delta x_3 = 12\cdot2 - \tfrac12\cdot6\cdot4 = 12$ m.`, R`Toplam: $24 + 72 + 12 = 108$ m.`] },
                { no: 9, q: R`Bir taş 80 m yüksekliğindeki bir kuleden serbest bırakılıyor ($g = 10$ m/s²). Taş kaç saniyede yere düşer ve yere çarpma hızı kaçtır?`, a: R`$t = 4$ s, $\;v = -40$ m/s`, s: [R`$y - y_0 = -\tfrac12gt^2$: $\;-80 = -5t^2 \Rightarrow t = 4$ s.`, R`$v = -gt = -40$ m/s (aşağı doğru).`] },
                { no: 10, q: R`Yerden yukarı doğru 25 m/s hızla bir top atılıyor ($g = 10$ m/s²). (a) Maksimum yükseklik? (b) Topun 20 m yükseklikte bulunduğu anlar?`, a: R`(a) $31{,}25$ m, (b) $t = 1$ s ve $t = 4$ s`, s: [R`(a) $0 = 25^2 - 2\cdot10\cdot h \Rightarrow h = \dfrac{625}{20} = 31{,}25$ m.`, R`(b) $20 = 25t - 5t^2 \Rightarrow t^2 - 5t + 4 = 0 \Rightarrow (t - 1)(t - 4) = 0$.`, R`$t = 1$ s'de çıkarken, $t = 4$ s'de inerken aynı yüksekliktedir.`] },
                { no: 11, q: R`45 m yükseklikteki bir balkondan bir top aşağı doğru 10 m/s hızla atılıyor ($g = 10$ m/s²). Top kaç saniyede yere ulaşır?`, a: R`$t = -1 + \sqrt{10} \approx 2{,}16$ s`, s: [R`Yukarı $+$: $v_0 = -10$ m/s, $\;y - y_0 = -45$ m.`, R`$-45 = -10t - 5t^2 \Rightarrow t^2 + 2t - 9 = 0$.`, R`$t = -1 + \sqrt{10} \approx 2{,}16$ s (negatif kök fiziksel değil).`] },
                { no: 12, q: R`Bir cismin hızı $v(t) = 3t^2 - 2t$ (m/s) ile veriliyor ve $x(0) = 2$ m'dir. $x(t)$'yi ve $t = 2$ s'deki ivmeyi bulunuz.`, a: R`$x(t) = t^3 - t^2 + 2$ m, $\;a(2) = 10$ m/s²`, s: [R`$x = x_0 + \displaystyle\int_0^t (3t^2 - 2t)\,dt = 2 + t^3 - t^2$.`, R`$a = \dfrac{dv}{dt} = 6t - 2 \Rightarrow a(2) = 10$ m/s².`] },
            ],
        },
    ];

    global.PRACTICE = global.PRACTICE || { tests: [], problemSets: [] };
    tests.forEach((t) => (t.chapter = "dogrusal-hareket"));
    problemSets.forEach((s) => (s.chapter = "dogrusal-hareket"));
    global.PRACTICE.tests.push(...tests);
    global.PRACTICE.problemSets.push(...problemSets);
})(window);
