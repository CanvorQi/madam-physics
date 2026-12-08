/*
 * Bölüm 7 - Kinetik Enerji ve İş (Genel Fizik I Ders Notları, s. 142-167)
 * Kinetik enerji, sabit ve değişken kuvvetin işi, iş-kinetik enerji teoremi, yay kuvveti, güç.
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

    const sections = [
        /* =========================== 7.1 =========================== */
        {
            no: "7.1", title: "Kinetik Enerji ve İş", page: 143,
            lessons: [
                {
                    id: "kinetik-enerji-is", title: "Kinetik Enerji ve Sabit Kuvvetin İşi",
                    summary: "K = ½mv², W = Fd cos φ (joule).",
                    blocks: [
                        simple(R`Hız ve ivme gibi vektörlerle uğraşmak bazen zahmetlidir. Enerji ise <b>skaler</b>dir: yönü yoktur, sadece toplarsın. Bir cismi iterek hızlandırdığında ona enerji <b>aktarırsın</b>; bu aktarılan enerjiye <b>iş</b> denir. Frenler ise cisimden enerji <b>alır</b>: negatif iş yapar.`),
                        formula("Kinetik enerji", R`Bir cismin hızından dolayı sahip olduğu enerjidir. Kütlesi $m$, hızı $v$ olan cisim için:
                            $$K = \tfrac12mv^2$$
                            SI birimi kg·m²/s² $=$ <b>joule</b> (J). Örneğin $m = 1$ kg, $v = 1$ m/s ise $K = 0{,}5$ J.`),
                        def("İş", R`Bir cisme $\vec F$ kuvveti uygulandığında cisim ivmelenir ve kinetik enerjisini artırabilir ya da azaltabilir.
                            <ul><li>Cisme enerji aktarılmışsa $W > 0$: kuvvet <b>pozitif iş</b> yapmıştır.</li>
                            <li>Cisimden enerji alınmışsa $W < 0$: kuvvet <b>negatif iş</b> yapmıştır.</li></ul>
                            Kinetik enerjideki değişim, kuvvetin aktardığı veya aldığı enerji ($W$) kadardır.`),
                        formula("Sabit kuvvetin işi", R`Sürtünmesiz yüzeyde $x$ ekseni boyunca hareket eden cisme yatayla $\varphi$ açısı yapan sabit $\vec F$ uygulansın. $F_x = ma_x$ ve $v^2 = v_0^2 + 2a_xd$'den:
                            $$\tfrac12mv^2 - \tfrac12mv_0^2 = ma_xd = F_xd = Fd\cos\varphi$$
                            $$W = Fd\cos\varphi = \vec F\cdot\vec d$$
                            <ul><li>Bu bağıntı $\vec F$ <b>sabitken</b> ve cisim noktasal kabul edilerek türetildi.</li>
                            <li>$0 \le \varphi < 90^\circ \Rightarrow W > 0$; $\;90^\circ < \varphi \le 180^\circ \Rightarrow W < 0$; $\;\varphi = 90^\circ \Rightarrow W = 0$.</li></ul>`),
                        widget("workForce", "Kuvvetin açısı ve iş", R`Açıyı $0^\circ$'den $180^\circ$'ye çevir: iş önce pozitif, $90^\circ$'de sıfır, sonra negatif olur. Kuvvetin sadece yer değiştirme doğrultusundaki bileşeni (turuncu) iş yapar.`, { F: 10, phi: 30, d: 5 }),
                        warn(R`Günlük dildeki “iş” ile fizikteki iş farklıdır. Elinde ağır bir çantayla yatay yolda sabit hızla yürürken çantayı tutan kuvvet (yukarı) hareket yönüne diktir: fizik açısından <b>iş yapmaz</b> ($\cos90^\circ = 0$).`),
                        quiz(R`2 kg'lık bir top 3 m/s hızla gidiyor. Kinetik enerjisi kaç J'dür?`, ["9", "6", "3", "18"], 0, R`$\tfrac12 \cdot 2 \cdot 9$.`),
                        quiz(R`Hızı iki katına çıkan bir cismin kinetik enerjisi kaç katına çıkar?`, ["4", "2", "√2", "8"], 0, R`$K \propto v^2$.`),
                        quiz(R`20 N'luk kuvvet yatayla $60^\circ$ açı yaparak bir kutuyu yatayda 5 m çekiyor. Yapılan iş kaç J'dür?`, ["50", "100", "86,6", "0"], 0, R`$20 \cdot 5 \cdot \cos60^\circ$.`),
                    ],
                },
                {
                    id: "net-is", title: "Net İş ve Skaler Çarpım",
                    summary: "W_net = W_A + W_B + ... = F_net · d.",
                    blocks: [
                        simple(R`Bir cisme birden fazla kuvvet etkiyorsa, her kuvvet kendi işini yapar: biri enerji verir, öteki alır. Toplam (net) iş, bu katkıların cebirsel toplamıdır. İstersen önce kuvvetleri toplayıp net kuvvetin işini de hesaplayabilirsin; sonuç aynıdır.`),
                        formula("Net iş", R`Cisme $\vec F_A$, $\vec F_B$, $\vec F_C$ etkiyorsa:
                            <b>Yol 1:</b> Her kuvvetin işi ayrı hesaplanır ve toplanır: $\;W_{net} = W_A + W_B + W_C$
                            <b>Yol 2:</b> Önce net kuvvet bulunur, sonra işi hesaplanır: $\;\vec F_{net} = \vec F_A + \vec F_B + \vec F_C$, $\;W_{net} = \vec F_{net}\cdot\vec d$`),
                        ex(R`$xy$-düzlemindeki bir cisim $\vec F = 5{,}0\,\hat i + 2{,}0\,\hat j$ (N) kuvvetinin etkisiyle $\vec d = 2{,}0\,\hat i + 3{,}0\,\hat j$ (m) yer değiştirme yapıyor. (a) Kuvvetin yaptığı işi, (b) kuvvet ile yer değiştirme arasındaki açıyı bulunuz.`, [
                            R`(a) $W = \vec F\cdot\vec d = (5{,}0)(2{,}0) + (2{,}0)(3{,}0) = 16$ J.`,
                            R`(b) $|\vec F| = \sqrt{29}$ N, $\;|\vec d| = \sqrt{13}$ m; $\;\vec F\cdot\vec d = Fd\cos\theta \Rightarrow \cos\theta = \dfrac{16}{\sqrt{29}\sqrt{13}} = \dfrac{16}{\sqrt{377}}$.`,
                            R`$\theta = \cos^{-1}(0{,}824) \approx 35^\circ$.`,
                        ], R`(a) $W = 16$ J, $\;$(b) $\theta \approx 35^\circ$`),
                        ex(R`İki blok hafif bir iple, sürtünmesiz ve ağırlıksız bir makara üzerinden bağlanmıştır. Masadaki $A$ bloğuna $f_k$ sürtünmesi etkiyor; asılı $B$ bloğunun ağırlığı 12 N'dur. Sistem bırakıldığında bloklar <b>sabit hızla</b> hareket ediyor. $A$ sağa, $B$ aşağı 75 cm hareket ettiğinde bloklara etkiyen kuvvetlerin işlerini bulunuz. ($A$'nın ağırlığı 20 N)`, [
                            R`Hız sabit → ivme sıfır. Blok $B$: $T - 12 = 0 \Rightarrow T = 12$ N. Blok $A$: $T - f_k = 0 \Rightarrow f_k = 12$ N.`,
                            R`Blok $A$: $W_T = 12(0{,}75)\cos0 = 9$ J; $\;W_{f_k} = 12(0{,}75)\cos\pi = -9$ J; $\;W_{mg} = W_N = 20(0{,}75)\cos(\pi/2) = 0$.`,
                            R`Blok $B$: $W_T = 12(0{,}75)\cos\pi = -9$ J; $\;W_{mg} = 12(0{,}75)\cos0 = 9$ J.`,
                        ], R`Her iki blokta net iş $= 0$ (hız sabit).`),
                        quiz(R`$\vec F = 3\,\hat i - 4\,\hat j$ N, $\;\vec d = 2\,\hat i + \hat j$ m ise iş kaç J'dür?`, ["2", "10", "−4", "6"], 0, R`$3\cdot2 + (-4)\cdot1$.`),
                        quiz("Sabit hızla hareket eden bir cisim üzerine yapılan net iş nedir?", ["Sıfır", "Pozitif", "Negatif", "Hızla orantılı"], 0, "Net kuvvet sıfırdır."),
                    ],
                },
            ],
        },

        /* =========================== 7.2 =========================== */
        {
            no: "7.2", title: "İş-Kinetik Enerji Teoremi", page: 148,
            lessons: [
                {
                    id: "is-kinetik-enerji-teoremi", title: "İş-Kinetik Enerji Teoremi",
                    summary: "W_net = ΔK = Kₛ − Kᵢ.",
                    blocks: [
                        simple(R`Bir cismin üzerine yapılan toplam iş, kinetik enerjisindeki değişime eşittir. Bu kadar basit bir cümle, birçok problemi ivme hesaplamadan, tek satırda çözmeni sağlar.`),
                        formula("İş-kinetik enerji teoremi", R`$$\Delta K = K_s - K_i = W_{net}$$
                            <b>Bir cismin kinetik enerjisindeki değişim = cisim üzerinde yapılan net iş.</b>
                            <ul><li>$W_{net} > 0 \Rightarrow K_s > K_i$ (cisim hızlanır)</li>
                            <li>$W_{net} < 0 \Rightarrow K_s < K_i$ (cisim yavaşlar)</li></ul>`),
                        ex(R`Kütlesi 6 kg olan bir blok sürtünmesiz bir düzlemde duruyorken, 12 N'luk sabit yatay bir kuvvetin etkisiyle harekete başlıyor. Blok yatayda 3 m yol aldıktan sonra hızı ne olur?`, [
                            R`$W = Fd = 12 \times 3 \times \cos0 = 36$ J.`,
                            R`$W = K_s - K_i = \tfrac12mv_s^2 - 0 \Rightarrow 36 = 3v_s^2 \Rightarrow v_s = \sqrt{12}$.`,
                            R`Kinematikle kontrol: $a = 12/6 = 2$ m/s², $\;v_s^2 = 0 + 2(2)(3) = 12$ ✓.`,
                        ], R`$v_s \approx 3{,}5$ m/s`),
                        ex(R`Aynı blok bu kez kinetik sürtünme katsayısı $\mu_k = 0{,}15$ olan bir düzlemde duruyorken 12 N'luk sabit yatay kuvvetle harekete başlıyor. 3 m sonra hızı ne olur? ($g = 9{,}8$ m/s²)`, [
                            R`$W_F = 12 \times 3 = 36$ J.`,
                            R`$f_k = \mu_kmg = 0{,}15 \times 6 \times 9{,}8 = 8{,}82$ N; $\;W_f = f_kd\cos\pi = -8{,}82 \times 3 = -26{,}5$ J.`,
                            R`$W_{net} = 36 - 26{,}5 = 9{,}5$ J $= \tfrac12(6)v_s^2 \Rightarrow v_s = \sqrt{19/6}$.`,
                        ], R`$v_s \approx 1{,}8$ m/s`),
                        widget("workEnergy", "İş ve enerji çubukları", R`Örnekteki değerlerle başla, sonra $\mu_k$'yı $0{,}15$ yap. Yeşil (kuvvetin işi) ile kırmızının (sürtünmenin işi) toplamı mor çubuk (net iş) kadar kinetik enerji kazandırır.`, { m: 6, F: 12, muk: 0, d: 3, v0: 0 }),
                        quiz(R`5 kg'lık bir cisim 4 m/s'den 6 m/s'ye hızlanıyor. Üzerine yapılan net iş kaç J'dür?`, ["50", "40", "90", "10"], 0, R`$\tfrac12\cdot5(36 - 16)$.`),
                        quiz(R`1000 kg'lık araba 20 m/s'den frenle duruyor. Frenlerin yaptığı iş kaç J'dür?`, [R`$-2 \times 10^{5}$`, R`$2 \times 10^{5}$`, R`$-10^{4}$`, R`$4 \times 10^{5}$`], 0, R`$0 - \tfrac12\cdot1000\cdot400$.`),
                    ],
                },
                {
                    id: "yercekimi-isi", title: "Yerçekiminin İşi, Kaldırma ve İndirme",
                    summary: "Yükselirken W_g = −mgd; durgun-durgun kaldırmada W_dış = mgd.",
                    blocks: [
                        simple(R`Bir topu yukarı attığında yerçekimi onu yavaşlatır: harekete ters olduğu için <b>negatif iş</b> yapar. Top geri düşerken yerçekimi aynı yönde olduğu için <b>pozitif iş</b> yapar ve top hızlanır.`),
                        formula("Yerçekimi kuvvetinin işi", R`$m$ kütleli cisim $A$'dan $v_0$ ile yukarı atılıp $d$ kadar yükselerek $B$'ye varsın:
                            $$W_g(A \to B) = mgd\cos180^\circ = -mgd,\qquad W_g(B \to A) = mgd\cos0^\circ = +mgd$$`),
                        formula("Kaldırma ve indirme kuvvetinin işi", R`Cisim $F$ dış kuvvetiyle $A$'dan $B$'ye taşınsın ve <b>başta ve sonda durgun</b> olsun ($F$ sabit olmak zorunda değil). $\Delta K = 0$ olduğundan:
                            $$W_{net} = W_{dış} + W_g = 0 \;\Rightarrow\; W_{dış} = -W_g$$
                            Kaldırma: $W_g = -mgd \Rightarrow W_{dış} = mgd$. $\quad$İndirme: $W_g = +mgd \Rightarrow W_{dış} = -mgd$.`),
                        ex(R`15 kg'lık bir kutu yerden 2 m yükseklikteki bir rafa (başta ve sonda durgun) kaldırılıyor. Yerçekiminin ve kaldıran kişinin yaptığı işi bulunuz. ($g = 9{,}8$ m/s²)`, [
                            R`$W_g = -mgd = -15 \times 9{,}8 \times 2 = -294$ J.`,
                            R`$\Delta K = 0 \Rightarrow W_{dış} = -W_g = +294$ J.`,
                        ], R`$W_g = -294$ J, $\;W_{dış} = 294$ J`),
                        quiz("Bir cisim yukarı doğru çıkarken yerçekiminin yaptığı iş için hangisi doğrudur?", ["Negatiftir", "Pozitiftir", "Sıfırdır", "Yola bağlı değildir ama pozitiftir"], 0, R`Kuvvet aşağı, yer değiştirme yukarı: $\cos180^\circ = -1$.`),
                        quiz(R`10 kg'lık bir yükü 3 m indiren kişinin yaptığı iş kaç J'dür (başta ve sonda durgun, $g = 10$)?`, ["−300", "300", "0", "−30"], 0, R`$W_{dış} = -mgd$.`),
                    ],
                },
            ],
        },

        /* =========================== 7.3 =========================== */
        {
            no: "7.3", title: "Değişken Kuvvetin İşi ve Yay Kuvveti", page: 153,
            lessons: [
                {
                    id: "degisken-kuvvet-isi", title: "Değişken Kuvvetin İşi",
                    summary: "W = ∫F(x)dx: F-x grafiğinin altındaki alan.",
                    blocks: [
                        simple(R`Kuvvet konumla değişiyorsa $W = Fd$ kullanamayız. Ama yolu çok ince şeritlere bölersek, her şeritte kuvvet neredeyse sabittir. Bütün şeritlerin işlerini toplamak, kuvvet-konum grafiğinin altındaki <b>alanı</b> bulmak demektir.`),
                        formula("Değişken kuvvetin işi", R`$(x_i, x_s)$ aralığı genişliği $\Delta x$ olan $N$ ince şeride bölünür. $j$. şeritteki iş $\Delta W_j = F_{j,ort}\Delta x$; toplam iş $W = \sum F_{j,ort}\Delta x$. $\Delta x \to 0$ ($N \to \infty$) limitinde:
                            $$W = \lim_{\Delta x\to0}\sum_j F_{j,ort}\Delta x = \int_{x_i}^{x_s} F(x)\,dx = F(x)\text{-}x \text{ grafiğinin altında kalan alan}$$`),
                        widget("workArea", "Eğri altındaki alan = iş", R`Önce ders notundaki üçgen grafiği incele: $0$–$8$ m'de iş $+24$ J, $8$–$12$ m'de $-6$ J. Sonra “$F = 8x - 16$” sekmesine geç ve $0$–$3$ m aralığında işin $-12$ J olduğunu gör.`, { presets: ["ucgen", "dogru"] }),
                        ex(R`Bir cisme etkiyen kuvvetin konuma bağlılığı yukarıdaki üçgen grafikteki gibidir: $0$–$8$ m'de yüksekliği 6 N olan bir üçgen, $8$–$12$ m'de derinliği 3 N olan ters bir üçgen. (a) $0$–$8$ m, (b) $8$–$12$ m, (c) $0$–$12$ m aralıklarında kuvvetin işini bulunuz.`, [
                            R`(a) $W_{0\text{-}8} = \displaystyle\int_0^8F\,dx = \dfrac{8 \times 6}{2} = 24$ J (üçgenin alanı).`,
                            R`(b) $W_{8\text{-}12} = \dfrac{4 \times (-3)}{2} = -6$ J (eksenin altında).`,
                            R`(c) $W_{0\text{-}12} = 24 - 6 = 18$ J.`,
                        ], R`(a) $24$ J, (b) $-6$ J, (c) $18$ J`),
                        ex(R`Bir cisme etkiyen kuvvet $F = (8x - 16)$ N ifadesine göre değişmektedir ($x$ metre). (a) $0$–$3$ m aralığında kuvvetin işini bulunuz. (b) Aynı işi grafikten bulunuz.`, [
                            R`(a) $W = \displaystyle\int_0^3(8x - 16)\,dx = \left[4x^2 - 16x\right]_0^3 = 36 - 48 = -12$ J.`,
                            R`(b) $0$–$2$ m: alt üçgen $\dfrac{2 \times (-16)}{2} = -16$ J; $\;2$–$3$ m: üst üçgen $\dfrac{1 \times 8}{2} = 4$ J.`,
                            R`Toplam: $-16 + 4 = -12$ J ✓.`,
                        ], R`$W = -12$ J`),
                        formula("İki ve üç boyutta iş", R`$\vec F = F_x\,\hat i + F_y\,\hat j + F_z\,\hat k$ ve $d\vec r = dx\,\hat i + dy\,\hat j + dz\,\hat k$ ise:
                            $$dW = \vec F\cdot d\vec r = F_x\,dx + F_y\,dy + F_z\,dz,\qquad W = \int_{x_i}^{x_s}F_x\,dx + \int_{y_i}^{y_s}F_y\,dy + \int_{z_i}^{z_s}F_z\,dz$$`),
                        ex(R`$\vec F = (4x\,\hat i + 3y\,\hat j)$ N'luk kuvvetin etkisindeki bir cisim orijinden $x = 5$ m noktasına hareket ediyor. Kuvvetin yaptığı işi bulunuz.`, [
                            R`$W = \displaystyle\int\vec F\cdot d\vec r = \int_0^5 4x\,dx + \int_0^0 3y\,dy$.`,
                            R`$= \left[2x^2\right]_0^5 + 0 = 50$ J.`,
                        ], R`$W = 50$ J`),
                        quiz(R`$F(x) = 3x^2$ (N) kuvvetinin $x = 0$'dan $x = 2$ m'ye yaptığı iş kaç J'dür?`, ["8", "12", "6", "24"], 0, R`$\int_0^2 3x^2\,dx = x^3\big|_0^2$.`),
                        quiz("F-x grafiğinde eğrinin x ekseninin altında kaldığı bölgede kuvvetin işi nasıldır?", ["Negatif", "Pozitif", "Sıfır", "Tanımsız"], 0, "Alan negatif sayılır."),
                    ],
                },
                {
                    id: "yay-kuvveti", title: "Yay Kuvveti ve Hooke Yasası",
                    summary: "F = −kx, W_yay = ½kxᵢ² − ½kxₛ².",
                    blocks: [
                        simple(R`Bir yayı çektiğinde ya da sıkıştırdığında yay hep seni geri “ittirir”: doğal uzunluğuna dönmek ister. Ne kadar çok uzatırsan o kadar güçlü direnir. Bu doğrusal ilişki, değişken kuvvetin en temel örneğidir.`),
                        formula("Hooke yasası", R`Yay tarafından uygulanan kuvvet, yayı doğal uzunluğuna getirecek yöndedir ve büyüklüğü uzama veya sıkışma miktarıyla ($x$) orantılıdır:
                            $$F = -kx$$
                            $k$: <b>yay sabiti</b> (N/m). Eksi işareti, kuvvetin yer değiştirmeye zıt yönde olduğunu gösterir. (Yayın kütlesiz olduğu ve Hooke yasasına uyduğu varsayılır.)`),
                        formula("Yay kuvvetinin işi", R`Yayın boyu $x_i$'den $x_s$'ye getirilirse:
                            $$W_{yay} = \int_{x_i}^{x_s}(-kx)\,dx = \tfrac12kx_i^2 - \tfrac12kx_s^2$$
                            Yay başlangıçta uzamamışsa ($x_i = 0$) ve $x$ kadar gerilir ya da sıkıştırılırsa ($x_s = \pm x$):
                            $$W_{yay} = -\tfrac12kx^2$$`),
                        widget("workArea", "Yay kuvvetinin işi", R`$x_i$ ve $x_s$'yi değiştir. Yay denge konumundan uzaklaşırken (alan kırmızı) negatif, dengeye dönerken pozitif iş yapar.`, { presets: ["yay"], k: 100 }),
                        ex(R`Kütlesi 1,6 kg olan bir blok, yay sabiti $1 \times 10^{3}$ N/m olan yatay bir yaya bağlıdır. Yay 2 cm sıkıştırılıp durgun hâlden bırakılıyor (yüzey sürtünmesiz). (a) Blok denge noktasından ($x = 0$) geçerken hızı ne olur? (b) Sabit 4 N'luk bir sürtünme kuvveti varsa?`, [
                            R`(a) $W_{yay} = \tfrac12kx_i^2 - 0 = \tfrac12(1000)(0{,}02)^2 = 0{,}2$ J.`,
                            R`$W_{yay} = \tfrac12mv_s^2 \Rightarrow v_s = \sqrt{\dfrac{2(0{,}2)}{1{,}6}} = 0{,}5$ m/s.`,
                            R`(b) $W_f = -fx = -4(0{,}02) = -0{,}08$ J; $\;\Delta K = 0{,}2 - 0{,}08 = 0{,}12$ J.`,
                            R`$v_s = \sqrt{\dfrac{2(0{,}12)}{1{,}6}} \approx 0{,}39$ m/s.`,
                        ], R`(a) $0{,}5$ m/s, $\;$(b) $\approx 0{,}39$ m/s`),
                        ex(R`Kütlesi 5 kg olan bir blok sürtünmesiz yüzeyde, yay sabiti 500 N/m olan yatay bir yaya 6 m/s hızla çarpıp yayı sıkıştırıyor. (a) Yaydaki maksimum sıkışma ne kadardır? (b) Yay en fazla 15 cm sıkışabiliyorsa $v_0$ en fazla ne olabilir?`, [
                            R`(a) Blok durana kadar: $W_{yay} = 0 - \tfrac12kx_m^2 = 0 - \tfrac12mv_i^2 \Rightarrow x_m = v_i\sqrt{\dfrac{m}{k}} = 6\sqrt{\dfrac{5}{500}} = 0{,}6$ m.`,
                            R`(b) $v_i = x_m\sqrt{\dfrac{k}{m}} = 0{,}15\sqrt{100} = 1{,}5$ m/s.`,
                        ], R`(a) $0{,}6$ m, $\;$(b) $1{,}5$ m/s`),
                        quiz(R`$k = 200$ N/m olan yay 5 cm uzatılıyor. Yayın uyguladığı kuvvetin büyüklüğü kaç N'dur?`, ["10", "1000", "0,25", "40"], 0, R`$F = kx = 200 \cdot 0{,}05$.`),
                        quiz(R`Aynı yay 0'dan 5 cm'ye uzatılırken yay kuvvetinin yaptığı iş kaç J'dür?`, ["−0,25", "0,25", "−10", "−0,5"], 0, R`$-\tfrac12\cdot200\cdot0{,}0025$.`),
                    ],
                },
                {
                    id: "yay-uygulamalari", title: "Değişken Kuvvetle İş-Enerji Uygulamaları",
                    summary: "Teorem değişken kuvvette de geçerlidir: W_yay + W_f = ΔK.",
                    blocks: [
                        simple(R`İş-kinetik enerji teoremini sabit kuvvet için türetmiştik. İyi haber: kuvvet değişken olsa da teorem <b>aynen</b> geçerlidir. Bu yüzden yaylı, sürtünmeli, eğri yollu problemleri ivmeyle uğraşmadan çözebiliriz.`),
                        def("Değişken kuvvet için iş-kinetik enerji teoremi", R`$F(x) = ma$ ve $a = \dfrac{dv}{dt} = \dfrac{dv}{dx}\dfrac{dx}{dt} = v\dfrac{dv}{dx}$ olduğundan:
                            $$W = \int_{x_i}^{x_s}F\,dx = \int_{v_i}^{v_s}mv\,dv = \tfrac12mv_s^2 - \tfrac12mv_i^2 = \Delta K$$
                            Görüldüğü gibi teorem, kuvvetin sabit olduğu durumla aynıdır.`),
                        ex(R`Kütlesi 0,1 kg olan bir blok hava rayı üzerinde yay sabiti 20 N/m olan yatay bir yaya bağlıdır. Blok denge noktasından sağa doğru 1,5 m/s hızla geçiyor. (a) Hava rayı sürtünmesizse blok ne kadar sağa gidebilir? (b) Sürtünmeliyse ($\mu_k = 0{,}47$)? ($g = 9{,}8$ m/s²)`, [
                            R`(a) $-\tfrac12kx_m^2 = 0 - \tfrac12mv_i^2 \Rightarrow x_m = v_i\sqrt{\dfrac{m}{k}} = 1{,}5\sqrt{\dfrac{0{,}1}{20}} \approx 0{,}106$ m.`,
                            R`(b) $W_f = -\mu_kmgx_m$. Teorem: $-\tfrac12mv_i^2 = -\tfrac12kx_m^2 - \mu_kmgx_m$.`,
                            R`$0{,}1125 = 10x_m^2 + 0{,}461x_m \Rightarrow 10x_m^2 + 0{,}461x_m - 0{,}1125 = 0$.`,
                            R`Pozitif kök: $x_m = \dfrac{-0{,}461 + \sqrt{0{,}461^2 + 4(10)(0{,}1125)}}{20} \approx 0{,}086$ m.`,
                        ], R`(a) $\approx 10{,}6$ cm, $\;$(b) $\approx 8{,}6$ cm`),
                        ex(R`Salıncağa binmiş $w$ ağırlığındaki bir çocuğu, ipler (uzunluk $R$) düşeyle $\theta_0$ açısı yapana kadar yatay bir $F$ kuvvetiyle çok yavaş itiyorsunuz (çocuk her an dengede). $F$'nin yaptığı işi bulunuz.`, [
                            R`Denge: $\sum F_x = F - T\sin\theta = 0$, $\;\sum F_y = T\cos\theta - w = 0 \Rightarrow F = w\tan\theta$.`,
                            R`Yay boyunca $dl = R\,d\theta$; $F$ yatay olduğundan $\vec F\cdot d\vec l = F\cos\theta\,R\,d\theta$.`,
                            R`$W = \displaystyle\int_0^{\theta_0}w\tan\theta\cos\theta\,R\,d\theta = wR\int_0^{\theta_0}\sin\theta\,d\theta = wR(1 - \cos\theta_0)$.`,
                        ], R`$W = wR(1 - \cos\theta_0)$: çocuğun kazandığı yükseklik $\times$ ağırlığı!`),
                        quiz(R`Sürtünmesiz yüzeyde $k = 400$ N/m'lik yayı 10 cm sıkıştıran 1 kg'lık blok serbest bırakılıyor. Yay doğal boyuna gelince bloğun hızı kaç m/s'dir?`, ["2", "4", "1", "20"], 0, R`$\tfrac12\cdot400\cdot0{,}01 = 2$ J $= \tfrac12\cdot1\cdot v^2$.`),
                        quiz("İş-kinetik enerji teoremi değişken kuvvetler için geçerli midir?", ["Evet, aynen geçerlidir", "Hayır, sadece sabit kuvvette", "Sadece yay kuvvetinde", "Sadece sürtünmesiz yüzeyde"], 0, R`$\int F\,dx = \Delta K$.`),
                    ],
                },
            ],
        },

        /* =========================== 7.4 =========================== */
        {
            no: "7.4", title: "Güç", page: 165,
            lessons: [
                {
                    id: "guc", title: "Güç",
                    summary: "P = W/Δt = dW/dt = F · v (watt).",
                    blocks: [
                        simple(R`Bir yükü merdivenden yavaşça da çıkarsan koşarak da çıkarsan yaptığın iş aynıdır. Fark, işi <b>ne kadar hızlı</b> yaptığındadır. Birim zamanda yapılan işe <b>güç</b> denir. Güçlü bir motor aynı işi daha kısa sürede yapar.`),
                        formula("Ortalama ve anlık güç", R`Güç, bir kuvvetin <b>iş yapma hızı</b>dır. $\Delta t$ sürede $W$ kadar iş yapılmışsa:
                            $$P_{ort} = \frac{W}{\Delta t},\qquad P = \frac{dW}{dt}$$
                            SI birimi J/s $=$ <b>watt</b> (W). <b>Kilowatt-saat</b> (kW·sa) bir <b>iş/enerji</b> birimidir: 1000 W'lık motor 1 saat çalışırsa $W = Pt = 1000 \times 3600 = 3600$ kJ.`),
                        formula("Hıza bağlı güç", R`Hareket eden cisme, hareket doğrultusuyla $\varphi$ açısı yapan $\vec F$ kuvveti uygulanırsa:
                            $$P = \frac{dW}{dt} = \frac{F\cos\varphi\,dx}{dt} = Fv\cos\varphi = \vec F\cdot\vec v$$`),
                        ex(R`Bir asansörün kütlesi 1000 kg'dır ve toplam 800 kg yük taşıyabilmektedir. Asansör yukarı çıkarken 4000 N'luk sabit bir sürtünme kuvveti etkiyor. Asansör (a) 3 m/s'lik sabit hızla, (b) 1 m/s²'lik ivmeyle yukarı çıkıyorsa motorun sağladığı güç ne olur? ($g = 9{,}8$ m/s²)`, [
                            R`(a) $v$ sabit, $a = 0$: $\sum F_y = T - f - Mg = 0 \Rightarrow T = 4000 + 1800(9{,}8) = 2{,}16 \times 10^{4}$ N.`,
                            R`$P = Tv\cos0 = 2{,}16 \times 10^{4} \times 3 = 6{,}48 \times 10^{4}$ W.`,
                            R`(b) $T - f - Mg = Ma \Rightarrow T = 4000 + 1800(9{,}8 + 1) = 2{,}34 \times 10^{4}$ N.`,
                            R`$P = Tv = 2{,}34 \times 10^{4}\,v$ W ($v$: anlık hız, güç zamanla artar).`,
                        ], R`(a) $6{,}48 \times 10^{4}$ W, $\;$(b) $P = 2{,}34 \times 10^{4}\,v$ W`),
                        quiz(R`60 kg'lık bir öğrenci 10 m yüksekliğe 20 s'de çıkıyor. Ortalama gücü kaç W'tır? ($g = 10$ m/s²)`, ["300", "6000", "30", "120"], 0, R`$P = mgh/t = 6000/20$.`),
                        quiz(R`2 kW'lık bir ısıtıcı 3 saat çalışırsa kaç kW·sa enerji harcar?`, ["6", "1,5", "0,67", "6000"], 0, R`$2 \times 3$.`),
                        quiz(R`Bir araç 500 N'luk sürükleme kuvvetine karşı 20 m/s sabit hızla gidiyor. Motorun gücü kaç kW'tır?`, ["10", "25", "1", "100"], 0, R`$P = Fv = 10\,000$ W.`),
                    ],
                },
            ],
        },
    ];

    global.CHAPTERS = global.CHAPTERS || {};
    global.CHAPTERS["is-kinetik-enerji"] = {
        no: 7, id: "is-kinetik-enerji", title: "Kinetik Enerji ve İş",
        intro: "Kinetik enerji, sabit kuvvetin işi, net iş, iş-kinetik enerji teoremi, yerçekiminin işi, değişken kuvvetin işi, Hooke yasası ve yay kuvvetinin işi, güç.",
        sections,
    };
})(window);
