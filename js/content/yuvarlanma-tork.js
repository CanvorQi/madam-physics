/*
 * Bölüm 11 - Yuvarlanma, Tork ve Açısal Momentum (Genel Fizik I Ders Notları, s. 271-300)
 * Kaymadan yuvarlanma, yuvarlanmada kinetik enerji ve sürtünme, τ = r × F, ℓ = r × p, L = Iω, açısal momentumun korunumu.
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
        /* =========================== 11.1 =========================== */
        {
            no: "11.1", title: "Yuvarlanma Hareketi", page: 272,
            lessons: [
                {
                    id: "yuvarlanma", title: "Kaymadan Yuvarlanma",
                    summary: "Ötelenme + dönme = yuvarlanma; v_km = Rω, değme noktası anlık durur.",
                    blocks: [
                        simple(R`Bisiklet tekerleğine bir yandan bakarsan iki hareketi birlikte görürsün: tekerlek ileri gider (ötelenme) ve kendi etrafında döner (dönme). Kaymadan yuvarlanmada bu ikisi birbirine kilitlidir: tekerlek bir tur döndüğünde tam olarak çevresi kadar yol alır.`),
                        formula("Kaymadan yuvarlanma koşulu", R`$t_1$–$t_2$ aralığında kütle merkezi O ve değme noktası P aynı $s$ yolunu alır. $s = R\theta$ olduğundan:
                            $$v_{km} = \frac{ds}{dt} = R\frac{d\theta}{dt} \;\Rightarrow\; v_{km} = R\omega$$`),
                        def("Noktaların hızları", R`Yuvarlanma, $v_{km}$ hızıyla <b>ötelenme</b> ile kütle merkezi etrafında $\omega = v_{km}/R$ açısal hızıyla <b>dönme</b> hareketlerinin toplamıdır. Her noktanın hızı bu iki hızın vektörel toplamıdır:
                            <ul><li>Saf ötelenmede her noktanın hızı aynıdır: $\vec v_{km}$.</li>
                            <li>Saf dönmede hız, merkezden uzaklık $r$ olmak üzere $\omega r$'dir ve çembere teğettir.</li>
                            <li>Yuvarlanmada: değme noktası P'nin hızı <b>her zaman sıfır</b>, merkez O'nun hızı $v_{km}$, en üstteki T noktasının hızı $2v_{km}$'dir.</li></ul>`),
                        def(R`Yuvarlanma = P etrafında “saf dönme”`, R`Yuvarlanma hareketi, tekerlekle yolun temas ettiği P noktasından geçen eksen etrafında $\omega = v_{km}/R$ açısal hızlı <b>saf dönme</b> olarak da düşünülebilir. P'ye uzaklığı $r$ olan her noktanın hızı $v = \omega r$'dir ve P ile o noktayı birleştiren doğruya diktir:
                            <ul><li>T: $r = 2R \Rightarrow v = 2v_{km}$; $\quad$ O: $r = R \Rightarrow v = v_{km}$; $\quad$ P: $r = 0 \Rightarrow v = 0$.</li></ul>`),
                        widget("rolling", "Yuvarlanan tekerlek", R`Sekmeler arasında geçiş yap: önce saf ötelenme, sonra saf dönme, sonra ikisinin toplamı. Yuvarlanmada en alttaki P noktasının oku kaybolur (hız sıfır), en üstteki T noktası iki kat hızlıdır.`, { v: 2 }),
                        quiz(R`Kaymadan yuvarlanan 0,3 m yarıçaplı tekerleğin merkezi 6 m/s ile gidiyor. Açısal hızı kaç rad/s'dir?`, ["20", "1,8", "2", "6"], 0, R`$\omega = v/R$.`),
                        quiz("Aynı tekerleğin en üst noktasının yere göre hızı kaç m/s'dir?", ["12", "6", "0", "18"], 0, R`$v_T = 2v_{km}$.`),
                    ],
                },
                {
                    id: "yuvarlanma-kinetik-enerji", title: "Yuvarlanmada Kinetik Enerji",
                    summary: "K = ½I_km ω² + ½Mv_km² (dönme + ötelenme).",
                    blocks: [
                        simple(R`Yokuştan aşağı yuvarlanan bir top, kayan bir buz küpünden daha yavaş iner. Çünkü topun kazandığı enerjinin bir kısmı <b>dönmeye</b> gider; ötelenmeye daha az kalır.`),
                        formula("Yuvarlanmada kinetik enerji", R`Cisim P etrafında saf dönme yapıyorsa $K = \tfrac12I_P\omega^2$. Paralel eksen teoreminden $I_P = I_{km} + MR^2$:
                            $$K = \tfrac12I_{km}\omega^2 + \tfrac12MR^2\omega^2 = \tfrac12I_{km}\omega^2 + \tfrac12Mv_{km}^2$$
                            İlk terim kütle merkezi etrafındaki <b>dönme</b>, ikinci terim kütle merkezinin <b>ötelenme</b> kinetik enerjisidir.`),
                        tip(R`$I_{km} = cMR^2$ yazarsak $K = \tfrac12(1 + c)Mv_{km}^2$ olur. Halka için $c = 1$ (enerjinin yarısı dönmede), disk için $c = \tfrac12$, dolu küre için $c = \tfrac25$.`),
                        ex(R`Yarıçapı $r$ olan dolu bir küre, $R$ yarıçaplı yarım küre biçimindeki bir kabın içinde, düşeyle $\theta$ açısı yapacak şekilde ilk hızsız bırakılıyor. Küre kaymadan yuvarlandığına göre kabın en alt noktasındaki açısal hızı ne olur?`, [
                            R`Kürenin merkezi $R - r$ yarıçaplı bir yay üzerinde hareket eder; en alt noktaya kadar $(R - r)(1 - \cos\theta)$ kadar alçalır.`,
                            R`$mg(R - r)(1 - \cos\theta) = \tfrac12mv^2 + \tfrac12\left(\tfrac25mr^2\right)\omega^2$, $\;v = r\omega$.`,
                            R`$g(R - r)(1 - \cos\theta) = \tfrac{7}{10}r^2\omega^2$.`,
                        ], R`$\omega = \sqrt{\dfrac{10g(R - r)(1 - \cos\theta)}{7r^2}}$`),
                        ex(R`Kütlesi 2 kg, yarıçapı 0,1 m olan dolu bir silindir 3 m/s ile kaymadan yuvarlanıyor. Ötelenme, dönme ve toplam kinetik enerjisini bulunuz.`, [
                            R`$K_{öt} = \tfrac12Mv^2 = \tfrac12(2)(9) = 9$ J.`,
                            R`$K_{dön} = \tfrac12\left(\tfrac12MR^2\right)\left(\dfrac vR\right)^2 = \tfrac14Mv^2 = 4{,}5$ J.`,
                        ], R`$K_{öt} = 9$ J, $\;K_{dön} = 4{,}5$ J, $\;K = 13{,}5$ J`),
                        quiz("Kaymadan yuvarlanan bir halkanın toplam kinetik enerjisinin ne kadarı dönmeye aittir?", ["Yarısı", "Tamamı", "Üçte biri", "Hiçbiri"], 0, R`$I = MR^2$: iki terim eşit.`),
                        quiz(R`Aynı hızla yuvarlanan eşit kütleli disk ve halkadan hangisinin kinetik enerjisi büyüktür?`, ["Halka", "Disk", "Eşit", "Yarıçapa bağlı"], 0, R`$(1 + c)$: halka $2$, disk $1{,}5$.`),
                    ],
                },
            ],
        },

        /* =========================== 11.2 =========================== */
        {
            no: "11.2", title: "Sürtünme ve Yuvarlanma", page: 278,
            lessons: [
                {
                    id: "egik-duzlem-yuvarlanma", title: "Eğik Düzlemden Yuvarlanma ve Yo-Yo",
                    summary: "a_km = g sinθ / (1 + I_km/MR²); statik sürtünme dönmeyi sağlar.",
                    blocks: [
                        simple(R`Yuvarlanan bir cisim neden kaymaz? Çünkü değme noktasında <b>statik sürtünme</b> vardır. Sabit hızla yuvarlanırken bu sürtünmeye gerek yoktur; ama cisim hızlanıyor ya da yavaşlıyorsa sürtünme devreye girer ve cismi döndüren torku sağlar.`),
                        def("Sürtünme ve yuvarlanma", R`<ul><li>Sabit hızla yuvarlanan bir cisimde değme noktası P'nin kayma eğilimi yoktur; bu noktada <b>sürtünme kuvveti yoktur</b>.</li>
                            <li>$v_{km} = R\omega$'nın türevi: $\;a_{km} = R\alpha$.</li>
                            <li>Cisim sağa doğru ivmeleniyorsa P noktası sola kayma eğilimindedir; bu yüzden statik sürtünme $f_s$ sağa doğrudur. $f_s < f_{s,max}$ olduğu sürece kayma yoktur.</li></ul>`),
                        formula("Eğik düzlemden aşağı yuvarlanma", R`Kütlesi $M$, yarıçapı $R$ olan yuvarlak cisim, eğim açısı $\theta$ olan düzlemden kaymadan yuvarlanıyor ($x$ ekseni eğim boyunca yukarı):
                            <ul><li>Ötelenme: $\;f_s - Mg\sin\theta = -Ma_{km}$ (Eş-1)</li>
                            <li>KM etrafında dönme: $\;Rf_s = I_{km}\alpha = I_{km}\dfrac{a_{km}}{R} \Rightarrow f_s = I_{km}\dfrac{a_{km}}{R^2}$ (Eş-2)</li></ul>
                            $$a_{km} = \frac{g\sin\theta}{1 + I_{km}/(MR^2)}$$`),
                        table(R`<table class="mtable"><thead><tr><th>Cisim</th><th>$I_{km}$</th><th>$a_{km}$</th></tr></thead><tbody>
                            <tr><td>Kayan blok (sürtünmesiz)</td><td>—</td><td>$g\sin\theta$</td></tr>
                            <tr><td>Dolu küre</td><td>$\tfrac25MR^2$</td><td>$\tfrac57g\sin\theta$</td></tr>
                            <tr><td>Silindir (disk)</td><td>$\tfrac12MR^2$</td><td>$\tfrac23g\sin\theta$</td></tr>
                            <tr><td>Çember (halka)</td><td>$MR^2$</td><td>$\tfrac12g\sin\theta$</td></tr></tbody></table>`),
                        widget("rollingRace", "Yuvarlanma yarışı", R`Aynı yükseklikten bırakılan dört cisim. ▶ ile yarışı başlat. Eğimi değiştir: sıralama hiç değişmiyor, çünkü ivme sadece $I_{km}/(MR^2)$ oranına bağlı.`, { th: 30, L: 4 }),
                        formula("Yo-yo", R`Kütlesi $M$, yarıçapı $R$ ve aksının yarıçapı $R_0$ olan yo-yo bir ip boyunca yuvarlanarak iniyor:
                            <ul><li>Ötelenme: $\;Mg - T = Ma_{km}$ (Eş-1)</li>
                            <li>Dönme: $\;R_0T = I_{km}\alpha = I_{km}\dfrac{a_{km}}{R_0} \Rightarrow T = I_{km}\dfrac{a_{km}}{R_0^2}$ (Eş-2)</li></ul>
                            $$a_{km} = \frac{g}{1 + I_{km}/(MR_0^2)}$$
                            Aks ince olduğu için ($R_0$ küçük) yo-yo serbest düşmeden çok daha yavaş iner.`),
                        ex(R`Kütlesi $M$, yarıçapı $R$ olan bir çim biçme silindirine kütle merkezinden yatay $F$ kuvveti uygulanıyor. Silindir yatay düzlemde kaymadan yuvarlanıyor. Kütle merkezinin ivmesinin $\dfrac{2F}{3M}$ ve gereken en küçük statik sürtünme katsayısının $\dfrac{F}{3Mg}$ olduğunu gösteriniz.`, [
                            R`Dönme: $f_sR = I\alpha = \tfrac12MR^2\dfrac aR \Rightarrow f_s = \tfrac12Ma$ (sürtünme geriye doğru).`,
                            R`Ötelenme: $F - f_s = Ma \Rightarrow F = \tfrac32Ma \Rightarrow a = \dfrac{2F}{3M}$.`,
                            R`$f_s = \tfrac12M\dfrac{2F}{3M} = \dfrac F3 \le \mu_sMg \Rightarrow \mu_s \ge \dfrac{F}{3Mg}$.`,
                        ], R`$a = \dfrac{2F}{3M}$, $\;\mu_s \ge \dfrac{F}{3Mg}$`),
                        ex(R`Kütlesi $m$, yarıçapı $r$ olan bir küre, $h$ yüksekliğinden ilk hızsız bırakılıyor ve kaymadan yuvarlanarak $R$ yarıçaplı ($R \gg r$) çembersel bir yola (dikey çember) giriyor. (a) Turu tamamlayabilmesi için minimum $h$ ne olmalıdır? (b) $h = 3R$ durumunda çemberin yatay çap ucundaki P noktasında küreye etki eden merkezcil kuvvet nedir?`, [
                            R`Yuvarlanan küre için $K = \tfrac12mv^2 + \tfrac12\left(\tfrac25mr^2\right)\dfrac{v^2}{r^2} = \tfrac{7}{10}mv^2$.`,
                            R`(a) Tepede: $N + mg = m\dfrac{v^2}{R}$; en küçük hız $N = 0 \Rightarrow v^2 = gR$. Enerji: $mgh = mg(2R) + \tfrac{7}{10}m(gR) \Rightarrow h = 2{,}7R$.`,
                            R`(b) P noktası $R$ yükseklikte: $mg(3R) = mgR + \tfrac{7}{10}mv^2 \Rightarrow v^2 = \dfrac{20}{7}gR$.`,
                            R`$F_{mer} = m\dfrac{v^2}{R} = \dfrac{20}{7}mg$.`,
                        ], R`(a) $h_{min} = 2{,}7R$, (b) $F_{mer} = \dfrac{20}{7}mg$`),
                        warn(R`Kayan (sürtünmesiz) bir blok için aynı problemin cevabı $h = 2{,}5R$'dir. Yuvarlanan küre, enerjisinin bir kısmını dönmeye harcadığı için daha yüksekten bırakılmalıdır.`),
                        quiz(R`$30^\circ$'lik eğik düzlemden yuvarlanan dolu silindirin ivmesi kaç m/s²'dir? ($g = 9{,}8$)`, ["≈ 3,27", "4,9", "≈ 3,5", "2,45"], 0, R`$\tfrac23 \cdot 9{,}8 \cdot 0{,}5$.`),
                        quiz("Aynı yükseklikten bırakılan dolu küre, disk ve halkadan hangisi eğimin dibine ilk ulaşır?", ["Dolu küre", "Disk", "Halka", "Hepsi aynı anda"], 0, "En küçük I/MR² (2/5) → en büyük ivme."),
                    ],
                },
            ],
        },

        /* =========================== 11.3 =========================== */
        {
            no: "11.3", title: "Tork ve Açısal Momentum", page: 282,
            lessons: [
                {
                    id: "tork-acisal-momentum", title: "Tork Vektörü ve Parçacığın Açısal Momentumu",
                    summary: "τ = r × F, ℓ = r × p, τ_net = dℓ/dt.",
                    blocks: [
                        simple(R`Bölüm 10'da torku sabit bir eksen etrafında dönen cisimler için hesapladık. Şimdi her yönde hareket eden bir cisme bakıyoruz ve torku bir <b>noktaya göre</b> tanımlıyoruz. Aynı fikirle momentumun dönmedeki karşılığı olan <b>açısal momentum</b> ortaya çıkar.`),
                        formula("Tork vektörü", R`Kuvvetin uygulama noktasının seçilen noktaya göre konum vektörü $\vec r$ ise:
                            $$\vec\tau = \vec r \times \vec F,\qquad \tau = rF\sin\phi = r_\perp F = rF_\perp$$
                            $\vec r$ ve $\vec F$ $xy$-düzlemindeyse, sağ el kuralından tork $z$-ekseni doğrultusundadır. Bu tanım Bölüm 10'daki tanımla uyumludur.`),
                        formula("Açısal momentum", R`Çizgisel momentumun ($\vec p = m\vec v$) dönme hareketindeki karşılığı açısal momentum vektörüdür:
                            $$\vec\ell = \vec r \times \vec p = m(\vec r \times \vec v),\qquad \ell = rmv\sin\phi = r_\perp mv = rp_\perp$$
                            SI birimi kg·m²/s veya J·s'dir.`),
                        warn(R`Açısal momentum, <b>orijinin nerede seçildiğine</b> bağlıdır. Orijini kaydırırsak açısal momentum için farklı bir değer buluruz. Düz bir çizgide giden bir cismin bile, o çizgi üzerinde olmayan bir noktaya göre açısal momentumu vardır.`),
                        ex(R`$xy$-düzleminde hareket eden 1,5 kg kütleli bir cismin hızı $\vec v = 4{,}2\,\hat i - 3{,}6\,\hat j$ m/s'dir. Cismin konumu $\vec r = 1{,}5\,\hat i + 2{,}2\,\hat j$ m olduğunda açısal momentumu nedir?`, [
                            R`$\vec p = m\vec v = 6{,}3\,\hat i - 5{,}4\,\hat j$ kg·m/s.`,
                            R`$\vec\ell = \vec r \times \vec p = \begin{vmatrix}\hat i & \hat j & \hat k\\ 1{,}5 & 2{,}2 & 0\\ 6{,}3 & -5{,}4 & 0\end{vmatrix} = [1{,}5(-5{,}4) - 2{,}2(6{,}3)]\,\hat k = (-8{,}1 - 13{,}86)\,\hat k$.`,
                        ], R`$\vec\ell \approx -22\,\hat k$ kg·m²/s`),
                        ex(R`$xy$-düzleminde hareket eden 2 kg kütleli bir cismin konumu $\vec r = 6\,\hat i + 5t\,\hat j$ (m) ile veriliyor. Cismin açısal momentumunu bulunuz.`, [
                            R`$\vec v = \dfrac{d\vec r}{dt} = 5\,\hat j$ m/s; $\;\vec p = 10\,\hat j$ kg·m/s.`,
                            R`$\vec\ell = \vec r \times \vec p = (6\,\hat i + 5t\,\hat j) \times 10\,\hat j = 60\,(\hat i \times \hat j) = 60\,\hat k$.`,
                        ], R`$\vec\ell = 60\,\hat k$ kg·m²/s (sabit; cisim düz bir çizgide sabit hızla gidiyor)`),
                        ex(R`Uzunluğu $L$ olan hafif bir ipin ucuna bağlı $m$ kütlesi yatay düzlemde dairesel hareket yapıyor (konik sarkaç); ip düşeyle sabit $\theta$ açısı yapıyor. Asılma noktasına göre cismin açısal momentumunun düşey bileşenini bulunuz.`, [
                            R`$T\cos\theta = mg$, $\;T\sin\theta = m\dfrac{v^2}{R}$ $\Rightarrow v = \sqrt{gR\tan\theta}$, $\;R = L\sin\theta$.`,
                            R`$\vec r$ (ip boyunca, $L$) ile $\vec p$ dik: $\ell = Lmv$. Radyal bileşenler bir tur boyunca birbirini götürür; $z$ bileşeni $\ell_z = \ell\sin\theta$.`,
                            R`$\ell_z = Lm\sqrt{gL\sin\theta\tan\theta}\,\sin\theta$.`,
                        ], R`$\ell_z = m\sqrt{\dfrac{gL^3\sin^4\theta}{\cos\theta}}$`),
                        formula("Newton'un ikinci yasasının açısal formu", R`$$\frac{d\vec\ell}{dt} = m\left(\frac{d\vec r}{dt} \times \vec v + \vec r \times \frac{d\vec v}{dt}\right) = m(\vec v \times \vec v) + \vec r \times m\vec a = \vec r \times \vec F_{net}$$
                            $\vec v \times \vec v = 0$ olduğundan:
                            $$\vec\tau_{net} = \frac{d\vec\ell}{dt}\qquad\left(\vec F_{net} = \frac{d\vec p}{dt}\text{ ile karşılaştırınız}\right)$$`),
                        formula("Parçacık sistemlerinin açısal momentumu", R`$$\vec L = \vec\ell_1 + \vec\ell_2 + \ldots + \vec\ell_n = \sum_{i=1}^n\vec\ell_i,\qquad \frac{d\vec L}{dt} = \sum\vec\tau_i = \vec\tau_{net,dış}$$
                            Newton'un üçüncü yasası gereği parçacıkların birbirlerine uyguladıkları torkların (iç torklar) toplamı sıfırdır; sadece <b>dış tork</b> açısal momentumu değiştirir.`),
                        quiz(R`$\vec r = 2\,\hat i$ m'de bulunan 1 kg'lık cismin hızı $\vec v = 3\,\hat j$ m/s'dir. Orijine göre açısal momentumu nedir?`, [R`$6\,\hat k$ kg·m²/s`, R`$-6\,\hat k$ kg·m²/s`, R`$6\,\hat i$ kg·m²/s`, R`$0$`], 0, R`$2\,\hat i \times 3\,\hat j = 6\,\hat k$.`),
                        quiz("Merkezi kuvvet (her zaman orijine doğru) altında hareket eden bir gezegenin orijine göre açısal momentumu için ne söylenir?", ["Sabittir", "Sürekli artar", "Sürekli azalır", "Sıfırdır"], 0, R`$\vec r \parallel \vec F \Rightarrow \vec\tau = 0$.`),
                    ],
                },
            ],
        },

        /* =========================== 11.4 =========================== */
        {
            no: "11.4", title: "Katı Cismin Açısal Momentumu", page: 288,
            lessons: [
                {
                    id: "kati-cisim-acisal-momentum", title: "Sabit Eksen Etrafında Dönen Katı Cismin Açısal Momentumu",
                    summary: "L = Iω; τ_net = dL/dt = Iα.",
                    blocks: [
                        simple(R`Dönen bir katı cismin her parçasının küçük bir açısal momentumu vardır. Hepsini topladığımızda çok basit bir sonuç çıkar: $L = I\omega$. Bu tıpkı $p = mv$ gibidir: kütle yerine eylemsizlik momenti, hız yerine açısal hız.`),
                        formula("Katı cismin açısal momentumu", R`Dönme ekseni $z$-ekseni olsun. $i.$ elemanın açısal momentumunun $z$-bileşeni: $\ell_{iz} = r_{\perp i}\,\Delta m_i\,v_i = r_{\perp i}\,\Delta m_i\,(r_{\perp i}\omega)$.
                            $$L_z = \sum\ell_{iz} = \left(\sum\Delta m_i\,r_{\perp i}^2\right)\omega = I\omega$$
                            Türevi: $\;\dfrac{dL}{dt} = I\dfrac{d\omega}{dt} = I\alpha = \tau_{net}$.`),
                        ex(R`Kütlesi 6 kg ve yarıçapı 12 cm olan bowling topu kendi ekseni etrafında saniyede 10 defa dönmektedir. Topun açısal momentumu nedir?`, [
                            R`$I = \tfrac25MR^2 = \tfrac25(6)(0{,}12)^2 = 3{,}456\times10^{-2}$ kg·m².`,
                            R`$\omega = 2\pi f = 20\pi$ rad/s; $\;L = I\omega = (3{,}456\times10^{-2})(20\pi)$.`,
                        ], R`$L \approx 2{,}17$ kg·m²/s`),
                        ex(R`Kütlesi $M$ ve uzunluğu $l$ olan çubuk, kütle merkezinden dik geçen yatay $z$-ekseni etrafında rahatça dönebilmektedir. İki ucuna $m_1$ ve $m_2$ ($m_1 > m_2$) kütleli bilyeler monte edilmiş sistem düşey düzlemde $\omega$ hızıyla dönüyor. (a) Sistemin açısal momentumu nedir? (b) Çubuk yatayla $\theta$ açısı yaptığında sistemin açısal ivmesi ne olur?`, [
                            R`(a) $I = \tfrac1{12}Ml^2 + m_1\left(\dfrac l2\right)^2 + m_2\left(\dfrac l2\right)^2 = \dfrac{l^2}{4}\left(\dfrac M3 + m_1 + m_2\right)$; $\;L = I\omega$.`,
                            R`(b) Çubuğun ağırlığı eksenden geçer (tork yok). Bilyelerin torku: $\tau = m_1g\dfrac l2\cos\theta - m_2g\dfrac l2\cos\theta$.`,
                            R`$\alpha = \dfrac{\tau}{I} = \dfrac{(m_1 - m_2)g\,(l/2)\cos\theta}{(l^2/4)(M/3 + m_1 + m_2)}$.`,
                        ], R`(a) $L = \dfrac{l^2}{4}\left(\dfrac M3 + m_1 + m_2\right)\omega$, (b) $\alpha = \dfrac{2(m_1 - m_2)g\cos\theta}{l(M/3 + m_1 + m_2)}$`),
                        ex(R`Bir noktadan sabitlenmiş hafif bir ip, $R$ yarıçaplı ve $M$ kütleli bir diske sarılmıştır. Sistem serbest bırakıldığında (a) ipteki gerilmeyi ve diskin kütle merkezinin ivmesini, (b) disk $h$ kadar alçaldığındaki hızını bulunuz.`, [
                            R`(a) Ötelenme: $Mg - T = Ma$. $\;$ Dönme: $TR = I\alpha = \tfrac12MR^2\dfrac aR \Rightarrow T = \tfrac12Ma$.`,
                            R`$Mg = \tfrac32Ma \Rightarrow a = \tfrac23g$; $\;T = \tfrac13Mg$.`,
                            R`(b) $Mgh = \tfrac12Mv^2 + \tfrac12\left(\tfrac12MR^2\right)\dfrac{v^2}{R^2} = \tfrac34Mv^2$.`,
                        ], R`(a) $a = \tfrac23g$, $\;T = \tfrac13Mg$; (b) $v = \sqrt{\tfrac43gh}$`),
                        quiz(R`$I = 3$ kg·m² olan bir çark 4 rad/s ile dönüyor. Açısal momentumu kaç kg·m²/s'dir?`, ["12", "24", "0,75", "7"], 0, R`$L = I\omega$.`),
                        quiz(R`Bir çarkın açısal momentumu 2 s'de 10 kg·m²/s'den 30 kg·m²/s'ye çıkıyor. Ortalama net tork kaç N·m'dir?`, ["10", "20", "40", "5"], 0, R`$\tau = \Delta L/\Delta t$.`),
                    ],
                },
            ],
        },

        /* =========================== 11.5 =========================== */
        {
            no: "11.5", title: "Açısal Momentumun Korunumu", page: 294,
            lessons: [
                {
                    id: "acisal-momentum-korunumu", title: "Açısal Momentumun Korunumu",
                    summary: "τ_net = 0 ⇒ L = sabit: Iᵢωᵢ = Iₛωₛ.",
                    blocks: [
                        simple(R`Buz patencisi kollarını açık tutarak yavaşça dönmeye başlar, sonra kollarını gövdesine çekince birden hızlanır. Ona kimse dokunmadı; dış tork yok. Açısal momentum korunduğu için eylemsizlik momenti azalınca açısal hız artar.`),
                        formula("Açısal momentumun korunumu", R`Katı cisimler dâhil tüm parçacık sistemleri için $\vec\tau_{net} = \dfrac{d\vec L}{dt}$. Sisteme etkiyen net dış tork sıfırsa:
                            $$\frac{d\vec L}{dt} = 0 \;\Rightarrow\; \vec L = \text{sabit},\qquad \vec L_i = \vec L_s$$
                            Sabit eksen etrafında dönen sistemler için: $\;I_i\omega_i = I_s\omega_s$
                            <b>Not:</b> Dış torkun belli bir eksen yönündeki bileşeni sıfırsa, açısal momentumun o eksen yönündeki bileşeni korunur.`),
                        def("Dönen tabure deneyi", R`<ul><li>Düşey eksen etrafında dönebilen bir taburede oturan öğrencinin ellerinde özdeş ağırlıklar var; kolları açıkken $\omega_i$ ile dönüyor.</li>
                            <li>Öğrenci kollarını topladığında eylemsizlik momenti $I_i$'den daha küçük $I_s$'ye düşer.</li>
                            <li>Dış tork olmadığından açısal momentum korunur: $\;\omega_s = \dfrac{I_i}{I_s}\omega_i$. $\;I_s < I_i \Rightarrow \omega_s > \omega_i$: öğrenci daha hızlı döner.</li></ul>`),
                        widget("skater", "Dönen tabure", R`▶ ile döndür, sonra kolların yarıçapını küçült. Açısal momentum (yeşil) sabit kalırken açısal hız artar. Kinetik enerjinin de arttığına dikkat et!`, { I0: 6, m: 3, ri: 0.9, wi: 2 }),
                        ex(R`Düşey eksen etrafında rahatça dönebilen bir taburedeki öğrencinin elinde, 3,9 dev/s'lik açısal hızla dönen ve eylemsizlik momenti 1,2 kg·m² olan bir bisiklet tekerleği vardır (tekerleğin ekseni düşey). Öğrenci tekerleği ters çevirerek aynı açısal hızla ters yönde dönmesini sağlıyor. Öğrenci + tabure sisteminin eylemsizlik momenti 6,8 kg·m² ise öğrencinin açısal hızı ne olur?`, [
                            R`Başta: $L_i = I_{bt}\omega_{bt}$ (öğrenci durgun).`,
                            R`Sonra: $L_s = -I_{bt}\omega_{bt} + I_{öğ}\omega_{öğ}$.`,
                            R`$L_i = L_s \Rightarrow \omega_{öğ} = \dfrac{2I_{bt}\omega_{bt}}{I_{öğ}} = \dfrac{2(1{,}2)(3{,}9)}{6{,}8} \approx 1{,}4$ dev/s.`,
                        ], R`$\omega_{öğ} \approx 1{,}4$ dev/s (tekerleğin ilk dönme yönünde)`),
                        ex(R`Yarıçapı 2 m, kütlesi 100 kg olan disk şeklindeki bir platform, merkezinden dik geçen eksen etrafında rahatça dönebilmektedir. Kütlesi 60 kg olan bir öğrenci platformun dış kenarındayken platformla birlikte 2 rad/s ile dönmektedir. Öğrenci merkeze doğru yürüyerek $r = 0{,}5$ m noktasına geldiğinde sistem hangi açısal hızla döner?`, [
                            R`$I_i = \tfrac12MR^2 + mR^2 = \tfrac12(100)(4) + 60(4) = 200 + 240 = 440$ kg·m².`,
                            R`$I_s = \tfrac12MR^2 + mr^2 = 200 + 60(0{,}25) = 215$ kg·m².`,
                            R`$\omega_s = \dfrac{I_i}{I_s}\omega_i = \dfrac{440}{215}(2)$.`,
                        ], R`$\omega_s \approx 4{,}1$ rad/s`),
                        quiz(R`Bir patenci $I = 4$ kg·m² ile 3 rad/s dönerken kollarını toplayıp $I = 1{,}5$ kg·m²'ye düşürüyor. Yeni açısal hızı kaç rad/s'dir?`, ["8", "1,125", "4,5", "12"], 0, R`$4 \cdot 3 / 1{,}5$.`),
                        quiz("Patenci kollarını topladığında dönme kinetik enerjisi ne olur?", ["Artar", "Azalır", "Değişmez", "Sıfır olur"], 0, R`$K = L^2/(2I)$; $L$ sabit, $I$ azalır.`),
                    ],
                },
                {
                    id: "acisal-carpisma", title: "Dönen Cisimlerle Çarpışmalar",
                    summary: "Çarpışmada eksene göre açısal momentum korunur: r m v = Iω + ...",
                    blocks: [
                        simple(R`Menteşeli bir kapıya top atarsan, menteşe kapıya bir kuvvet uygular; bu yüzden çizgisel momentum korunmaz. Ama menteşe kuvvetinin menteşeye göre torku sıfırdır: <b>menteşeye göre açısal momentum korunur</b>. Dönebilen cisimlerle çarpışmaların anahtarı budur.`),
                        ex(R`Kütle merkezinden dik geçen eksene göre eylemsizlik momenti 12 kg·m² ve uzunluğu 4 m olan ince bir çubuk, ortasından geçen yatay eksen etrafında dönebilecek şekilde düşey durmaktadır. Kütlesi 2 kg olan bir cisim 15 m/s yatay hızla çubuğun tepe noktasına çarpıyor ve çarpışmadan sonra çubuğun ucuyla aynı hızla hareket ediyor (tamamen esnek olmayan). Çarpışmadan sonra cismin çizgisel hızı ve çubuğun açısal hızı nedir?`, [
                            R`Tepe noktası eksenden $r = 2$ m uzakta. Eksene göre açısal momentum korunur: $rmv_i = rmv_s + I\omega$, $\;v_s = r\omega$.`,
                            R`$rmv_i = (mr^2 + I)\omega \Rightarrow \omega = \dfrac{2(2)(15)}{2(4) + 12} = \dfrac{60}{20} = 3$ rad/s.`,
                            R`$v_s = r\omega = 2 \times 3 = 6$ m/s.`,
                        ], R`$v_s = 6$ m/s, $\;\omega = 3$ rad/s`),
                        ex(R`Kütlesi $M$ olan tahta blok, sürtünmesiz yatay bir masa üzerinde kütlesi ihmal edilebilen $l$ uzunluğundaki ince bir çubuğun ucuna monte edilmiştir. Çubuk diğer ucundan geçen düşey eksen etrafında serbestçe dönebilmektedir. Kütlesi $m$ olan bir mermi çubuğa dik doğrultuda $v$ hızıyla bloğa çarpıp saplanıyor. Mermi + blok sisteminin açısal hızı ne olur? Kinetik enerjinin hangi oranı kaybolur?`, [
                            R`Eksene göre: $L_i = lmv$, $\;L_s = I\omega = (M + m)l^2\omega \Rightarrow \omega = \dfrac{mv}{(M + m)l}$.`,
                            R`$\dfrac{K_s}{K_i} = \dfrac{\tfrac12(M + m)l^2\omega^2}{\tfrac12mv^2} = \dfrac{m}{M + m}$.`,
                            R`$\dfrac{K_i - K_s}{K_i} = 1 - \dfrac{m}{M + m} = \dfrac{M}{M + m}$.`,
                        ], R`$\omega = \dfrac{mv}{(M + m)l}$; kaybolan oran $\dfrac{M}{M + m}$`),
                        table(R`<table class="mtable"><thead><tr><th>Ötelenme</th><th>Dönme</th></tr></thead><tbody>
                            <tr><td>$x$, $v$, $a$, $m$</td><td>$\theta$, $\omega$, $\alpha$, $I$</td></tr>
                            <tr><td>$K = \tfrac12mv^2$</td><td>$K = \tfrac12I\omega^2$</td></tr>
                            <tr><td>$F = ma$</td><td>$\tau = I\alpha$</td></tr>
                            <tr><td>$P = Fv$</td><td>$P = \tau\omega$</td></tr>
                            <tr><td>$\vec p = m\vec v$</td><td>$L = I\omega$, $\;\vec\ell = \vec r \times \vec p$</td></tr>
                            <tr><td>$\vec F_{net} = d\vec p/dt$</td><td>$\vec\tau_{net} = d\vec L/dt$</td></tr>
                            <tr><td>$F_{net} = 0 \Rightarrow \vec p$ sabit</td><td>$\tau_{net} = 0 \Rightarrow \vec L$ sabit</td></tr></tbody></table>`),
                        warn(R`Eksene bağlı cisimlerle çarpışmalarda <b>çizgisel momentum korunmaz</b> (eksen dış kuvvet uygular). Açısal momentumu mutlaka <b>eksene göre</b> yaz.`),
                        quiz(R`10 g'lık mermi 200 m/s ile, ucundan dönebilen 1 m'lik çubuğun ucundaki 0,99 kg'lık bloğa saplanıyor. Açısal hız kaç rad/s'dir?`, ["2", "20", "0,2", "200"], 0, R`$\dfrac{0{,}01 \cdot 200}{1 \cdot 1}$.`),
                        quiz("Menteşeli bir kapıya top çarptığında hangi nicelik (menteşeye göre) korunur?", ["Açısal momentum", "Çizgisel momentum", "Kinetik enerji", "Hiçbiri"], 0, "Menteşe kuvvetinin menteşeye göre torku sıfırdır."),
                    ],
                },
            ],
        },
    ];

    global.CHAPTERS = global.CHAPTERS || {};
    global.CHAPTERS["yuvarlanma-tork"] = {
        no: 11, id: "yuvarlanma-tork", title: "Yuvarlanma, Tork ve Açısal Momentum",
        intro: "Kaymadan yuvarlanma, yuvarlanmada kinetik enerji ve sürtünme, eğik düzlemde yuvarlanma ve yo-yo, tork vektörü, açısal momentum, katı cismin açısal momentumu, açısal momentumun korunumu ve dönen cisimlerle çarpışmalar.",
        sections,
    };
})(window);
