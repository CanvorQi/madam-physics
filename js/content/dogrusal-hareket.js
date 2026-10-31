/*
 * Bölüm 3 - Bir Doğru Boyunca Hareket (Genel Fizik I Ders Notları, s. 49-76)
 * Konum, yer değiştirme, ortalama/anlık hız, ivme, sabit ivmeli hareket, serbest düşme, hareket grafikleri.
 */
(function (global) {
    "use strict";

    const R = String.raw;

    const p = (html) => ({ t: "p", html });
    const simple = (html) => ({ t: "simple", html });
    const def = (title, html) => ({ t: "def", title, html });
    const formula = (title, html) => ({ t: "formula", title, html });
    const tip = (html, title) => ({ t: "tip", html, title });
    const warn = (html, title) => ({ t: "warn", html, title });
    const ex = (q, steps, answer) => ({ t: "example", q, steps, answer });
    const quiz = (q, options, correct, why) => ({ t: "quiz", q, options, correct, why });
    const widget = (name, title, desc, opts) => ({ t: "widget", name, title, desc, opts: opts || {} });
    const table = (html) => ({ t: "table", html });

    const sections = [
        /* =========================== 3.1 =========================== */
        {
            no: "3.1", title: "Konum ve Yer Değiştirme", page: 50,
            lessons: [
                {
                    id: "konum-yer-degistirme", title: "Konum, Yer Değiştirme ve Yol",
                    summary: "Δx = son konum − ilk konum; yol ile aynı şey değil!",
                    blocks: [
                        simple(R`Bir cetvelin üzerinde yürüyen bir karınca düşün. Karıncanın <b>nerede</b> olduğunu cetveldeki sayıyla söyleriz: bu onun <b>konumu</b>dur. Karınca 5'ten 12'ye giderse konumu <b>7 birim değişmiştir</b>: bu da <b>yer değiştirme</b>dir. Arada ileri geri ne kadar dolaştığı (yol) başka bir hikâyedir.`),
                        def("Kinematik ve konum", R`<b>Kinematik</b>, cisimlerin hareketini inceleyen mekaniğin bir alt dalıdır. Bir cismin konumu zamanla değişiyorsa o cisim <b>hareketlidir</b>. Bu bölümde harekete <b>neyin sebep olduğuyla ilgilenmeyeceğiz</b>; cisimleri noktasal parçacık kabul edeceğiz.
                            <ul>
                                <li><b>Konum:</b> bir cismin yerinin bir referansa (orijine) göre belirlenmesidir. $x$-ekseni boyunca hareket eden bir cismin $t$ anındaki konumu $x(t)$ ile gösterilir.</li>
                                <li>Cisim orijinin hangi tarafındaysa, koordinatı <b>pozitif veya negatif</b> olabilir.</li>
                                <li><b>Konum vektörü:</b> koordinat sisteminin orijininden cismin bulunduğu noktaya çizilen vektördür.</li>
                            </ul>`),
                        formula("Yer değiştirme", R`Bir cisim $x_1$ konumundan $x_2$ konumuna hareket etmişse:
                            $$\Delta x = x_2 - x_1 = \text{son konum} - \text{ilk konum}$$
                            Yer değiştirme <b>vektörel</b> bir niceliktir; SI birimi metredir (m). Tek boyutta yönü <b>$\Delta x$'in işareti</b> gösterir: $\Delta x > 0$ ise $+x$ yönünde, $\Delta x < 0$ ise $-x$ yönünde.`),
                        widget("kinLine", "Yer değiştirme doğrusu", R`$x_1$ ve $x_2$'yi kaydır. Pembe ok $\Delta x$'tir; son konum ilk konumun solunda kalınca $\Delta x$ eksi olur.`, { x1: 5, x2: 12, range: 15 }),
                        ex(R`İlk konumu $x_1 = 5$ m olan bir cisim (a) $x_2 = 12$ m konumuna, (b) $x_2 = 1$ m konumuna gidiyor. Her iki durumda yer değiştirmeyi bulunuz.`, [
                            R`(a) $\Delta x = x_2 - x_1 = 12 - 5 = 7$ m. Pozitif: yer değiştirme $+x$ yönünde.`,
                            R`(b) $\Delta x = 1 - 5 = -4$ m. Negatif: yer değiştirme $-x$ yönünde.`,
                        ], R`(a) $\Delta x = +7$ m, $\;$(b) $\Delta x = -4$ m`),
                        warn(R`<b>Yer değiştirme ile gidilen toplam yol aynı şey değildir!</b> Yer değiştirme sadece ilk ve son konuma bakar; yol ise izlenen bütün güzergâhın uzunluğudur ve hiçbir zaman negatif olmaz.`),
                        widget("kinLine", "Gidip dönen cisim", R`Cisim önce turuncu dönüş noktasına gidiyor, sonra geri dönüyor. Son konumu ilk konuma eşitle: yol büyük ama $\Delta x = 0$!`, { x1: -3, turn: 9, x2: 2, range: 15 }),
                        ex(R`$x_1 = 5$ m konumundan pozitif yönde $x_2 = 200$ m konumuna giden ve oradan tekrar başlangıçtaki konumuna dönen bir cismin aldığı yolu ve yer değiştirmesini bulunuz.`, [
                            R`Gidiş: $200 - 5 = 195$ m. Dönüş: yine $195$ m.`,
                            R`Toplam yol: $195 + 195 = 390$ m.`,
                            R`Son konum = ilk konum $= 5$ m olduğundan $\Delta x = 5 - 5 = 0$.`,
                        ], R`Yol $= 390$ m, $\;\Delta x = 0$`),
                        quiz(R`Bir cisim $x_1 = -2$ m'den $x_2 = -8$ m'ye gidiyor. Yer değiştirmesi kaçtır?`, ["−6 m", "6 m", "−10 m", "10 m"], 0, R`$\Delta x = -8 - (-2) = -6$ m; cisim $-x$ yönünde gitmiştir.`),
                        quiz("Bir koşucu 400 m'lik pistte tam bir tur atıp başladığı yere dönüyor. Yer değiştirmesi kaç metredir?", ["0", "400", "200", "800"], 0, "Son konum = ilk konum; yol 400 m ama yer değiştirme sıfırdır."),
                    ],
                },
            ],
        },

        /* =========================== 3.2 =========================== */
        {
            no: "3.2", title: "Ortalama Hız ve Ortalama Sürat", page: 54,
            lessons: [
                {
                    id: "ortalama-hiz", title: "Konum-Zaman Grafiği ve Ortalama Hız",
                    summary: "v_ort = Δx / Δt: x-t grafiğindeki kirişin eğimi.",
                    blocks: [
                        simple(R`İstanbul'dan Ankara'ya 450 km'yi 5 saatte gittiysen, yolda bazen durup bazen hızlansan da “ortalama” saatte 90 km gitmişsindir. <b>Ortalama hız</b>, toplam yer değiştirmeyi geçen süreye bölerek bulunur; arada ne olduğuyla ilgilenmez.`),
                        def("Konum-zaman grafiği", R`Bir cismin hareketini tanımlamanın bir yolu, cismin konumunu zamana bağlı olarak çizmektir. Yatay eksende zaman $t$, düşey eksende konum $x$ bulunur.
                            <ul>
                                <li>Grafik <b>yatay</b> bir doğruysa cisim <b>duruyordur</b>.</li>
                                <li>Grafik <b>eğik bir doğru</b>ysa cisim <b>sabit hızla</b> gidiyordur (eğim pozitifse $+x$ yönünde).</li>
                                <li>Grafik bir <b>eğri</b>yse cismin hızı değişiyordur.</li>
                            </ul>`),
                        formula("Ortalama hız", R`$t_1$ anı ile $t_2$ anı arasında cismin $x_1$ konumundan $x_2$ konumuna ne kadar hızlı gittiğini ortalama hız gösterir:
                            $$v_{ort} = \frac{x_2 - x_1}{t_2 - t_1} = \frac{\Delta x}{\Delta t}\quad(\text{m/s})$$
                            Konum-zaman grafiğinde $(t_1, x_1)$ noktasından $(t_2, x_2)$ noktasına çizilen doğrunun (kirişin) <b>eğimi</b>, $v_{ort}$'a eşittir.`),
                        ex(R`Bir cismin $t_1 = 1$ s ve $t_2 = 4$ s anlarındaki konumları $x_1 = -4$ m ve $x_2 = 2$ m'dir. Cismin ortalama hızını bulunuz.`, [
                            R`$\Delta x = 2 - (-4) = 6$ m, $\;\Delta t = 4 - 1 = 3$ s.`,
                            R`$v_{ort} = \dfrac{\Delta x}{\Delta t} = \dfrac{6\text{ m}}{3\text{ s}}$.`,
                        ], R`$v_{ort} = 2$ m/s ($+x$ yönünde)`),
                        widget("kinXt", "Konum-zaman grafiği ve hız-zaman grafiği", R`Ders notundaki örneğin grafiği. $t_1$ ve $t_2$'yi değiştir: pembe kesikli kirişin eğimi $v_{ort}$'tır. Alttaki hız-zaman grafiği her aralıktaki sabit hızı gösterir.`, { pts: [[0, 0], [2, 10], [4, 5], [5, 5], [7, -5], [8, 0]], vt: true, t1: 0, t2: 2 }),
                        ex(R`$x$-ekseni boyunca hareket eden bir cismin konum-zaman grafiği (yukarıdaki araç) şu noktalardan geçen doğru parçalarından oluşuyor: $(0, 0)$, $(2, 10)$, $(4, 5)$, $(5, 5)$, $(7, -5)$, $(8, 0)$ (s, m). Cismin $0$–$2$ s, $0$–$4$ s, $0$–$7$ s ve $0$–$8$ s aralıklarındaki ortalama hızını bulunuz ve hız-zaman grafiğini çiziniz.`, [
                            R`$v_{ort(0-2)} = \dfrac{10 - 0}{2 - 0} = 5$ m/s; $\quad v_{ort(0-4)} = \dfrac{5 - 0}{4 - 0} = 1{,}25$ m/s.`,
                            R`$v_{ort(0-7)} = \dfrac{-5 - 0}{7 - 0} \approx -0{,}714$ m/s; $\quad v_{ort(0-8)} = \dfrac{0 - 0}{8 - 0} = 0$.`,
                            R`Hız-zaman grafiği için her doğru parçasının eğimini bul: $v_{(0-2)} = 5$ m/s, $v_{(2-4)} = \dfrac{5 - 10}{2} = -2{,}5$ m/s, $v_{(4-5)} = 0$.`,
                            R`$v_{(5-7)} = \dfrac{-5 - 5}{2} = -5$ m/s, $\quad v_{(7-8)} = \dfrac{0 - (-5)}{1} = 5$ m/s. Hız-zaman grafiği bu değerlerden oluşan basamaklardır.`,
                        ], R`$5$; $1{,}25$; $-0{,}714$; $0$ m/s`),
                        quiz(R`Konum-zaman grafiği <b>yatay</b> bir doğru olan cisim için ne söylenebilir?`, ["Cisim duruyordur", "Sabit hızla gidiyordur", "Hızlanıyordur", "Yavaşlıyordur"], 0, "Konum değişmiyor; eğim, yani hız sıfır."),
                        quiz(R`Bir cisim $t = 2$ s'de $x = 3$ m'de, $t = 6$ s'de $x = -5$ m'dedir. Ortalama hızı kaçtır?`, ["−2 m/s", "2 m/s", "−0,5 m/s", "−8 m/s"], 0, R`$\dfrac{-5 - 3}{6 - 2} = \dfrac{-8}{4}$.`),
                    ],
                },
                {
                    id: "ortalama-surat", title: "Ortalama Sürat",
                    summary: "Toplam yol / Δt: ortalama hızın büyüklüğü değildir!",
                    blocks: [
                        simple(R`Ortalama hız sadece <b>nereden nereye</b> gittiğine bakar. Ortalama sürat ise <b>ne kadar yol tepildiğine</b> bakar. Evden çıkıp markete gidip dönersen ortalama hızın sıfırdır ama yorulmuşsundur: ortalama süratin sıfır değildir!`),
                        formula("Ortalama sürat", R`Ortalama sürat, $\Delta t$ zaman aralığında alınan <b>toplam yol</b> cinsinden tanımlanır:
                            $$v_{\text{sürat-ort}} =\frac{\text{toplam yol}}{\Delta t}$$
                            Sürat skalerdir ve hiçbir zaman negatif olmaz.`),
                        warn(R`Ortalama sürat, ortalama hızın büyüklüğü <b>değildir</b>! Cisim yön değiştirmeden tek yönde gidiyorsa ikisi eşit çıkar; geri dönüş varsa ortalama sürat daha büyüktür.`),
                        widget("kinLine", "Hız mı, sürat mı?", R`Hareketin 10 s sürdüğünü düşün: $v_{ort} = \Delta x / 10$, ortalama sürat $=$ yol $/ 10$. Dönüş noktasını uzaklaştır: yol artar, $\Delta x$ değişmez.`, { x1: 0, turn: 12, x2: 4, range: 15 }),
                        ex(R`Bir otomobil $t_A = 0$ anında $x_A = 30$ m konumundadır. $A$'dan $B$'ye 22 m, $B$'den $D$'ye 52 m ve $D$'den $F$'ye 53 m yol alıyor ve $t_F = 50$ s anında $x_F = -53$ m konumuna varıyor. $A$ ve $F$ noktaları arasındaki ortalama hızını ve ortalama süratini bulunuz.`, [
                            R`Ortalama hız: $v_{ort} = \dfrac{x_F - x_A}{t_F - t_A} = \dfrac{-53 - 30}{50 - 0} = \dfrac{-83}{50} \approx -1{,}66$ m/s.`,
                            R`Toplam yol: $22 + 52 + 53 = 127$ m.`,
                            R`Ortalama sürat: $\dfrac{127}{50} = 2{,}54$ m/s.`,
                        ], R`$v_{ort} \approx -1{,}66$ m/s, ortalama sürat $= 2{,}54$ m/s`),
                        quiz("Bir cisim 4 s'de 8 m doğuya, sonraki 6 s'de 12 m batıya gidiyor. Ortalama sürati kaç m/s'dir?", ["2", "0,4", "−0,4", "1"], 0, R`Toplam yol $8 + 12 = 20$ m, süre 10 s.`),
                        quiz(R`Aynı cismin (doğu $+x$) ortalama hızı kaç m/s'dir?`, ["−0,4", "2", "0,4", "−2"], 0, R`$\Delta x = 8 - 12 = -4$ m, $\;-4 / 10$.`),
                    ],
                },
            ],
        },

        /* =========================== 3.3 =========================== */
        {
            no: "3.3", title: "Anlık Hız", page: 61,
            lessons: [
                {
                    id: "anlik-hiz", title: "Anlık Hız ve Türev",
                    summary: "v = dx/dt: x-t grafiğindeki teğetin eğimi.",
                    blocks: [
                        simple(R`Arabanın <b>hız göstergesi</b> sana ortalamayı değil, <b>o anki</b> hızı söyler. Bunu bulmak için zaman aralığını gittikçe küçültürüz: 1 saniye, 0,1 saniye, 0,001 saniye... Ortalama hız sonunda tek bir sayıya yaklaşır: <b>anlık hız</b>.`),
                        def("Anlık hız", R`Herhangi bir $t$ anında cismin ne kadar hızlı olduğu bilgisi “anlık hız” ile verilir. Anlık hız, ortalama hızın $\Delta t \to 0$ durumundaki limitidir:
                            $$v = \lim_{\Delta t \to 0}\frac{\Delta x}{\Delta t} = \frac{dx}{dt}$$
                            Yani anlık hız, konumun zamana göre <b>birinci türevidir</b>: konum-zaman grafiğinin o andaki <b>teğetinin eğimidir</b>.`),
                        def("Anlık sürat", R`<b>Anlık sürat</b>, anlık hızın büyüklüğüdür: $|v|$. Hız $-6$ m/s ise sürat $6$ m/s'dir.`),
                        widget("kinXt", "Kirişten teğete", R`$x(t) = -4t + 2t^2$. “Anlık hız” sekmesinde $\Delta t$'yi sıfıra doğru küçült: pembe kiriş yeşil teğetle çakışır, $v_{ort}$ anlık hıza yaklaşır.`, { c: [0, -4, 2], T: 4, mode: 1, t: 2.5, dt: 1 }),
                        tip(R`Türev almak için temel kural: $\dfrac{d}{dt}(t^n) = n\,t^{n-1}$ ve sabitin türevi sıfırdır. Örneğin $\dfrac{d}{dt}(2t^2) = 4t$, $\;\dfrac{d}{dt}(-4t) = -4$.`, "Türev hatırlatması"),
                        ex(R`$x$-ekseni boyunca hareket eden bir cismin konumu $x(t) = -4t + 2t^2$ ifadesine göre değişmektedir ($t$ saniye, $x$ metre). (a) $0$–$1$ s ve $1$–$3$ s aralıklarında cismin ortalama hızını bulunuz. (b) $t = 2{,}5$ s anındaki hızını bulunuz.`, [
                            R`Konumlar: $x(0) = 0$, $\;x(1) = -4 + 2 = -2$ m, $\;x(3) = -12 + 18 = 6$ m.`,
                            R`(a) $v_{ort(0-1)} = \dfrac{-2 - 0}{1 - 0} = -2$ m/s; $\quad v_{ort(1-3)} = \dfrac{6 - (-2)}{3 - 1} = 4$ m/s.`,
                            R`(b) $v(t) = \dfrac{dx}{dt} = -4 + 4t$ m/s.`,
                            R`$v(2{,}5) = -4 + 4(2{,}5) = 6$ m/s.`,
                        ], R`(a) $-2$ m/s ve $4$ m/s, $\;$(b) $v(2{,}5) = 6$ m/s`),
                        quiz(R`$x(t) = 3t^2 - 2t$ (m) ise $t = 2$ s'deki anlık hız kaçtır?`, ["10 m/s", "8 m/s", "12 m/s", "4 m/s"], 0, R`$v = 6t - 2 = 12 - 2$.`),
                        quiz("Konum-zaman grafiğinin bir noktadaki teğetinin eğimi neyi verir?", ["O andaki hızı", "O andaki konumu", "Ortalama sürati", "Alınan yolu"], 0, R`$v = dx/dt$: teğetin eğimi anlık hızdır.`),
                        quiz(R`Anlık hızı $-6$ m/s olan bir cismin anlık sürati kaçtır?`, ["6 m/s", "−6 m/s", "0", "36 m/s"], 0, "Sürat hızın büyüklüğüdür."),
                    ],
                },
            ],
        },

        /* =========================== 3.4 =========================== */
        {
            no: "3.4", title: "Ortalama ve Anlık İvme", page: 63,
            lessons: [
                {
                    id: "ivme", title: "İvme: Hız Ne Kadar Hızlı Değişiyor?",
                    summary: "a = Δv / Δt ve a = dv/dt = d²x/dt².",
                    blocks: [
                        simple(R`Hız, konumun ne kadar hızlı değiştiğini söyler. <b>İvme</b> ise <b>hızın</b> ne kadar hızlı değiştiğini söyler. Gaza basınca hızın artar, frene basınca azalır: ikisinde de bir ivme vardır.`),
                        formula("Ortalama ivme", R`$t_1$ ve $t_2$ anları arasındaki ortalama ivme:
                            $$a_{ort} = \frac{v_2 - v_1}{t_2 - t_1} = \frac{\Delta v}{\Delta t}\quad(\text{m/s}^2)$$`),
                        def("Anlık ivme", R`Anlık ivme, ortalama ivmenin $\Delta t \to 0$ durumundaki limitidir ve herhangi bir $t$ anında hızın ne kadar hızlı değiştiğini gösterir:
                            $$a = \lim_{\Delta t \to 0}\frac{\Delta v}{\Delta t} = \frac{dv}{dt} = \frac{d}{dt}\left(\frac{dx}{dt}\right) = \frac{d^2x}{dt^2}$$
                            Anlık ivme, hızın zamana göre birinci türevi (konumun ikinci türevi), yani <b>hız-zaman grafiğinin o andaki eğimidir</b>.`),
                        widget("kinMotion", "Hızlanma ve yavaşlama", R`“Yavaşlayan” hazır ayarında oynat: başta $v > 0$, $a < 0$ olduğundan cisim yavaşlar; $v = 0$ olduğu an yön değiştirir ve sonra $-x$ yönünde hızlanır.`, { preset: 3, t: 1 }),
                        tip(R`İvmenin işareti tek başına “hızlanıyor/yavaşlıyor” demek değildir. <b>$v$ ile $a$ aynı işaretliyse</b> cisim hızlanır, <b>zıt işaretliyse</b> yavaşlar.`, "İşaretlere dikkat"),
                        ex(R`$x$-ekseni boyunca ilerleyen bir sürücü, 10 s içinde hızını düzgün olarak 10 m/s'den 30 m/s'ye çıkarıyor. Sürücünün ivmesini bulunuz.`, [
                            R`$a_{ort} = \dfrac{\Delta v}{\Delta t} = \dfrac{30 - 10}{10 - 0}$.`,
                        ], R`$a = 2$ m/s²`),
                        ex(R`Konumu $x(t) = -4t + 2t^2$ (m) olan cismin ivmesini bulunuz.`, [
                            R`$v(t) = \dfrac{dx}{dt} = -4 + 4t$ m/s.`,
                            R`$a(t) = \dfrac{dv}{dt} = 4$ m/s²: ivme sabittir.`,
                        ], R`$a = 4$ m/s² (sabit)`),
                        quiz("Hızı 4 s'de 20 m/s'den 8 m/s'ye düşen bir aracın ortalama ivmesi kaçtır?", ["−3 m/s²", "3 m/s²", "−12 m/s²", "7 m/s²"], 0, R`$\dfrac{8 - 20}{4}$.`),
                        quiz(R`$v = -5$ m/s ve $a = +2$ m/s² olan cisim için hangisi doğrudur?`, ["Yavaşlıyordur", "Hızlanıyordur", "Duruyordur", "Hızı sabittir"], 0, R`$v$ ile $a$ zıt işaretli: hızın büyüklüğü azalıyor.`),
                        quiz(R`$v(t) = 3t^2 + 1$ (m/s) ise $t = 2$ s'deki ivme kaçtır?`, ["12 m/s²", "13 m/s²", "6 m/s²", "3 m/s²"], 0, R`$a = dv/dt = 6t$.`),
                    ],
                },
            ],
        },

        /* =========================== 3.5 =========================== */
        {
            no: "3.5", title: "Sabit İvmeli Hareket", page: 64,
            lessons: [
                {
                    id: "sabit-ivme", title: "Sabit İvmeli Hareketin Denklemleri",
                    summary: "v = v₀ + at, x − x₀ = v₀t + ½at², v² = v₀² + 2a(x − x₀).",
                    blocks: [
                        simple(R`İvme sabitse hız her saniye <b>aynı miktarda</b> değişir: $a = 2$ m/s² demek, hızın her saniye 2 m/s artması demektir. Bu kadar düzenli bir hareket için konum ve hızı veren hazır formüller vardır.`),
                        def("Denklemlerin türetilmesi", R`$t = 0$'da cismin hızı $v_0$, konumu $x_0$ olsun ve ivme $a$ sabit olsun.
                            <ul>
                                <li>$a = \dfrac{dv}{dt} \Rightarrow \displaystyle\int_{v_0}^{v} dv = \int_0^t a\,dt \Rightarrow v = v_0 + at$ (Eş-1)</li>
                                <li>$v = \dfrac{dx}{dt} \Rightarrow \displaystyle\int_{x_0}^{x} dx = \int_0^t (v_0 + at)\,dt \Rightarrow x - x_0 = v_0t + \tfrac12 at^2$ (Eş-2)</li>
                                <li>Bu iki eşitlikten $t$ yok edilirse: $v^2 = v_0^2 + 2a(x - x_0)$ (Eş-3)</li>
                            </ul>`),
                        formula("Sabit ivmeli hareket denklemleri", R`$$1.\quad v = v_0 + at$$
                            $$2.\quad x - x_0 = v_0t + \tfrac12 at^2$$
                            $$3.\quad v^2 = v_0^2 + 2a(x - x_0)$$
                            $$4.\quad x - x_0 = v_{ort}\,t = \tfrac12(v_0 + v)\,t$$
                            İvme sabitken hız-zaman grafiği eğimi $a$ olan bir <b>doğru</b>, konum-zaman grafiği ise $x = x_0$'da başlayan bir <b>parabol</b>dür.`),
                        widget("kinMotion", "Sabit ivme laboratuvarı", R`$x_0$, $v_0$ ve $a$'yı seç, sonra oynat. Üstte cismin kendisi, altta $x$-$t$, $v$-$t$ ve $a$-$t$ grafikleri aynı anda çizilir.`, { x0: 0, v0: 1, a: 1.5, t: 2 }),
                        table(R`<table class="mtable"><thead><tr><th>Denklem</th><th>İçinde olmayan nicelik</th><th>Ne zaman kullan?</th></tr></thead><tbody>
                            <tr><td>$v = v_0 + at$</td><td>$x - x_0$</td><td>Yol sorulmuyor/verilmiyorsa</td></tr>
                            <tr><td>$x - x_0 = v_0t + \tfrac12at^2$</td><td>$v$</td><td>Son hız sorulmuyor/verilmiyorsa</td></tr>
                            <tr><td>$v^2 = v_0^2 + 2a(x - x_0)$</td><td>$t$</td><td>Zaman sorulmuyor/verilmiyorsa</td></tr>
                            <tr><td>$x - x_0 = \tfrac12(v_0 + v)t$</td><td>$a$</td><td>İvme sorulmuyor/verilmiyorsa</td></tr></tbody></table>`),
                        warn(R`Bu denklemler <b>sadece ivme sabitken</b> geçerlidir! İvme zamanla değişiyorsa integral (alan) yöntemini kullanmalısın (bkz. 3.8).`),
                        ex(R`$x$-ekseni boyunca ilerleyen bir sürücü, 10 s içinde hızını düzgün olarak 10 m/s'den 30 m/s'ye çıkarıyor. (a) Sürücünün ivmesini bulunuz. (b) Bu ivmelenme sürecinin ilk yarısında otomobil ne kadar yol alır? (c) Bütün süreçte ne kadar yol alır?`, [
                            R`(a) $a = \dfrac{30 - 10}{10 - 0} = 2$ m/s².`,
                            R`(b) İlk yarı $t = 5$ s: $\Delta x = v_0t + \tfrac12at^2 = 10\cdot5 + \tfrac12\cdot2\cdot5^2 = 50 + 25 = 75$ m.`,
                            R`(c) $t = 10$ s: $\Delta x = 10\cdot10 + \tfrac12\cdot2\cdot10^2 = 100 + 100 = 200$ m.`,
                            R`Kontrol (Eş-3): $30^2 = 10^2 + 2\cdot2\cdot\Delta x \Rightarrow \Delta x = \dfrac{800}{4} = 200$ m ✓`,
                        ], R`(a) $2$ m/s², $\;$(b) $75$ m, $\;$(c) $200$ m`),
                        quiz(R`Durgun hâlden $a = 3$ m/s² ile harekete başlayan bir cismin 4 s sonundaki hızı kaçtır?`, ["12 m/s", "24 m/s", "7 m/s", "48 m/s"], 0, R`$v = 0 + 3\cdot4$.`),
                        quiz(R`20 m/s hızla giden bir araç sabit ivmeyle yavaşlayıp 40 m'de duruyor. İvmesi kaçtır?`, ["−5 m/s²", "5 m/s²", "−10 m/s²", "−0,5 m/s²"], 0, R`$0 = 20^2 + 2a\cdot40 \Rightarrow a = -400/80$.`),
                        quiz(R`Durgun hâlden $a = 2$ m/s² ile başlayan cisim ilk 3 s'de kaç metre yol alır?`, ["9 m", "6 m", "18 m", "3 m"], 0, R`$\tfrac12\cdot2\cdot3^2$.`),
                    ],
                },
                {
                    id: "ivme-zaman-grafigi", title: "İvme-Zaman Grafiğinden Hız ve Yol",
                    summary: "Aralık aralık sabit ivme: her parçaya denklemleri uygula.",
                    blocks: [
                        simple(R`İvme bütün hareket boyunca sabit olmayabilir ama <b>parça parça sabit</b> olabilir: önce gaza bas, sonra sabit git, sonra fren yap. Her parçayı ayrı bir sabit ivmeli hareket gibi çöz; bir parçanın <b>son hızı</b>, sonrakinin <b>ilk hızı</b> olur.`),
                        tip(R`İvme-zaman grafiğinin altındaki alan hızdaki değişimi verir: $\Delta v = a\,\Delta t$. Hız-zaman grafiğinin altındaki alan ise yer değiştirmeyi verir.`, "Alan kuralı"),
                        widget("kinAccPiece", "Parça parça sabit ivme", R`Ders notundaki örnek: $0$–$10$ s'de $a = 2$, $10$–$15$ s'de $a = 0$, $15$–$20$ s'de $a = -3$ m/s². İvmeleri değiştir; tablo her aralığın $\Delta v$ ve $\Delta x$ değerini gösterir.`, { segs: [[2, 10], [0, 5], [-3, 5]], v0: 0 }),
                        ex(R`Durgun hâlden harekete başlayan bir cismin ivmesi $0$–$10$ s aralığında $2$ m/s², $10$–$15$ s aralığında $0$, $15$–$20$ s aralığında $-3$ m/s²'dir. (a) $10$ s ve $20$ s anlarında cismin hızı nedir? (b) İlk $20$ s içinde cisim ne kadar yol almıştır?`, [
                            R`(a) $0$–$10$ s: $v = v_0 + at = 0 + 2\cdot10 = 20$ m/s. $\;10$–$15$ s'de $a = 0$: hız sabit, $20$ m/s.`,
                            R`$15$–$20$ s: ilk hız $20$ m/s, $a = -3$ m/s²: $v = 20 + (-3)(5) = 5$ m/s.`,
                            R`(b) $0$–$10$ s: $v^2 = v_0^2 + 2a\Delta x_1 \Rightarrow \Delta x_1 = \dfrac{20^2 - 0^2}{2\cdot2} = 100$ m.`,
                            R`$10$–$15$ s: $\Delta x_2 = 20\cdot5 = 100$ m.`,
                            R`$15$–$20$ s: $\Delta x_3 = \dfrac{5^2 - 20^2}{2\cdot(-3)} = \dfrac{-375}{-6} = 62{,}5$ m.`,
                            R`Toplam: $\Delta x = 100 + 100 + 62{,}5 = 262{,}5$ m.`,
                        ], R`$v(10) = 20$ m/s, $v(20) = 5$ m/s, $\Delta x = 262{,}5$ m`),
                        quiz(R`Bir cismin ivmesi 4 s boyunca $3$ m/s² ise hızı ne kadar değişir?`, ["12 m/s", "7 m/s", "0,75 m/s", "24 m/s"], 0, R`$\Delta v = a\Delta t$ = a-t grafiğinin altındaki alan.`),
                        quiz("İvmesi sıfır olan bir aralıkta hız-zaman grafiği nasıldır?", ["Yatay bir doğru", "Eğik bir doğru", "Parabol", "Dikey bir doğru"], 0, "Hız değişmez: sabit hız."),
                    ],
                },
            ],
        },

        /* =========================== 3.6 =========================== */
        {
            no: "3.6", title: "Serbest Düşme", page: 69,
            lessons: [
                {
                    id: "serbest-dusme", title: "Serbest Düşme ve Düşey Atış",
                    summary: "a = −g: v = v₀ − gt, y − y₀ = v₀t − ½gt².",
                    blocks: [
                        simple(R`Elindeki topu bırak ya da yukarı at: yukarı çıkarken yavaşlar, tepe noktasında bir an durur, sonra aşağı inerken hızlanır. Bütün bu süre boyunca ivmesi <b>hiç değişmez</b>: hep aşağı doğru, yaklaşık $9{,}8$ m/s². Yani serbest düşme, sabit ivmeli hareketin özel bir hâlidir.`),
                        def("Serbest düşme", R`Dünya yüzeyinin yakınlarında (hava direnci ihmal edilirse) tüm cisimler büyüklüğü $9{,}8$ m/s² ve yönü dünyanın merkezine doğru olan bir ivmenin etkisinde hareket eder. Bu ivme <b>$g$</b> ile gösterilir.
                            $y$-ekseni düşeyde ve <b>yukarı yönde</b> alınırsa serbest düşmede cismin ivmesi $a = -g$ olur.`),
                        formula("Serbest düşme denklemleri", R`Sabit ivme denklemlerinde $a = -g$ ve $x \to y$ yazılır:
                            $$v = v_0 - gt\quad(\text{Eş-1})$$
                            $$y - y_0 = v_0t - \tfrac12 gt^2\quad(\text{Eş-2})$$
                            $$v^2 = v_0^2 - 2g(y - y_0)\quad(\text{Eş-3})$$`),
                        widget("kinFall", "Binadan yukarı atış", R`50 m'lik binanın tepesinden 20 m/s ile yukarı atılan taş. Oynat: tepe noktasında hız (yeşil ok) sıfır olur ama ivme (turuncu ok) hep aynıdır. $v_0 = 0$ yaparsan serbest bırakma olur.`, { h: 50, v0: 20, g: 10 }),
                        tip(R`Tepe noktasında <b>$v = 0$</b>'dır, ama <b>$a = -g$</b>'dir; ivme sıfır değildir! Ayrıca aynı seviyeden geçerken hızın büyüklüğü aynıdır, yönü terstir.`, "Tepe noktası"),
                        ex(R`50 m yüksekliğindeki bir binanın tepesinden bir taş düşey doğrultuda yukarı doğru 20 m/s hızla fırlatılıyor ($g = 10$ m/s²). (a) Taş maksimum yüksekliğe ne kadar zamanda çıkar? (b) Bu nokta yerden ne kadar yüksektedir? (c) Taş fırlatıldığı seviyeye ne kadar zamanda gelir, bu noktada hızı ne olur? (d) $t = 5$ s anında taşın hızı ve konumu nedir?`, [
                            R`(a) Maksimum yükseklikte $v = 0$: $0 = 20 - 10t \Rightarrow t = 2$ s.`,
                            R`(b) $v^2 = v_0^2 - 2g(y - y_0) \Rightarrow 0 = 400 - 20(y - y_0) \Rightarrow y - y_0 = 20$ m; yerden yükseklik $h = 50 + 20 = 70$ m.`,
                            R`(c) $y - y_0 = 0$: $0 = 20t - 5t^2 \Rightarrow t = \dfrac{2v_0}{g} = 4$ s; $\;v = 20 - 10\cdot4 = -20$ m/s (aşağı doğru).`,
                            R`(d) $v = 20 - 10\cdot5 = -30$ m/s; $\;y - y_0 = \dfrac{v^2 - v_0^2}{-2g} = \dfrac{900 - 400}{-20} = -25$ m.`,
                            R`Taş, atıldığı seviyenin 25 m altında, yani yerden $50 - 25 = 25$ m yüksektedir.`,
                        ], R`(a) $2$ s, (b) $70$ m, (c) $4$ s ve $-20$ m/s, (d) $v = -30$ m/s, yerden $25$ m`),
                        widget("kinFall", "Helikopterden bırakılan paket", R`Paket bırakıldığı anda helikopterle aynı hıza sahiptir: yerden 12 m yüksekte, 12 m/s ile <b>yukarı</b> gidiyor. Önce biraz yükselip sonra düşer.`, { h: 12, v0: 12, g: 10 }),
                        ex(R`Bir helikopterin yerden yüksekliği $y = 3t^2$ ile veriliyor ($t$ saniye, $y$ metre). $t = 2$ s anında helikopterden bir paket serbest bırakılıyor ($g = 10$ m/s²). (a) Paket ne kadar zamanda yere ulaşır? (b) Paket yere ulaştığı anda hızının büyüklüğü kaç m/s'dir? (c) Paketin ivmesi için ne söyleyebilirsiniz?`, [
                            R`Bırakılma anı: $v = \dfrac{dy}{dt} = 6t = 12$ m/s (yukarı), $\;y_0 = 3\cdot2^2 = 12$ m. Paket bu hız ve yükseklikle harekete başlar.`,
                            R`(a) $y - y_0 = v_0t - \tfrac12gt^2$: $\;0 - 12 = 12t - 5t^2 \Rightarrow 5t^2 - 12t - 12 = 0$.`,
                            R`$t = \dfrac{12 + \sqrt{144 + 240}}{10} = \dfrac{12 + 19{,}6}{10} \approx 3{,}16$ s.`,
                            R`(b) $v = v_0 - gt = 12 - 10\cdot3{,}16 \approx -19{,}6$ m/s: büyüklüğü $19{,}6$ m/s.`,
                            R`(c) Bırakıldıktan sonra pakete sadece yerçekimi etki eder: $a = \dfrac{dv}{dt} = -g = -10$ m/s², sabittir.`,
                        ], R`(a) $\approx 3{,}16$ s, (b) $\approx 19{,}6$ m/s, (c) $a = -10$ m/s² (sabit)`),
                        quiz(R`Yukarı doğru 30 m/s ile atılan bir top kaç saniyede tepe noktasına çıkar? ($g = 10$ m/s²)`, ["3 s", "6 s", "30 s", "0,3 s"], 0, R`$0 = 30 - 10t$.`),
                        quiz("Yukarı atılan bir cisim tepe noktasındayken ivmesi nedir?", ["−g (aşağı doğru)", "Sıfır", "+g (yukarı doğru)", "Sonsuz"], 0, "Hız sıfırdır ama ivme her an −g'dir."),
                        quiz(R`Serbest bırakılan bir cisim 2 s'de kaç metre düşer? ($g = 10$ m/s²)`, ["20 m", "10 m", "40 m", "5 m"], 0, R`$\tfrac12\cdot10\cdot2^2$.`),
                    ],
                },
            ],
        },

        /* =========================== 3.7 =========================== */
        {
            no: "3.7", title: "Hareket Grafikleri", page: 72,
            lessons: [
                {
                    id: "hareket-grafikleri", title: "Konum, Hız ve İvme Grafikleri",
                    summary: "Duran, sabit hızlı ve sabit ivmeli cismin x-t, v-t, a-t grafikleri.",
                    blocks: [
                        simple(R`Üç grafik birbirine zincirle bağlıdır: <b>$x$-$t$'nin eğimi</b> hızı, <b>$v$-$t$'nin eğimi</b> ivmeyi verir. Geriye doğru da gidebilirsin: <b>$v$-$t$'nin altındaki alan</b> yer değiştirmeyi, <b>$a$-$t$'nin altındaki alan</b> hız değişimini verir.`),
                        table(R`<table class="mtable"><thead><tr><th>Hareket</th><th>Konum-zaman</th><th>Hız-zaman</th><th>İvme-zaman</th></tr></thead><tbody>
                            <tr><td>Duran cisim</td><td>Yatay doğru ($x$ sabit)</td><td>$v = 0$ (eksen üzerinde)</td><td>$a = 0$</td></tr>
                            <tr><td>Sabit hızla hareket</td><td>Eğik doğru (eğim $= v$)</td><td>Yatay doğru ($v$ sabit)</td><td>$a = 0$</td></tr>
                            <tr><td>Sabit ivmeyle hareket</td><td>Parabol</td><td>Eğik doğru (eğim $= a$)</td><td>Yatay doğru ($a$ sabit)</td></tr></tbody></table>`),
                        widget("kinMotion", "Üç grafik bir arada", R`Hazır ayarlar arasında geçiş yap ve tablodaki şekilleri gör. Yeşil kesikli çizgi, $x$-$t$ grafiğine o andaki teğettir: eğimi $v$-$t$ grafiğindeki noktanın değeridir.`, { preset: 0, t: 3 }),
                        def("Grafikler arası ilişkiler", R`<ul>
                            <li>$x$-$t$ grafiğinin eğimi $= v$ $\quad\left(v = \dfrac{dx}{dt}\right)$</li>
                            <li>$v$-$t$ grafiğinin eğimi $= a$ $\quad\left(a = \dfrac{dv}{dt}\right)$</li>
                            <li>$v$-$t$ grafiğinin altındaki alan $= \Delta x$</li>
                            <li>$a$-$t$ grafiğinin altındaki alan $= \Delta v$</li>
                        </ul>`),
                        tip(R`Hız-zaman grafiği $t$ ekseninin <b>altına</b> inerse cisim $-x$ yönünde gidiyordur ve oradaki alan <b>negatif</b> yer değiştirme olarak sayılır. Toplam yolu bulurken ise alanların mutlak değerleri toplanır.`),
                        quiz(R`Hız-zaman grafiği eğik bir doğru olan cismin ivme-zaman grafiği nasıldır?`, ["Yatay doğru (sabit ivme)", "Eğik doğru", "Parabol", R`$a = 0$`], 0, R`$v$-$t$'nin eğimi sabit: ivme sabit.`),
                        quiz("Konum-zaman grafiği parabol olan bir cisim için hangisi doğrudur?", ["İvmesi sabittir", "Hızı sabittir", "Duruyordur", "İvmesi sıfırdır"], 0, R`$x = x_0 + v_0t + \tfrac12at^2$: parabol, sabit ivmeli hareketin imzasıdır.`),
                        quiz(R`$v$-$t$ grafiğinde 0–4 s arasında hız sabit 5 m/s ise bu aralıktaki yer değiştirme kaçtır?`, ["20 m", "5 m", "1,25 m", "9 m"], 0, "Dikdörtgenin alanı: 5 × 4."),
                    ],
                },
            ],
        },

        /* =========================== 3.8 =========================== */
        {
            no: "3.8", title: "İvmenin Sabit Olmadığı Durum", page: 75,
            lessons: [
                {
                    id: "egri-alti-alan", title: "İntegral ve Eğri Altındaki Alan",
                    summary: "v = v₀ + ∫a dt, x = x₀ + ∫v dt.",
                    blocks: [
                        simple(R`İvme sürekli değişiyorsa $v = v_0 + at$ gibi hazır formüller işe yaramaz. Ama bir yol hep çalışır: zamanı <b>çok küçük dilimlere</b> böl, her dilimde ivmeyi sabit kabul et ve katkıları topla. Bu toplama işleminin adı <b>integral</b>, geometrik anlamı da <b>eğri altındaki alan</b>dır.`),
                        formula("İntegral ile hız ve konum", R`Cismin ivmesi sabit değilse hızını $v(t)$ ve konumunu $x(t)$ integrasyon yoluyla buluruz:
                            $$a = \frac{dv}{dt} \Rightarrow v_1 = v_0 + \int_{t_0}^{t_1} a\,dt, \qquad \int_{t_0}^{t_1} a\,dt = a\text{-}t \text{ grafiğinde eğri altındaki alan}$$
                            $$v = \frac{dx}{dt} \Rightarrow x_1 = x_0 + \int_{t_0}^{t_1} v\,dt, \qquad \int_{t_0}^{t_1} v\,dt = v\text{-}t \text{ grafiğinde eğri altındaki alan}$$
                            İntegrasyon analitik olarak veya grafik yaklaşımı ile yapılır.`),
                        table(R`<table class="mtable"><thead><tr><th></th><th>Türev ($\to$)</th><th>İntegral ($\leftarrow$)</th></tr></thead><tbody>
                            <tr><td>$x(t) \to v(t)$</td><td>$v = \dfrac{dx}{dt}$</td><td>$x(t) = x_0 + \displaystyle\int_0^t v\,dt$</td></tr>
                            <tr><td>$v(t) \to a(t)$</td><td>$a = \dfrac{dv}{dt}$</td><td>$v(t) = v_0 + \displaystyle\int_0^t a\,dt$</td></tr></tbody></table>`),
                        widget("kinAccPiece", "Alanlarla hız ve konum", R`Her aralıktaki ivmeyi değiştir. Turuncu alan büyüdükçe hız artar; yeşil alan (hız eğrisinin altı) da yer değiştirmeyi verir. Eksenin altındaki alanlar eksi sayılır.`, { segs: [[3, 4], [-2, 4], [1, 2]], v0: 0, editV0: true }),
                        tip(R`İntegral kuralı: $\displaystyle\int t^n\,dt = \frac{t^{n+1}}{n+1}$. Örneğin $\displaystyle\int_0^t 6t\,dt = 3t^2$.`, "İntegral hatırlatması"),
                        ex(R`Durgun hâlden $x_0 = 0$'dan harekete başlayan bir cismin ivmesi $a(t) = 6t$ m/s² ile veriliyor. $t = 2$ s anında cismin hızını ve konumunu bulunuz.`, [
                            R`İvme sabit değil: sabit ivme formülleri <b>kullanılamaz</b>.`,
                            R`$v(t) = v_0 + \displaystyle\int_0^t 6t\,dt = 0 + 3t^2 \Rightarrow v(2) = 12$ m/s.`,
                            R`$x(t) = x_0 + \displaystyle\int_0^t 3t^2\,dt = 0 + t^3 \Rightarrow x(2) = 8$ m.`,
                        ], R`$v(2) = 12$ m/s, $x(2) = 8$ m`),
                        widget("kinXt", "x(t) = t³ için hız", R`Yukarıdaki örneğin konum fonksiyonu. Teğetin eğimi $v = 3t^2$'ye eşit; $t = 2$'de $12$ m/s olduğunu kontrol et.`, { c: [0, 0, 0, 1], T: 3, mode: 1, t: 2, dt: 0.5 }),
                        quiz(R`$v(t) = 4t$ (m/s) olan cismin ilk 3 s'deki yer değiştirmesi kaçtır?`, ["18 m", "12 m", "36 m", "6 m"], 0, R`$\int_0^3 4t\,dt = 2t^2\big|_0^3 = 18$ (üçgenin alanı: $\tfrac12\cdot3\cdot12$).`),
                        quiz("İvme-zaman grafiğinin altındaki alan neyi verir?", ["Hızdaki değişimi", "Yer değiştirmeyi", "Konumu", "İvmedeki değişimi"], 0, R`$\Delta v = \int a\,dt$.`),
                    ],
                },
            ],
        },
    ];

    global.CHAPTERS = global.CHAPTERS || {};
    global.CHAPTERS["dogrusal-hareket"] = {
        no: 3, id: "dogrusal-hareket", title: "Bir Doğru Boyunca Hareket",
        intro: "Konum ve yer değiştirme, ortalama hız ve sürat, anlık hız, ivme, sabit ivmeli hareket, serbest düşme, hareket grafikleri ve eğri altındaki alan.",
        sections,
    };
})(window);
