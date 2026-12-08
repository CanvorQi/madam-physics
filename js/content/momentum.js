/*
 * Bölüm 9 - Kütle Merkezi ve Çizgisel Momentum (Genel Fizik I Ders Notları, s. 198-234)
 * Kütle merkezi, parçacık sistemlerinde Newton yasası, momentum, itme, korunum, çarpışmalar, roketler.
 */
(function (global) {
    "use strict";

    const R = String.raw;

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
        /* =========================== 9.1 =========================== */
        {
            no: "9.1", title: "Kütle Merkezi", page: 199,
            lessons: [
                {
                    id: "kutle-merkezi", title: "Parçacık Sistemlerinin Kütle Merkezi",
                    summary: "x_km = Σmᵢxᵢ / M: kütlelerin ağırlıklı ortalaması.",
                    blocks: [
                        simple(R`Bir tahterevallide ağır çocuk ortaya daha yakın oturmalıdır. Çünkü sistemin “denge noktası”, kütlelerin <b>ağırlıklı ortalaması</b> olan kütle merkezidir: ağır kütle bu noktayı kendine doğru çeker.`),
                        formula("Kütle merkezi", R`$x$ ekseni üzerinde $x_1$ ve $x_2$'deki $m_1$ ve $m_2$ kütleleri için:
                            $$x_{km} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}$$
                            $n$ parçacık için ($M = \sum m_i$ toplam kütle):
                            $$x_{km} = \frac{1}{M}\sum_{i=1}^{n}m_ix_i,\qquad y_{km} = \frac{1}{M}\sum m_iy_i,\qquad z_{km} = \frac{1}{M}\sum m_iz_i$$
                            Vektörel olarak: $\;\vec r_{km} = \dfrac{1}{M}\sum m_i\vec r_i$`),
                        def("Kütle merkezinin anlamı", R`Bir parçacık sisteminin kütle merkezi, <b>tüm kütlenin toplandığı</b> ve sisteme etkiyen <b>tüm dış kuvvetlerin etkidiği</b> bir nokta gibi düşünülebilir. Havaya fırlatılan bir beyzbol sopasının diğer noktaları karmaşık hareket ederken, kütle merkezi düzgün bir <b>eğik atış</b> parabolü çizer.`),
                        ex(R`Kütleleri $m_1 = m_2 = 1{,}0$ kg ve $m_3 = 2$ kg olan üç parçacık sırasıyla $(1, 0)$, $(2, 0)$ ve $(0, 2)$ m noktalarındadır. Sistemin kütle merkezini bulunuz.`, [
                            R`$x_{km} = \dfrac{(1)(1) + (1)(2) + (2)(0)}{1 + 1 + 2} = \dfrac34 = 0{,}75$ m.`,
                            R`$y_{km} = \dfrac{(1)(0) + (1)(0) + (2)(2)}{4} = 1$ m.`,
                            R`$\vec r_{km} = 0{,}75\,\hat i + \hat j$ m; $\;\theta = \tan^{-1}\dfrac{1}{0{,}75} \approx 53{,}1^\circ$.`,
                        ], R`$\vec r_{km} = 0{,}75\,\hat i + 1\,\hat j$ m`),
                        widget("centerOfMass", "Kütle merkezini bul", R`Örnekteki üç parçacık. Noktaları sürükle ya da tablodaki kütleleri değiştir: kırmızı halka (KM) ağır kütleye doğru kayar.`, { pts: [[1, 1, 0], [1, 2, 0], [2, 0, 2]], range: 3 }),
                        ex(R`$xy$-düzleminde konumları $\vec r_1 = 12\,\hat j$ cm, $\vec r_2 = -12\,\hat i$ cm ve $\vec r_3 = 12\,\hat i - 12\,\hat j$ cm olan cisimlerin kütleleri sırasıyla $m_1 = 0{,}4$ kg, $m_2 = m_3 = 0{,}8$ kg'dır. Kütle merkezini bulunuz.`, [
                            R`$x_{km} = \dfrac{(0{,}4)(0) + (0{,}8)(-12) + (0{,}8)(12)}{2} = 0$.`,
                            R`$y_{km} = \dfrac{(0{,}4)(12) + (0{,}8)(0) + (0{,}8)(-12)}{2} = \dfrac{4{,}8 - 9{,}6}{2} = -2{,}4$ cm.`,
                        ], R`$\vec r_{km} = -2{,}4\,\hat j$ cm`),
                        quiz(R`2 kg'lık kütle $x = 0$'da, 3 kg'lık kütle $x = 5$ m'de. Kütle merkezi nerededir?`, ["x = 3 m", "x = 2,5 m", "x = 2 m", "x = 1,5 m"], 0, R`$\dfrac{0 + 15}{5}$.`),
                        quiz("Eşit kütleli iki parçacığın kütle merkezi nerededir?", ["Tam ortalarında", "Birinin üzerinde", "Sistemin dışında", "Belirlenemez"], 0, "Ağırlıklar eşit: basit ortalama."),
                    ],
                },
                {
                    id: "kati-cisim-kutle-merkezi", title: "Katı Cisimlerin Kütle Merkezi",
                    summary: "x_km = (1/M)∫x dm; simetri varsa KM simetri elemanı üzerindedir.",
                    blocks: [
                        simple(R`Bir cetvel, bir tabak, bir top gibi sürekli cisimlerde parçacık sayısı sonsuzdur; toplamı integrale çeviririz. Ama çoğu zaman integrale gerek bile yoktur: homojen bir cismin kütle merkezi <b>simetri merkezindedir</b>.`),
                        formula("Katı cisimlerin kütle merkezi", R`Kesikli toplam yerine sürekli toplam (integral) kullanılır:
                            $$x_{km} = \frac1M\int x\,dm,\qquad y_{km} = \frac1M\int y\,dm,\qquad z_{km} = \frac1M\int z\,dm$$`),
                        table(R`<table class="mtable"><thead><tr><th>Cisim</th><th>Yoğunluk</th><th>$dm$</th><th>$x_{km}$</th></tr></thead><tbody>
                            <tr><td>Çubuk (uzunluk $L$)</td><td>çizgisel $\lambda = M/L$</td><td>$\lambda\,dx$</td><td>$\dfrac1M\displaystyle\int x\lambda\,dx$</td></tr>
                            <tr><td>Plaka (alan $A$)</td><td>yüzeysel $\sigma = M/A$</td><td>$\sigma\,dA$</td><td>$\dfrac1A\displaystyle\int x\,dA$</td></tr>
                            <tr><td>Hacimli cisim ($V$)</td><td>hacimsel $\rho = M/V$</td><td>$\rho\,dV$</td><td>$\dfrac1V\displaystyle\int x\,dV$</td></tr></tbody></table>`),
                        tip(R`Cismin simetrisi (simetri noktası, ekseni, düzlemi) uygunsa integrale gerek kalmayabilir; kütle merkezi simetri elemanı üzerindedir. Kürenin kütle merkezi merkezidir; dikdörtgenin kütle merkezi köşegenlerinin kesişim noktasıdır.`, "Simetri kısayolu"),
                        ex(R`(a) Kütlesi $M$ ve uzunluğu $L$ olan homojen bir çubuğun kütle merkezini bulunuz. (b) Çubuğun çizgisel kütle yoğunluğu $\lambda = \alpha x$ ise ($x$ sol uçtan uzaklık, $\alpha$ sabit) kütle merkezini bulunuz.`, [
                            R`(a) $\lambda = M/L$: $\;x_{km} = \dfrac1M\displaystyle\int_0^Lx\lambda\,dx = \dfrac{\lambda}{M}\dfrac{L^2}{2} = \dfrac{M}{L}\dfrac{L^2}{2M} = \dfrac L2$.`,
                            R`(b) Önce toplam kütle: $M = \displaystyle\int_0^L\alpha x\,dx = \dfrac{\alpha L^2}{2}$.`,
                            R`$x_{km} = \dfrac1M\displaystyle\int_0^Lx(\alpha x)\,dx = \dfrac{\alpha L^3}{3M} = \dfrac{\alpha L^3}{3}\cdot\dfrac{2}{\alpha L^2}$.`,
                        ], R`(a) $x_{km} = L/2$, $\;$(b) $x_{km} = \dfrac{2L}{3}$`),
                        ex(R`Kütlesi $M$ olan dik üçgen biçimindeki homojen plakanın dik kenarları $x$ ekseni boyunca $a$, $x = a$'da düşey olarak $b$'dir (hipotenüs orijinden $(a, b)$'ye). Kütle merkezini bulunuz.`, [
                            R`$x$ konumundaki düşey şeridin yüksekliği $y = \dfrac{b}{a}x$; $\;dm = \dfrac{M}{ab/2}\,y\,dx = \dfrac{2M}{ab}\cdot\dfrac{b}{a}x\,dx$.`,
                            R`$x_{km} = \dfrac1M\displaystyle\int_0^a x\,dm = \dfrac{2}{a^2}\int_0^ax^2\,dx = \dfrac{2}{a^2}\cdot\dfrac{a^3}{3} = \dfrac{2a}{3}$.`,
                            R`$y$ için yatay şeritler: genişlik $a - x = a\left(1 - \dfrac yb\right)$; $\;y_{km} = \dfrac{2}{b}\displaystyle\int_0^by\left(1 - \dfrac yb\right)dy = \dfrac2b\left(\dfrac{b^2}{2} - \dfrac{b^2}{3}\right) = \dfrac b3$.`,
                        ], R`$x_{km} = \dfrac{2a}{3}$, $\;y_{km} = \dfrac{b}{3}$`),
                        quiz("Homojen bir çemberin (halka) kütle merkezi nerededir?", ["Merkezinde (cismin dışında)", "Çember üzerinde", "En alt noktasında", "Belirlenemez"], 0, "Simetri merkezi; orada madde olmasa da!"),
                        quiz(R`$\lambda = \alpha x$ yoğunluklu çubuğun KM'si neden $L/2$'den büyüktür?`, ["Kütle sağ uca doğru artar", "Çubuk uzundur", "α sabittir", "Değildir, L/2'dir"], 0, "Ağır taraf KM'yi kendine çeker."),
                    ],
                },
            ],
        },

        /* =========================== 9.2 =========================== */
        {
            no: "9.2", title: "Parçacık Sistemlerinde Newton'un İkinci Yasası", page: 207,
            lessons: [
                {
                    id: "km-hareketi", title: "Kütle Merkezinin Hareketi",
                    summary: "M a_km = F_net,dış: iç kuvvetler KM'yi hareket ettiremez.",
                    blocks: [
                        simple(R`Havai fişek gökyüzünde patladığında parçalar her yöne saçılır; ama bütün parçaların kütle merkezi, patlama hiç olmamış gibi <b>aynı parabolü</b> izlemeye devam eder. Çünkü patlamadaki kuvvetler <b>iç kuvvetlerdir</b> ve birbirini götürür.`),
                        formula("Kütle merkezinin hızı ve ivmesi", R`$M\vec r_{km} = m_1\vec r_1 + m_2\vec r_2 + \ldots$ ifadesinin zamana göre türevi:
                            $$M\vec v_{km} = m_1\vec v_1 + m_2\vec v_2 + \ldots + m_n\vec v_n$$
                            Bir kez daha türev alınırsa:
                            $$M\vec a_{km} = m_1\vec a_1 + m_2\vec a_2 + \ldots + m_n\vec a_n$$`),
                        formula("Sistem için Newton'un ikinci yasası", R`$m_i\vec a_i = \vec F_i$ ve her kuvvet dış ve iç bileşene ayrılır: $\vec F_i = \vec F_i^{\,dış} + \vec F_i^{\,iç}$.
                            $$M\vec a_{km} = (\vec F_1^{\,dış} + \ldots + \vec F_n^{\,dış}) + (\vec F_1^{\,iç} + \ldots + \vec F_n^{\,iç})$$
                            İkinci parantez Newton'un üçüncü yasası gereği <b>sıfırdır</b>. Dolayısıyla:
                            $$M\vec a_{km} = \vec F_{net}\qquad(F_{net,x} = Ma_{km,x},\; F_{net,y} = Ma_{km,y},\; F_{net,z} = Ma_{km,z})$$
                            Sistemin kütle merkezi, tüm kütlenin toplandığı ve tüm dış kuvvetlerin etkidiği noktasal bir kütle gibi hareket eder.`),
                        def("Patlayan roket", R`<ul><li>Yerden ateşlenen bir roket yerçekiminin etkisiyle parabolik bir yol izler ve belli bir anda patlayarak birçok parçaya ayrılır.</li>
                            <li>Patlamadaki kuvvetler iç kuvvetlerdir; vektörel toplamları sıfırdır.</li>
                            <li>Sisteme etkiyen dış kuvvet hâlâ sadece yerçekimidir. Bu yüzden kütle merkezinin yörüngesi, patlamadan önceki parabolün <b>devamıdır</b>.</li></ul>`),
                        quiz("Havada patlayan bir mermi parçalarının kütle merkezi nasıl hareket eder?", ["Patlama olmamış gibi aynı parabolde", "Patlama noktasında durur", "Düşey olarak düşer", "Dağınık, belirlenemez"], 0, "Sadece dış kuvvet (yerçekimi) KM'yi etkiler."),
                        quiz("Buz üzerinde duran iki kişi birbirini itiyor. Sistemin kütle merkezi ne yapar?", ["Yerinde kalır", "İtenin tarafına kayar", "Ağır olana doğru hızlanır", "Yukarı çıkar"], 0, "Yatayda dış kuvvet yok: KM başta durgunsa durgun kalır."),
                    ],
                },
            ],
        },

        /* =========================== 9.3 =========================== */
        {
            no: "9.3", title: "Çizgisel Momentum", page: 210,
            lessons: [
                {
                    id: "cizgisel-momentum", title: "Bir Parçacığın ve Sistemin Momentumu",
                    summary: "p = mv; F_net = dp/dt; P = M v_km.",
                    blocks: [
                        simple(R`Aynı hızla gelen bir tenis topunu durdurmak kolaydır, bir kamyonu durdurmak değildir. “Hareket miktarı” hem kütleye hem hıza bağlıdır; buna <b>momentum</b> denir. Bir cismin momentumunu değiştirmenin tek yolu ona bir dış kuvvet uygulamaktır.`),
                        formula("Çizgisel momentum", R`Kütlesi $m$, hızı $\vec v$ olan cismin çizgisel momentumu:
                            $$\vec p = m\vec v\qquad(\text{kg}\cdot\text{m/s})$$
                            Zamana göre türev alınırsa:
                            $$\frac{d\vec p}{dt} = m\frac{d\vec v}{dt} = m\vec a = \vec F_{net}$$
                            <b>Bir cismin çizgisel momentumunun değişim hızı, cisme etkiyen net kuvvete eşittir ve onunla aynı yöndedir.</b> Bu, Newton'un ikinci yasasının bir başka ifadesidir. Dış kuvvet sıfırsa momentum değişmez.`),
                        formula("Parçacık sisteminin momentumu", R`$$\vec P = \vec p_1 + \vec p_2 + \ldots + \vec p_n = m_1\vec v_1 + \ldots + m_n\vec v_n = M\vec v_{km}$$
                            $$\frac{d\vec P}{dt} = M\vec a_{km} = \vec F_{net}$$
                            Sistemin momentumu ancak bir <b>dış</b> kuvvetle değişebilir.`),
                        ex(R`Kütlesi 2 kg olan cismin hızı $(2\,\hat i + 3\,\hat j)$ m/s, kütlesi 3 kg olan cismin hızı $(\hat i - 6\,\hat j)$ m/s'dir. Sistemin kütle merkezinin hızını ve momentumunu bulunuz.`, [
                            R`$\vec v_{km} = \dfrac{\sum m_i\vec v_i}{M} = \dfrac{2(2\,\hat i + 3\,\hat j) + 3(\hat i - 6\,\hat j)}{5} = \dfrac{7\,\hat i - 12\,\hat j}{5}$.`,
                            R`$\vec v_{km} = 1{,}4\,\hat i - 2{,}4\,\hat j$ m/s.`,
                            R`$\vec P = M\vec v_{km} = 7\,\hat i - 12\,\hat j$ kg·m/s.`,
                        ], R`$\vec v_{km} = 1{,}4\,\hat i - 2{,}4\,\hat j$ m/s, $\;\vec P = 7\,\hat i - 12\,\hat j$ kg·m/s`),
                        ex(R`Yerden yukarı doğru ateşlenen bir roket 1000 m yükseklikte 300 m/s hıza sahipken patlayarak üç eşit parçaya bölünüyor. Birinci parça 450 m/s hızla aynı yönde (yukarı), ikincisi 240 m/s hızla doğuya gidiyor. Üçüncü parçanın hızı nedir?`, [
                            R`Patlama anında momentum korunur (patlama kuvvetleri iç kuvvet, süre çok kısa): $M\vec v = m\vec v_1 + m\vec v_2 + m\vec v_3$, $\;m = M/3$.`,
                            R`$\vec v_3 = 3\vec v - \vec v_1 - \vec v_2 = 900\,\hat j - 450\,\hat j - 240\,\hat i$ (doğu $\hat i$, yukarı $\hat j$).`,
                        ], R`$\vec v_3 = -240\,\hat i + 450\,\hat j$ m/s ($\approx 510$ m/s, batıya ve yukarı)`),
                        quiz("Momentumun SI birimi nedir?", ["kg·m/s", "kg·m/s²", "N/s", "J·s"], 0, R`$p = mv$.`),
                        quiz(R`Bir cismin momentumu 3 s'de 12 kg·m/s'den 30 kg·m/s'ye çıkıyor. Ortalama net kuvvet kaç N'dur?`, ["6", "18", "14", "4"], 0, R`$F = \Delta p/\Delta t = 18/3$.`),
                    ],
                },
            ],
        },

        /* =========================== 9.4 =========================== */
        {
            no: "9.4", title: "Çarpışma ve İtme", page: 213,
            lessons: [
                {
                    id: "itme-impuls", title: "İtme (İmpuls) ve Ortalama Kuvvet",
                    summary: "J = ∫F dt = Δp = F_ort Δt.",
                    blocks: [
                        simple(R`Topa raketle vurduğunda temas sadece birkaç milisaniye sürer, ama bu kısa sürede çok büyük bir kuvvet oluşur. Kuvvetin ne kadar sürede etkidiği önemlidir: aynı momentum değişimini <b>uzun</b> sürede yaparsan kuvvet küçük olur. Hava yastıkları ve yumuşak iniş bu fikre dayanır.`),
                        def("Çarpışma kuvvetleri", R`<ul><li>İki cismin çarpışmasında şiddetleri çok büyük, etkime süreleri çok kısa kuvvetler ortaya çıkar.</li>
                            <li>Bu kuvvetler çarpışan cisimlerin momentumlarındaki değişimin kaynağıdır.</li>
                            <li>Çarpışma $t_i$ anında başlar, $t_s$ anında biter; cisimler bu sürede birbirine değişken bir $\vec F(t)$ uygular: $\;d\vec p = \vec F(t)\,dt$.</li></ul>`),
                        formula("İtme (impuls)", R`$$\vec J = \int_{t_i}^{t_s}\vec F(t)\,dt = \vec p_s - \vec p_i = \Delta\vec p$$
                            <b>İtme, çarpışan cismin çizgisel momentumundaki değişime eşittir.</b> İtmenin büyüklüğü, kuvvet-zaman grafiğinin altında kalan alana eşittir.
                            Aynı alanı verecek ortalama bir kuvvet $F_{ort}$ bulunursa:
                            $$J = F_{ort}\,\Delta t = F_{ort}(t_s - t_i)$$`),
                        widget("impulse", "Kuvvet-zaman grafiği", R`Örnekteki top: 30 m/s ile duvara çarpıp 20 m/s ile geri dönüyor. Temas süresini değiştir: itme aynı kalırken ortalama kuvvet değişiyor.`, { m: 0.4, vi: -30, vs: 20, dt: 10 }),
                        ex(R`Kütlesi 400 g olan bir top 30 m/s hızla bir duvara fırlatılıyor; duvara çarptıktan sonra geliş doğrultusunun tersi yönünde 20 m/s hıza sahip oluyor. (a) Duvarın topa uyguladığı itme nedir? (b) Temas süresi 10 ms ise ortalama kuvvet nedir?`, [
                            R`Duvardan uzaklaşan yön $+\hat i$: $\vec v_i = -30\,\hat i$, $\;\vec v_s = 20\,\hat i$ m/s.`,
                            R`(a) $\vec J = m\vec v_s - m\vec v_i = 0{,}4[20 - (-30)]\,\hat i = 20\,\hat i$ kg·m/s.`,
                            R`(b) $\vec F_{ort} = \dfrac{\vec J}{\Delta t} = \dfrac{20\,\hat i}{0{,}01} = 2000\,\hat i$ N.`,
                        ], R`(a) $20\,\hat i$ kg·m/s, $\;$(b) $2000\,\hat i$ N`),
                        ex(R`400 g'lık bir top 20 m/s hızla yatay doğrultuda sola doğru geliyor. Oyuncu topa geliş yönünün tersine, yatayla $45^\circ$ yukarı açıyla vuruyor ve topa 30 m/s hız kazandırıyor. Temas süresi 10 ms ise (a) itmeyi, (b) ortalama kuvveti bulunuz.`, [
                            R`$\vec v_i = -20\,\hat i$, $\;\vec v_s = 30\cos45^\circ\,\hat i + 30\sin45^\circ\,\hat j = 21{,}2\,\hat i + 21{,}2\,\hat j$ m/s.`,
                            R`(a) $\vec J = 0{,}4[(21{,}2 + 20)\,\hat i + 21{,}2\,\hat j] = 16{,}5\,\hat i + 8{,}5\,\hat j$ kg·m/s.`,
                            R`(b) $\vec F_{ort} = \dfrac{\vec J}{0{,}01} = 1650\,\hat i + 850\,\hat j$ N; $\;F_{ort} = \sqrt{1650^2 + 850^2} \approx 1856$ N.`,
                            R`Yönü: $\theta = \tan^{-1}\dfrac{850}{1650} \approx 27{,}3^\circ$.`,
                        ], R`(a) $16{,}5\,\hat i + 8{,}5\,\hat j$ kg·m/s, $\;$(b) $\approx 1856$ N, $27{,}3^\circ$`),
                        formula("Seri çarpışmalar", R`Kütlesi $m$, hızı $v$ olan özdeş parçacıklar sabit bir hedefe sürekli çarpıyor. $\Delta t$ sürede $n$ parçacık çarpar; her birinin momentum değişimi $\Delta p$ ise hedefe etkiyen ortalama kuvvet:
                            $$F_{ort} = -\frac{n\,\Delta p}{\Delta t} = -\frac{\Delta m}{\Delta t}\,\Delta v$$
                            $\Delta m/\Delta t$: birim zamanda çarpan kütle. Parçacıklar çarpıp duruyorsa $\Delta v = -v$; tam olarak geri yansıyorsa $\Delta v = -2v$.`),
                        quiz(R`0,2 kg'lık top 10 m/s ile duvara dik çarpıp aynı süratle geri dönüyor. İtmenin büyüklüğü kaç kg·m/s'dir?`, ["4", "2", "0", "20"], 0, R`$0{,}2(10 - (-10))$.`),
                        quiz("Hava yastığı çarpışmada sürücüyü nasıl korur?", ["Temas süresini uzatarak kuvveti azaltır", "İtmeyi sıfırlar", "Momentumu artırır", "Hızı artırır"], 0, R`Aynı $\Delta p$, daha büyük $\Delta t$ → daha küçük $F_{ort}$.`),
                    ],
                },
            ],
        },

        /* =========================== 9.5 =========================== */
        {
            no: "9.5", title: "Momentumun Korunumu ve Bir Boyutta Çarpışmalar", page: 218,
            lessons: [
                {
                    id: "momentum-korunumu", title: "Çizgisel Momentumun Korunumu",
                    summary: "F_net,dış = 0 ⇒ P = sabit (iç kuvvetler ne kadar büyük olursa olsun).",
                    blocks: [
                        simple(R`Kaykay üzerinde duran iki arkadaş birbirini iterse ikisi de zıt yönlere kayar. Başta toplam momentum sıfırdı, sonra da sıfırdır: birinin ileri momentumu diğerinin geri momentumuna eşittir. Dışarıdan itme yoksa toplam momentum <b>hiç değişmez</b>.`),
                        formula("Çizgisel momentumun korunumu", R`$$\vec F_{net} = 0 \;\Rightarrow\; \frac{d\vec P}{dt} = 0 \;\Rightarrow\; \vec P = \text{sabit}$$
                            Bir parçacık sistemine dış kuvvet etkimiyorsa toplam çizgisel momentum değişmez:
                            $$\vec P(t_i) = \vec P(t_s)$$
                            <b>Not:</b> Dış kuvvet sıfırsa, iç kuvvetler ne kadar büyük olursa olsun momentum her zaman korunur.`),
                        ex(R`Bir nişancı 3 kg'lık tüfeği geri tepmesine izin verecek şekilde tutuyor ve 5 g'lık mermiyi yatay doğrultuda 300 m/s hızla ateşliyor. (a) Tüfeğin geri tepme hızını, (b) merminin ve tüfeğin momentumunu, (c) kinetik enerjilerini bulunuz.`, [
                            R`(a) Başta her şey durgun: $P = 0 = mv + MV_R \Rightarrow V_R = -\dfrac{mv}{M} = -\dfrac{0{,}005 \times 300}{3} = -0{,}5$ m/s.`,
                            R`(b) $p_m = 0{,}005 \times 300 = 1{,}5$ kg·m/s; $\;P_R = 3 \times (-0{,}5) = -1{,}5$ kg·m/s (toplam sıfır).`,
                            R`(c) $K_m = \tfrac12(0{,}005)(300)^2 = 225$ J; $\;K_R = \tfrac12(3)(0{,}5)^2 = 0{,}375$ J.`,
                        ], R`(a) $V_R = -0{,}5\,\hat i$ m/s, (b) $\pm1{,}5$ kg·m/s, (c) $225$ J ve $0{,}375$ J`),
                        warn(R`Momentumlar eşit ve zıt olsa da kinetik enerjiler <b>çok farklıdır</b>: enerjinin neredeyse tamamı hafif olan mermiye gider ($K = p^2/2m$).`),
                        def("Çarpışmalarda momentum ve kinetik enerji", R`Kütleleri $m_1$, $m_2$, ilk hızları $v_{1i}$, $v_{2i}$, son hızları $v_{1s}$, $v_{2s}$ olan iki cisim:
                            <ul><li>Sistem izole ve $F_{net} = 0$ ise <b>momentum korunur</b>; bu, çarpışmanın türüne bakılmaksızın doğrudur.</li>
                            <li>Kinetik enerjide kayıp yoksa ($K_s = K_i$) çarpışma <b>esnek</b>tir.</li>
                            <li>Kayıp varsa ($K_s < K_i$) çarpışma <b>esnek olmayan</b>dır; kayıp başka bir enerji formuna dönüşmüştür.</li>
                            <li>Cisimler çarpıştıktan sonra yapışıp birlikte hareket ediyorsa <b>tamamen esnek olmayan</b> çarpışmadır; kinetik enerji kaybı en fazla olan türdür.</li></ul>`),
                        quiz(R`60 kg'lık bir kayakçı buz üzerinde 2 kg'lık topu 15 m/s ile fırlatıyor. Kayakçının geri tepme hızı kaç m/s'dir?`, ["0,5", "15", "2", "0,25"], 0, R`$60V = 2 \cdot 15$.`),
                        quiz("Hangi çarpışma türünde momentum korunmaz (izole sistemde)?", ["Hiçbirinde, hepsinde korunur", "Esnek olmayan", "Tamamen esnek olmayan", "Esnek"], 0, "İzole sistemde momentum hep korunur; sadece K değişebilir."),
                    ],
                },
                {
                    id: "esnek-olmayan-carpisma", title: "Esnek Olmayan Çarpışmalar",
                    summary: "Yapışırlarsa: V = (m₁v₁ᵢ + m₂v₂ᵢ) / (m₁ + m₂).",
                    blocks: [
                        simple(R`İki araba çarpışıp birbirine kenetlenirse, kinetik enerjinin bir kısmı ezilme, ısı ve sese gider. Ama momentum yine korunur; bu yüzden çarpışmadan sonraki ortak hızı kolayca buluruz.`),
                        formula("Bir boyutta esnek olmayan çarpışma", R`Çizgisel momentum korunur:
                            $$m_1v_{1i} + m_2v_{2i} = m_1v_{1s} + m_2v_{2s}$$`),
                        formula("Tamamen esnek olmayan çarpışma", R`Cisimler yapışır ve birlikte $V$ hızıyla hareket eder:
                            $$m_1v_{1i} + m_2v_{2i} = (m_1 + m_2)V \;\Rightarrow\; V = \frac{m_1v_{1i} + m_2v_{2i}}{m_1 + m_2}$$
                            $v_{2i} = 0$ özel durumunda: $V = \dfrac{m_1}{m_1 + m_2}v_{1i}$. Bu tür çarpışmada ortak hız, kütle merkezinin hızına eşittir.`),
                        ex(R`Kütleleri 0,5 kg ve 0,3 kg olan iki blok birbirine doğru 2 m/s'lik hızlarla hareket ediyor. Çarpışmadan sonra birleşip birlikte hareket ediyorlar. Ortak hız nedir? Kinetik enerjileri karşılaştırınız.`, [
                            R`$V = \dfrac{(0{,}5)(2) + (0{,}3)(-2)}{0{,}8} = \dfrac{0{,}4}{0{,}8} = 0{,}5$ m/s ($+\hat i$).`,
                            R`$K_i = \tfrac12(0{,}5)(4) + \tfrac12(0{,}3)(4) = 1{,}6$ J; $\;K_s = \tfrac12(0{,}8)(0{,}25) = 0{,}1$ J.`,
                            R`$\Delta K = 0{,}1 - 1{,}6 = -1{,}5$ J.`,
                        ], R`$V = 0{,}5\,\hat i$ m/s; $1{,}5$ J kinetik enerji kaybı`),
                        widget("collision1D", "Çarpışma laboratuvarı", R`Örnekteki bloklar (tamamen esnek olmayan). ▶ “Çarpıştır” ile izle. Diğer sekmelere geçerek aynı başlangıçla esnek ve kısmen esnek çarpışmaları karşılaştır: yeşil çubuklar (momentum) hep eşit kalır.`, { m1: 0.5, m2: 0.3, v1: 2, v2: -2, e: 0 }),
                        ex(R`<b>Balistik sarkaç:</b> Kütlesi $m$ olan bir mermi, kütlesi $M$ olan asılı tahta bloğa ateşleniyor ve içinde kalıyor (tamamen esnek olmayan). Blok + mermi en fazla $y$ yüksekliğine çıkıyor. Merminin geliş hızını bulunuz.`, [
                            R`Çarpışma (momentum): $mv = (m + M)V \Rightarrow V = \dfrac{m}{m + M}v$.`,
                            R`Yükselme (enerji): $\tfrac12(m + M)V^2 = (m + M)gy \Rightarrow V = \sqrt{2gy}$.`,
                        ], R`$v = \dfrac{m + M}{m}\sqrt{2gy}$`),
                        ex(R`Bir tüfekten ateşlenen 8 g'lık mermi, yatay sürtünmesiz yüzeyde bir yaya bağlı 0,992 kg'lık tahta bloğa saplanıyor. Blok + mermi yayı 15,0 cm sıkıştırıyor. Yayı 0,25 cm uzatmak için 0,75 N gerekiyorsa, çarpışmadan hemen sonraki hız ve merminin ilk hızı nedir?`, [
                            R`$k = \dfrac{0{,}75}{0{,}25 \times 10^{-2}} = 300$ N/m.`,
                            R`Sıkışma (enerji): $\tfrac12(m + M)V^2 = \tfrac12kx^2 \Rightarrow V = x\sqrt{\dfrac{k}{m + M}} = 0{,}15\sqrt{300} \approx 2{,}6$ m/s.`,
                            R`Çarpışma (momentum): $v = \dfrac{m + M}{m}V = \dfrac{1}{0{,}008}(2{,}6) = 325$ m/s.`,
                        ], R`$V \approx 2{,}6$ m/s, $\;v \approx 325$ m/s`),
                        warn(R`Balistik problemlerde iki aşama vardır: <b>çarpışma</b> sırasında sadece momentum korunur (enerji kaybı var); çarpışmadan <b>sonra</b> mekanik enerji korunur. İki aşamayı karıştırma!`),
                        quiz(R`2 kg'lık araba 6 m/s ile duran 1 kg'lık arabaya çarpıp yapışıyor. Ortak hız kaç m/s'dir?`, ["4", "6", "3", "2"], 0, R`$12/3$.`),
                        quiz("Tamamen esnek olmayan çarpışmada hangisi doğrudur?", ["Kinetik enerji kaybı en fazladır", "Kinetik enerji korunur", "Momentum korunmaz", "Cisimler zıt yönlerde ayrılır"], 0, "Cisimler yapışır."),
                    ],
                },
                {
                    id: "esnek-carpisma", title: "Bir Boyutta Esnek Çarpışma",
                    summary: "Momentum ve K korunur; eşit kütleler hızlarını değiştirir.",
                    blocks: [
                        simple(R`Bilardo toplarının çarpışması neredeyse esnektir: duran topa tam ortadan vurursan, gelen top durur ve diğeri aynı hızla yoluna devam eder. Hem momentum hem kinetik enerji korunur.`),
                        formula("Esnek çarpışma", R`Momentumun korunumu (Eş-1) ve kinetik enerjinin korunumu (Eş-2):
                            $$m_1v_{1i} + m_2v_{2i} = m_1v_{1s} + m_2v_{2s},\qquad \tfrac12m_1v_{1i}^2 + \tfrac12m_2v_{2i}^2 = \tfrac12m_1v_{1s}^2 + \tfrac12m_2v_{2s}^2$$
                            Bu iki denklem çözülürse:
                            $$v_{1s} = \frac{m_1 - m_2}{m_1 + m_2}v_{1i} + \frac{2m_2}{m_1 + m_2}v_{2i},\qquad v_{2s} = \frac{2m_1}{m_1 + m_2}v_{1i} + \frac{m_2 - m_1}{m_1 + m_2}v_{2i}$$`),
                        table(R`<table class="mtable"><thead><tr><th>Özel durum ($v_{2i} = 0$)</th><th>$v_{1s}$</th><th>$v_{2s}$</th><th>Sonuç</th></tr></thead><tbody>
                            <tr><td>$m_1 = m_2$</td><td>$0$</td><td>$v_{1i}$</td><td>Cisimler hızlarını değiştirir.</td></tr>
                            <tr><td>$m_2 \gg m_1$</td><td>$\approx -v_{1i}$</td><td>$\approx \dfrac{2m_1}{m_2}v_{1i}$</td><td>Küçük cisim aynı süratle geri döner; büyük cisim çok yavaş ilerler.</td></tr>
                            <tr><td>$m_1 \gg m_2$</td><td>$\approx v_{1i}$</td><td>$\approx 2v_{1i}$</td><td>Büyük cisim yoluna devam eder; küçük cisim yaklaşık iki kat hızla fırlar.</td></tr></tbody></table>`),
                        widget("collision1D", "Esnek çarpışma", R`Duran hedef: $v_{2i} = 0$. Kütleleri eşitle (hızlar yer değiştirir), sonra $m_2$'yi çok büyüt (top duvardan sekiyormuş gibi geri döner) ve $m_1$'i çok büyüt (küçük cisim $\approx 2v$ ile fırlar).`, { m1: 1, m2: 1, v1: 3, v2: 0, e: 1 }),
                        ex(R`Kütleleri 0,50 kg ve 0,30 kg olan $A$ ve $B$ blokları birbirine doğru 2,0 m/s hızlarla yaklaşıp çarpışıyor. Çarpışmadan sonra $B$ bloğu aynı süratle ters yönde gidiyor. $A$'nın hızı nedir? Çarpışmanın türü ne olabilir?`, [
                            R`Momentum: $0{,}50(2{,}0) + 0{,}30(-2{,}0) = 0{,}50\,v_{As} + 0{,}30(2{,}0) \Rightarrow v_{As} = \dfrac{0{,}4 - 0{,}6}{0{,}5} = -0{,}40$ m/s.`,
                            R`$K_i = \tfrac12(0{,}5)(4) + \tfrac12(0{,}3)(4) = 1{,}6$ J; $\;K_s = \tfrac12(0{,}5)(0{,}16) + \tfrac12(0{,}3)(4) = 0{,}64$ J.`,
                            R`$K_s < K_i$: kinetik enerji korunmuyor.`,
                        ], R`$v_{As} = -0{,}40\,\hat i$ m/s; esnek olmayan çarpışma`),
                        quiz(R`Esnek çarpışmada 2 kg'lık top 4 m/s ile duran 2 kg'lık topa çarpıyor. Çarpışmadan sonra ilk topun hızı nedir?`, ["0", "4 m/s", "2 m/s", "−4 m/s"], 0, "Eşit kütleler hızlarını değiştirir."),
                        quiz("Ping-pong topu duran bir bovling topuna esnek çarparsa ne olur?", ["Yaklaşık aynı süratle geri döner", "Durur", "Bovling topu hızla fırlar", "İkisi birlikte gider"], 0, R`$m_2 \gg m_1$: $v_{1s} \approx -v_{1i}$.`),
                    ],
                },
            ],
        },

        /* =========================== 9.6 =========================== */
        {
            no: "9.6", title: "İki Boyutta Çarpışma", page: 230,
            lessons: [
                {
                    id: "iki-boyutta-carpisma", title: "İki Boyutta Çarpışma",
                    summary: "Momentum x ve y için ayrı ayrı korunur; esneksek K de korunur.",
                    blocks: [
                        simple(R`Bilardo topları çoğu zaman tam ortadan değil, yandan çarpışır ve farklı açılarla dağılır. Momentum bir vektör olduğundan <b>her eksen için ayrı ayrı</b> korunur: iki (ya da esnekse üç) denklem elde ederiz.`),
                        formula("İki boyutta çarpışma", R`$m_2$ başta durgun; çarpışmadan sonra $m_1$ geliş doğrultusuyla $\theta_1$, $m_2$ ise $\theta_2$ açısı yapsın (zıt taraflarda):
                            $$x:\; m_1v_{1i} = m_1v_{1s}\cos\theta_1 + m_2v_{2s}\cos\theta_2\quad(\text{Eş-1})$$
                            $$y:\; 0 = m_1v_{1s}\sin\theta_1 - m_2v_{2s}\sin\theta_2\quad(\text{Eş-2})$$
                            Çarpışma esnekse: $\;\tfrac12m_1v_{1i}^2 = \tfrac12m_1v_{1s}^2 + \tfrac12m_2v_{2s}^2$ (Eş-3)
                            Yedi bilinmeyen ($m_1, m_2, v_{1i}, v_{1s}, v_{2s}, \theta_1, \theta_2$) ve üç denklem: herhangi dördü verilirse diğer üçü bulunabilir.`),
                        ex(R`Kütlesi 20 kg olan oyuncak robot $A$, $+x$ yönünde 2 m/s ile giderken durgun 12 kg'lık robot $B$'ye çarpıyor. Çarpışmadan sonra $A$, geliş doğrultusuyla $30^\circ$ yukarı açıyla 1 m/s ile gidiyor. $B$'nin hızı nedir?`, [
                            R`$x$: $20(2) = 20(1)\cos30^\circ + 12v_B\cos\beta \Rightarrow v_B\cos\beta = \dfrac{40 - 17{,}3}{12} \approx 1{,}89$.`,
                            R`$y$: $0 = 20(1)\sin30^\circ - 12v_B\sin\beta \Rightarrow v_B\sin\beta = \dfrac{10}{12} \approx 0{,}833$.`,
                            R`$\tan\beta = \dfrac{0{,}833}{1{,}89} \Rightarrow \beta \approx 23{,}8^\circ$ (aşağı); $\;v_B = \dfrac{0{,}833}{\sin23{,}8^\circ} \approx 2{,}06$ m/s.`,
                        ], R`$v_B \approx 2{,}06$ m/s, $x$ ekseninin $23{,}8^\circ$ altında`),
                        ex(R`Kütlesi 0,5 kg olan bilye $A$, $+x$ yönünde 4 m/s ile giderken durgun 0,3 kg'lık bilye $B$'ye <b>esnek</b> olarak çarpıyor. Çarpışmadan sonra $A$, geliş doğrultusuyla bilinmeyen bir $\alpha$ açısıyla 2 m/s ile gidiyor. $B$'nin hızını, $\alpha$ ve $\beta$ açılarını bulunuz.`, [
                            R`Enerji: $\tfrac12(0{,}5)(16) = \tfrac12(0{,}5)(4) + \tfrac12(0{,}3)v_B^2 \Rightarrow v_B = \sqrt{\dfrac{0{,}5}{0{,}3}(16 - 4)} = \sqrt{20} \approx 4{,}47$ m/s.`,
                            R`$x$: $0{,}5(4) = 0{,}5(2)\cos\alpha + 0{,}3(4{,}47)\cos\beta \Rightarrow \cos\alpha + 1{,}341\cos\beta = 2$.`,
                            R`$y$: $0 = 0{,}5(2)\sin\alpha - 0{,}3(4{,}47)\sin\beta \Rightarrow \sin\alpha = 1{,}341\sin\beta$.`,
                            R`İki denklemi birlikte çöz (örneğin $\cos^2\alpha + \sin^2\alpha = 1$ kullanarak): $\alpha \approx 36{,}8^\circ$, $\;\beta \approx 26{,}5^\circ$.`,
                        ], R`$v_B \approx 4{,}47$ m/s, $\;\alpha \approx 36{,}8^\circ$, $\;\beta \approx 26{,}5^\circ$`),
                        tip(R`İki boyutlu çarpışmada önce momentumu <b>bileşenlere</b> ayır: $x$ ve $y$ denklemlerini ayrı yaz. Bilinmeyen hem büyüklük hem açıysa, $v\cos\beta$ ve $v\sin\beta$'yı bulup bölerek açıyı, Pisagor'la büyüklüğü elde et.`),
                        quiz(R`Eşit kütleli iki bilardo topundan biri durgun diğerine esnek ve eğik çarparsa, çarpışmadan sonra toplar arasındaki açı kaç derecedir?`, ["90°", "45°", "180°", "0°"], 0, R`$v_{1i}^2 = v_{1s}^2 + v_{2s}^2$ ve vektör toplamı: Pisagor → dik açı.`),
                        quiz("İki boyutlu çarpışmada momentumun korunumu kaç skaler denklem verir?", ["2 (x ve y)", "1", "3", "4"], 0, "Her eksen için bir denklem."),
                    ],
                },
            ],
        },

        /* =========================== 9.7 =========================== */
        {
            no: "9.7", title: "Değişken Kütleli Sistemler: Roketler", page: 233,
            lessons: [
                {
                    id: "roket", title: "Roket Denklemleri",
                    summary: "Ma = R v_bağıl; v_s − v_i = v_bağıl ln(Mᵢ/Mₛ).",
                    blocks: [
                        simple(R`Roket, arkasından gazı büyük bir hızla dışarı atar; gaz bir yöne giderken roket momentumun korunumu gereği ters yöne itilir. İtecek bir şeye (hava, zemin) ihtiyacı yoktur: bu yüzden uzayda da çalışır.`),
                        def("Roketin kütle kaybı", R`<ul><li>Hızı $v$, kütlesi $M$ olan roket $dM/dt$ hızıyla kütle kaybeder.</li>
                            <li>Atılan kütle rokete göre ters yönde $v_{bağıl}$ hızına sahiptir.</li>
                            <li>Dış kuvvet yoksa momentum korunur: $p(t) = p(t + dt) \Rightarrow Mv = -dM\,U + (M + dM)(v + dv)$ (Eş-1).</li>
                            <li>$dM$ negatiftir; $U$ atılan gazın yere göre hızıdır: $U = v - v_{bağıl}$. Yerine konursa: $\;M\,dv = -dM\,v_{bağıl}$ (Eş-2).</li></ul>`),
                        formula("Birinci roket denklemi", R`Yakıt sabit hızla atılıyorsa $\dfrac{dM}{dt} = -R$ (Eş-3; $R$ sabit). Eş-2'nin her iki tarafını $dt$'ye bölersek:
                            $$M\frac{dv}{dt} = -\frac{dM}{dt}v_{bağıl} \;\Rightarrow\; Ma = Rv_{bağıl}$$
                            $Rv_{bağıl}$ roketin <b>itme kuvveti</b>dir.`),
                        formula("İkinci roket denklemi", R`Eş-2'den hızı zamanın (kütlenin) fonksiyonu olarak buluruz:
                            $$\int_{v_i}^{v_s}dv = -v_{bağıl}\int_{M_i}^{M_s}\frac{dM}{M} \;\Rightarrow\; v_s - v_i = v_{bağıl}\ln\frac{M_i}{M_s}$$`),
                        widget("rocket", "Roket hızı", R`Bağıl gaz hızını ve son kütleyi değiştir. Kütle oranı $M_i/M_s$ büyüdükçe hız logaritmik olarak artar; kütle azaldıkça ivme büyüdüğü için eğri dikleşir.`, { u: 2000, Mi: 1000, Ms: 400, R: 10 }),
                        ex(R`Bir roketin ilk kütlesi 850 kg'dır; yakıtı $R = 2{,}3$ kg/s hızla, rokete göre $v_{bağıl} = 2800$ m/s hızla atılıyor. (a) Roketin itme kuvveti nedir? (b) Başlangıçtaki ivmesi nedir? (c) Kütlesi 180 kg'a düştüğünde (durgun başladıysa, dış kuvvet yok) hızı nedir?`, [
                            R`(a) $Rv_{bağıl} = 2{,}3 \times 2800 = 6440$ N.`,
                            R`(b) $a = \dfrac{Rv_{bağıl}}{M_i} = \dfrac{6440}{850} \approx 7{,}6$ m/s².`,
                            R`(c) $v_s = v_{bağıl}\ln\dfrac{M_i}{M_s} = 2800\ln\dfrac{850}{180} = 2800 \times 1{,}55$.`,
                        ], R`(a) $6440$ N, (b) $\approx 7{,}6$ m/s², (c) $\approx 4{,}3 \times 10^{3}$ m/s`),
                        quiz(R`$v_{bağıl} = 3000$ m/s ve $M_i/M_s = e$ ise roketin hız değişimi kaç m/s'dir?`, ["3000", "8150", "1100", "0"], 0, R`$\ln e = 1$.`),
                        quiz("Roketin ivmesi yakıt yandıkça (R sabit) nasıl değişir?", ["Artar", "Azalır", "Sabit kalır", "Sıfır olur"], 0, R`$a = Rv_{bağıl}/M$ ve $M$ azalır.`),
                    ],
                },
            ],
        },
    ];

    global.CHAPTERS = global.CHAPTERS || {};
    global.CHAPTERS.momentum = {
        no: 9, id: "momentum", title: "Kütle Merkezi ve Çizgisel Momentum",
        intro: "Parçacık sistemlerinin ve katı cisimlerin kütle merkezi, kütle merkezinin hareketi, çizgisel momentum, itme, momentumun korunumu, esnek ve esnek olmayan çarpışmalar, iki boyutta çarpışma, roket denklemleri.",
        sections,
    };
})(window);
