/*
 * Bölüm 8 - Potansiyel Enerji ve Enerjinin Korunumu (Genel Fizik I Ders Notları, s. 168-197)
 * Potansiyel enerji, korunumlu/korunumsuz kuvvetler, mekanik enerjinin korunumu, potansiyel enerji eğrisi.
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
        /* =========================== 8.1 =========================== */
        {
            no: "8.1", title: "Potansiyel Enerji ve Korunumlu Kuvvetler", page: 169,
            lessons: [
                {
                    id: "is-potansiyel-enerji", title: "İş ve Potansiyel Enerji",
                    summary: "ΔU = −W: korunumlu kuvvet K'yi U'ya, U'yu K'ye çevirir.",
                    blocks: [
                        simple(R`Yukarı attığın top yavaşlar, durur ve geri dönerek <b>aynı hızla</b> eline gelir. Çıkarken kaybettiği hareket enerjisi kaybolmamış, bir yerde “saklanmıştır”. Bu saklanmış enerjiye <b>potansiyel enerji</b> denir: konuma (yüksekliğe, yayın sıkışmasına) bağlı enerji.`),
                        def("Yerçekimi potansiyel enerjisi", R`Kütlesi $m$ olan cisim $A$ noktasından $v_0$ ile yukarı atılsın; <b>cisim ve yer bir sistemdir</b>.
                            <ul><li>Cisim yükselirken yavaşlar ve $B$'de durur: $F_g$'nin işi $W_1 = -mgh$. Yerçekimi, kinetik enerjiyi <b>potansiyel enerjiye</b> ($U$) dönüştürmüştür.</li>
                            <li>$B$'den $A$'ya düşerken $W_2 = +mgh$: potansiyel enerji tekrar kinetik enerjiye dönüşür ve cisim $A$'ya $v_0$ ile varır.</li></ul>`),
                        def("Yay potansiyel enerjisi", R`Yay ve blok bir sistemdir. $A$'dan $v_0$ ile geçen blok yayı $x$ kadar sıkıştırıp $B$'de durur: yay kuvvetinin işi $W_1 = -\tfrac12kx^2$ (kinetik → potansiyel). Geri dönerken $W_2 = +\tfrac12kx^2$ (potansiyel → kinetik) ve blok $A$'dan yine $v_0$ ile geçer.`),
                        formula("Potansiyel enerji değişimi", R`Her iki durumda da sistemin potansiyel enerjisindeki değişim, kuvvetin yaptığı işin negatifidir:
                            $$\Delta U = -W$$`),
                        quiz(R`Bir cisim düşerken yerçekimi 50 J iş yapıyor. Potansiyel enerjideki değişim nedir?`, ["−50 J", "50 J", "0", "100 J"], 0, R`$\Delta U = -W$.`),
                        quiz("Yukarı atılan bir topun yükselirken kinetik enerjisi neye dönüşür?", ["Yerçekimi potansiyel enerjisine", "Isıya", "Yay potansiyel enerjisine", "Hiçbir şeye, kaybolur"], 0, "Top-yer sisteminde U artar."),
                    ],
                },
                {
                    id: "korunumlu-kuvvetler", title: "Korunumlu ve Korunumsuz Kuvvetler",
                    summary: "Korunumlu kuvvetin kapalı yoldaki işi sıfır, iş yoldan bağımsız.",
                    blocks: [
                        simple(R`Yerçekimi ve yay kuvveti, enerjiyi “ödünç alıp” sonra <b>aynen geri verir</b>. Sürtünme ise aldığı enerjiyi ısıya çevirir ve geri vermez. İlk türdeki kuvvetlere <b>korunumlu</b>, sürtünme gibilere <b>korunumsuz</b> denir.`),
                        def("Korunumlu ve korunumsuz kuvvetler", R`<ul><li>Cismin sadece kinetik ve potansiyel enerjileri arasında dönüşüme neden oldukları için <b>yerçekimi ve yay kuvveti korunumludur</b>.</li>
                            <li>Sürtünmeli yüzeyde $v_0$ ile harekete başlayıp $d$ yol aldıktan sonra duran blokta sürtünmenin işi $W_f = -\mu_kmgd$'dir. Sürtünme bloğun tüm kinetik enerjisini <b>ısı enerjisine</b> dönüştürmüştür; bu enerji tekrar kinetik enerjiye dönüştürülemez. Bu yüzden <b>sürtünme korunumlu değildir</b>.</li></ul>`),
                        def("Korunumlu kuvvetin iki özelliği", R`<ol><li><b>Kapalı bir yol boyunca</b> korunumlu bir kuvvetin cisim üzerinde yaptığı net iş sıfırdır: $W_{net} = W_{ab,1} + W_{ba,2} = 0$.</li>
                            <li>$a$'dan $b$'ye giden cisme etkiyen korunumlu kuvvetin işi <b>gidilen yoldan bağımsızdır</b>: $W_{ab,1} = W_{ab,2}$.</li></ol>
                            Yukarı atılan taş ve kütle-yay sistemi buna birer örnektir.`),
                        formula("Kuvvetten potansiyel enerjiye", R`Korunumlu $F(x)$ kuvvetinin etkisindeki cisim $x_i$'den $x_s$'ye gidiyorsa $W = \displaystyle\int_{x_i}^{x_s}F(x)\,dx$ olduğundan:
                            $$\Delta U = -W = -\int_{x_i}^{x_s}F(x)\,dx$$`),
                        ex(R`Bir cisim yerden 5 m yükseklikteki bir noktaya iki farklı yoldan götürülüyor: (1) dik bir merdivenle, (2) uzun ve kıvrımlı bir rampayla. $m = 2$ kg ise yerçekiminin her iki yoldaki işi nedir? ($g = 10$ m/s²)`, [
                            R`Yerçekimi korunumludur: iş sadece ilk ve son yüksekliğe bağlıdır.`,
                            R`$W_g = -mg\Delta y = -2 \times 10 \times 5 = -100$ J (her iki yolda da).`,
                        ], R`Her iki yolda $W_g = -100$ J`),
                        quiz("Hangisi korunumsuz bir kuvvettir?", ["Kinetik sürtünme", "Yerçekimi", "Yay kuvveti", "Kütle çekimi"], 0, "Sürtünme mekanik enerjiyi ısıya çevirir."),
                        quiz("Bir taş yukarı atılıp aynı noktaya geri dönüyor. Bu kapalı yolda yerçekiminin yaptığı net iş nedir?", ["Sıfır", "−2mgh", "+2mgh", "mgh"], 0, "Korunumlu kuvvetin kapalı yoldaki işi sıfırdır."),
                    ],
                },
            ],
        },

        /* =========================== 8.2 =========================== */
        {
            no: "8.2", title: "Yerçekimi ve Yay Potansiyel Enerjisi", page: 174,
            lessons: [
                {
                    id: "potansiyel-enerji-fonksiyonlari", title: "U = mgy ve U = ½kx²",
                    summary: "Referans noktası seçilir: U(0) = 0.",
                    blocks: [
                        simple(R`Potansiyel enerjinin “mutlak” bir değeri yoktur; önemli olan <b>farkıdır</b>. Bu yüzden sıfır noktasını istediğimiz yere koyabiliriz: genelde yeri, masayı ya da yayın doğal uzunluğunu sıfır seçeriz.`),
                        formula("Yerçekimi potansiyel enerjisi", R`Düşey doğrultuda ($y$ ekseni) $y_i$'den $y_s$'ye giden $m$ kütleli cisim için ($F = -mg$):
                            $$\Delta U = -\int_{y_i}^{y_s}(-mg)\,dy = mg(y_s - y_i) = mg\,\Delta y$$
                            Hareketin başladığı konum $y_i = 0$ ve $U_i = 0$ seçilirse:
                            $$U(y) = mgy$$`),
                        formula("Yay potansiyel enerjisi", R`Kütle-yay sisteminde blok $x_i$'den $x_s$'ye giderse $W = \tfrac12kx_i^2 - \tfrac12kx_s^2$ ve $\Delta U = -W$:
                            $$U(x_s) - U(x_i) = \tfrac12kx_s^2 - \tfrac12kx_i^2$$
                            Denge noktası $x_i = 0$, $U_i = 0$ seçilirse, dengeden $x$ uzaklıktaki yay potansiyel enerjisi:
                            $$U(x) = \tfrac12kx^2$$`),
                        ex(R`Yerden $h$ yükseklikten $m$ kütleli bir cisim serbest bırakılıyor. Cismin herhangi bir andaki hızını, yerden yüksekliği $y$'ye bağlı olarak bulunuz.`, [
                            R`$\Delta K = -\Delta U \Rightarrow K_s - K_i = -(U_s - U_i) \Rightarrow K_i + U_i = K_s + U_s$.`,
                            R`$0 + mgh = \tfrac12mv_s^2 + mgy$.`,
                        ], R`$v_s = \sqrt{2g(h - y)}$`),
                        ex(R`$L$ uzunluğundaki ipin ucuna bağlı $m$ kütleli basit sarkaç, $\theta_A$ açısal konumundan serbest bırakılıyor (sürtünme yok). (a) Cisim en alt noktadan ($B$) geçerken hızı nedir? (b) Bu anda ipteki gerilme nedir?`, [
                            R`(a) $B$'yi $U = 0$ seç. Bırakılma yüksekliği $h = L(1 - \cos\theta_A)$.`,
                            R`$K_i + U_i = K_s + U_s$: $\;mgL(1 - \cos\theta_A) = \tfrac12mv_B^2 \Rightarrow v_B = \sqrt{2gL(1 - \cos\theta_A)}$.`,
                            R`(b) Alt noktada radyal denklem: $T - mg = \dfrac{mv_B^2}{L} = 2mg(1 - \cos\theta_A)$.`,
                        ], R`$v_B = \sqrt{2gL(1 - \cos\theta_A)}$, $\;T_B = mg(3 - 2\cos\theta_A)$`),
                        widget("pendulumEnergy", "Sarkaçta K ve U", R`▶ ile sarkacı salla. Yeşil (K) ve mor (U) çubuklar sürekli yer değiştirir ama turuncu toplam (E) hiç değişmez. Alttaki satır, örnekteki alt nokta hızını ve gerilmesini verir.`, { L: 2, th0: 50, m: 1 }),
                        quiz(R`2 kg'lık bir kitap yerden 1,5 m yüksekteki rafta duruyor. Yere göre potansiyel enerjisi kaç J'dür? ($g = 10$)`, ["30", "3", "15", "300"], 0, R`$mgh$.`),
                        quiz(R`$k = 400$ N/m olan yay 5 cm sıkıştırılmış. Potansiyel enerjisi kaç J'dür?`, ["0,5", "1", "10", "20"], 0, R`$\tfrac12\cdot400\cdot0{,}0025$.`),
                    ],
                },
            ],
        },

        /* =========================== 8.3 =========================== */
        {
            no: "8.3", title: "Mekanik Enerjinin Korunumu", page: 178,
            lessons: [
                {
                    id: "mekanik-enerji-korunumu", title: "Mekanik Enerjinin Korunumu",
                    summary: "Kᵢ + Uᵢ = Kₛ + Uₛ (sadece korunumlu kuvvetler).",
                    blocks: [
                        simple(R`Sürtünme yoksa enerji sadece biçim değiştirir: kinetik ↔ potansiyel. Toplamları, yani <b>mekanik enerji</b>, hiç değişmez. Bu sayede bir cismin başlangıç ve son durumunu, aradaki karmaşık yolu hiç düşünmeden karşılaştırabiliriz.`),
                        formula("Mekanik enerjinin korunumu", R`Bir sistemin <b>mekanik enerjisi</b>, kinetik ve potansiyel enerjilerinin toplamıdır: $E_{mek} = K + U$.
                            Sistem çevresinden izole, dış kuvvet yok ve iç kuvvetler korunumlu ise: $\Delta K = W$ (Eş-1) ve $\Delta U = -W$ (Eş-2). Birleştirirsek:
                            $$\Delta K = -\Delta U \;\Rightarrow\; K_s - K_i = -(U_s - U_i) \;\Rightarrow\; K_i + U_i = K_s + U_s$$
                            $$\Delta E_{mek} = \Delta K + \Delta U = 0$$`),
                        def("Basit sarkaçta enerji", R`Cisim-yer sisteminin mekanik enerjisi sabittir. Sarkaç salındıkça kinetik ve potansiyel enerji arasında sürekli dönüşüm olur. En alt noktada $U = 0$ seçilirse orada kinetik enerji <b>en büyük</b>, uç noktalarda ise potansiyel enerji en büyük ve kinetik enerji <b>sıfırdır</b>.`),
                        ex(R`Yaylı bir oyuncak tabancanın yay sabiti bilinmiyor. Yay 12 cm sıkıştırılıp düşey yönde ateşlendiğinde 35 g'lık bilye atıldığı noktadan ($A$) 20 m yukarıya ($C$) yükseliyor. Sürtünmeleri gözardı ederek (a) yay sabitini, (b) bilyenin tabancayı terk ettiği hızı (yay doğal boyunda, $A$'dan $x = 12$ cm yukarıda), (c) $A$'dan 10 m yukarıdaki hızını bulunuz. ($g = 9{,}8$ m/s²)`, [
                            R`(a) $E_A = E_C$: $\;\tfrac12kx^2 = mgh \Rightarrow k = \dfrac{2mgh}{x^2} = \dfrac{2(0{,}035)(9{,}8)(20)}{0{,}12^2} \approx 953$ N/m.`,
                            R`(b) $E_A = E_B$: $\;\tfrac12kx^2 = mgx + \tfrac12mv_B^2 \Rightarrow v_B = \sqrt{\dfrac{kx^2}{m} - 2gx} = \sqrt{392 - 2{,}35} \approx 19{,}7$ m/s.`,
                            R`(c) $\tfrac12kx^2 = mgh' + \tfrac12mv'^2 \Rightarrow v' = \sqrt{\dfrac{kx^2}{m} - 2gh'} = \sqrt{392 - 196} = 14$ m/s.`,
                        ], R`(a) $\approx 953$ N/m, (b) $\approx 19{,}7$ m/s, (c) $\approx 14$ m/s`),
                        ex(R`İki blok hafif bir iple, ağırlıksız ve sürtünmesiz bir makara üzerinden birbirine bağlanmıştır. 5,00 kg'lık blok yerden 4 m yüksekte, 3,00 kg'lık blok yerdedir. Sistem durgun hâlden bırakılıyor. 5 kg'lık blok yere çarptığında 3 kg'lık bloğun hızı ne olur?`, [
                            R`$E_i = E_s$: $\;m_2gh = m_1gh + \tfrac12m_1v^2 + \tfrac12m_2v^2$ ($m_2 = 5$, $m_1 = 3$ kg; 3 kg'lık blok 4 m yükselir).`,
                            R`$v = \sqrt{\dfrac{2(m_2 - m_1)gh}{m_1 + m_2}} = \sqrt{\dfrac{2(2)(9{,}8)(4)}{8}} = \sqrt{19{,}6}$.`,
                        ], R`$v \approx 4{,}43$ m/s`),
                        quiz(R`Sürtünmesiz bir rampanın 5 m yüksekliğindeki tepesinden ilk hızsız kayan cismin tabandaki hızı kaç m/s'dir? ($g = 10$)`, ["10", "50", "5", "√50"], 0, R`$v = \sqrt{2gh} = \sqrt{100}$.`),
                        quiz("Sarkaç en uç noktadayken hangisi doğrudur?", ["K = 0, U en büyük", "U = 0, K en büyük", "K = U", "E = 0"], 0, "Uçta cisim bir an durur."),
                    ],
                },
            ],
        },

        /* =========================== 8.4 =========================== */
        {
            no: "8.4", title: "Potansiyel Enerji Eğrisi", page: 183,
            lessons: [
                {
                    id: "kuvvet-potansiyelden", title: "Potansiyel Enerjiden Kuvvet",
                    summary: "F(x) = −dU/dx; iki boyutta Fₓ = −∂U/∂x, F_y = −∂U/∂y.",
                    blocks: [
                        simple(R`Potansiyel enerji grafiğini bir tepe-vadi manzarası gibi düşün. Bir top bu manzarada her zaman <b>yokuş aşağı</b> itilir; yokuş ne kadar dikse itme o kadar güçlüdür. Matematikte “yokuşun dikliği” türevdir: kuvvet, potansiyelin türevinin eksi işaretlisidir.`),
                        formula("Potansiyel enerjiden kuvvetin bulunması", R`Cisim $x$'ten çok yakındaki $x + \Delta x$'e gitsin. Kuvvetin işi $W = F\Delta x$ (Eş-1), potansiyel değişimi $\Delta U = -W$ (Eş-2). Birleştirirsek $F = -\dfrac{\Delta U}{\Delta x}$; $\Delta x \to 0$ limitinde:
                            $$F(x) = -\frac{dU(x)}{dx}$$`),
                        ex(R`Bir moleküldeki iki nötr atom arasındaki etkileşme <b>Lennard-Jones</b> potansiyeliyle verilir: $U(x) = 4\varepsilon\left[\left(\dfrac{\sigma}{x}\right)^{12} - \left(\dfrac{\sigma}{x}\right)^{6}\right]$. Tipik iki atom için $\sigma = 0{,}265$ nm, $\varepsilon = 1{,}51 \times 10^{-22}$ J'dür. Etkileşme kuvvetini ve kararlı dengedeki atomlar arası uzaklığı bulunuz.`, [
                            R`$F = -\dfrac{dU}{dx} = -4\varepsilon\left[-12\sigma^{12}x^{-13} + 6\sigma^6x^{-7}\right] = 4\varepsilon\left[\dfrac{12\sigma^{12}}{x^{13}} - \dfrac{6\sigma^6}{x^7}\right]$.`,
                            R`Dengede $F = 0$: $\;\dfrac{12\sigma^{12}}{x^{13}} = \dfrac{6\sigma^6}{x^7} \Rightarrow x^6 = 2\sigma^6 \Rightarrow x = 2^{1/6}\sigma$.`,
                            R`$x = 1{,}122 \times 0{,}265 \approx 0{,}30$ nm.`,
                        ], R`$x_{denge} = 2^{1/6}\sigma \approx 0{,}3$ nm`),
                        formula("İki boyutta", R`$$F_x = -\frac{\partial U}{\partial x},\qquad F_y = -\frac{\partial U}{\partial y},\qquad \vec F = F_x\,\hat i + F_y\,\hat j$$`),
                        ex(R`İki boyutlu uzayda potansiyel enerji fonksiyonu $U(x, y) = 3x^3y - 7x$ ile veriliyor. Cisme etkiyen kuvveti bulunuz.`, [
                            R`$F_x = -\dfrac{\partial U}{\partial x} = -(9x^2y - 7) = 7 - 9x^2y$.`,
                            R`$F_y = -\dfrac{\partial U}{\partial y} = -3x^3$.`,
                        ], R`$\vec F = (7 - 9x^2y)\,\hat i - 3x^3\,\hat j$`),
                        quiz(R`$U(x) = 5x^2 - 3x$ (J) ise $x = 1$ m'deki kuvvet kaç N'dur?`, ["−7", "7", "2", "−2"], 0, R`$F = -(10x - 3) = -7$.`),
                        quiz(R`$U(x) = \tfrac12kx^2$ potansiyelinden hangi kuvvet elde edilir?`, [R`$F = -kx$`, R`$F = kx$`, R`$F = \tfrac12kx$`, R`$F = -\tfrac12kx^2$`], 0, R`$-\dfrac{d}{dx}\left(\tfrac12kx^2\right)$.`),
                    ],
                },
                {
                    id: "potansiyel-enerji-egrisi", title: "Dönüm Noktaları ve Denge",
                    summary: "K = E − U ≥ 0; U minimumu kararlı, maksimumu kararsız denge.",
                    blocks: [
                        simple(R`Elinde sabit bir enerji “bütçesi” ($E$) var. Potansiyel enerjinin bu bütçeyi aştığı tepelere cisim çıkamaz; tam bütçeye eşit olduğu yerde durur ve geri döner. Vadilerin dibi rahat bir dinlenme yeridir (kararlı), tepelerin zirvesi ise en ufak dürtüyle yuvarlanılan bir yerdir (kararsız).`),
                        def("Potansiyel enerji eğrisinden okunanlar", R`<ul><li>$dU/dx < 0$ olan bölgede kuvvet $+x$, $dU/dx > 0$ olan bölgede kuvvet $-x$ yönündedir.</li>
                            <li>$dU/dx = 0$ olan noktalarda kuvvet sıfırdır.</li></ul>`),
                        formula("Dönüm noktaları", R`Toplam mekanik enerji $E_{mek} = K(x) + U(x)$ sabittir ve grafikte yatay bir çizgidir. Kinetik enerji negatif olamaz:
                            $$K(x) = E_{mek} - U(x) \ge 0$$
                            <ul><li>$E_{mek} > U(x)$: hareket <b>izinli</b>.</li>
                            <li>$E_{mek} < U(x)$: hareket <b>yasak</b>.</li>
                            <li>$E_{mek} = U(x)$ olan noktalar <b>dönüm noktaları</b>dır; burada $K = 0$ ve cisim yön değiştirir.</li></ul>`),
                        def("Denge noktaları", R`Eğimin sıfır olduğu ($dU/dx = 0$, yani $F = 0$) noktalar denge noktalarıdır. Kuvvetin sıfır olduğu düz bölgeler <b>nötr (doğal) denge</b> bölgeleridir.
                            <ul><li><b>Kararlı denge:</b> $U$'nun <b>minimum</b> olduğu nokta. Cismi biraz sola veya sağa çekersen onu geri getiren bir kuvvet oluşur.</li>
                            <li><b>Kararsız denge:</b> $U$'nun <b>maksimum</b> olduğu nokta. Cismi biraz sola veya sağa çekersen kuvvet onu daha da uzaklaştırır.</li></ul>`),
                        widget("potentialCurve", "Potansiyel enerji eğrisi", R`$E$'yi değiştir: turuncu çizginin altındaki mavi bölgeler izinli, turuncu halkalar dönüm noktalarıdır. $x$'i kaydırarak kuvvetin (mor ok) hep yokuş aşağı gösterdiğini gör. Lennard-Jones sekmesinde kararlı denge $\approx 0{,}3$ nm'dedir.`, { preset: 0 }),
                        quiz(R`Bir cismin mekanik enerjisi 5 J, bir noktadaki potansiyel enerjisi 8 J ise o noktada ne olur?`, ["Cisim oraya ulaşamaz", "K = 3 J olur", "K = 13 J olur", "Cisim orada durur"], 0, R`$K = 5 - 8 < 0$ olamaz.`),
                        quiz("Potansiyel enerji eğrisinin tepe noktası ne tür bir dengedir?", ["Kararsız", "Kararlı", "Nötr", "Denge değildir"], 0, "Maksimum: küçük bir sapma büyür."),
                    ],
                },
            ],
        },

        /* =========================== 8.5 =========================== */
        {
            no: "8.5", title: "Dış ve Korunumsuz Kuvvetlerin İşi", page: 190,
            lessons: [
                {
                    id: "korunumsuz-kuvvet-isi", title: "Sürtünme Varken Enerji",
                    summary: "W_dış = ΔE_mek; sürtünmede ΔE_mek = −fₖd.",
                    blocks: [
                        simple(R`Bovling topunu atan oyuncu sisteme dışarıdan enerji katar; kaydıraktaki sürtünme ise mekanik enerjinin bir kısmını ısıya çevirir. Her iki durumda da mekanik enerji artık sabit değildir: değişimi, dış (ya da korunumsuz) kuvvetin yaptığı işe eşittir.`),
                        formula("Dış kuvvetin sistem üzerinde yaptığı iş", R`Bovling topu ve Dünya bir sistem olsun; oyuncunun kuvveti <b>dış kuvvettir</b>:
                            $$W = \Delta E_{mek} = \Delta K + \Delta U$$
                            Korunumlu ve korunumsuz kuvvetlerin olduğu izole bir sistemde:
                            $$\Delta E_{mek} = W_{korunumsuz}$$
                            Sürtünme için: $\Delta E_{mek} = -f_kd$.`),
                        ex(R`Uzunluğu 1 m olan $30^\circ$'lik eğik düzlemin tepesinden 3 kg'lık bir kutu durgun hâlden kaymaya başlıyor. Kutuya 5 N'luk sabit sürtünme kuvveti etkiyor. (a) Tabandaki hızı, (b) ivmesi nedir? ($g = 9{,}8$ m/s²)`, [
                            R`(a) $E_i = mgh = 3(9{,}8)(0{,}5) = 14{,}7$ J; $\;E_s = \tfrac12mv^2$.`,
                            R`$\Delta E = -f_kd = -5(1) = -5$ J $\Rightarrow \tfrac12(3)v^2 = 14{,}7 - 5 = 9{,}7 \Rightarrow v = \sqrt{2(9{,}7)/3}$.`,
                            R`(b) $\sum F_x = mg\sin30^\circ - f_k = ma \Rightarrow a = \dfrac{3(9{,}8)(0{,}5) - 5}{3}$.`,
                        ], R`(a) $v \approx 2{,}54$ m/s, $\;$(b) $a \approx 3{,}23$ m/s²`),
                        ex(R`Kütlesi 20 kg olan bir çocuk 2 m yüksekliğinde düzgün olmayan bir kaydırağın tepesinden ilk hızsız kayıyor. (a) Sürtünme yoksa en alttaki hızı nedir? (b) Sürtünme varken en alttaki hızı 3 m/s ise mekanik enerji kaybı ne kadardır?`, [
                            R`(a) $mgh = \tfrac12mv_s^2 \Rightarrow v_s = \sqrt{2gh} = \sqrt{2(9{,}8)(2)} \approx 6{,}26$ m/s. (Kaydırağın şekli önemli değil!)`,
                            R`(b) $\Delta E = E_s - E_i = \tfrac12(20)(3)^2 - 20(9{,}8)(2) = 90 - 392$.`,
                        ], R`(a) $6{,}26$ m/s, $\;$(b) $\Delta E \approx -302$ J`),
                        ex(R`Bir kayakçı 20 m yükseklikteki rampadan ilk hızsız kaymaya başlıyor. Rampa sürtünmesiz; rampanın altındaki düz bölgede $\mu_k = 0{,}21$. (a) Kayakçı rampanın altından durana kadar ne kadar yol alır? (b) Rampanın kendisi de (eğim $20^\circ$) aynı sürtünme katsayısına sahip olsaydı?`, [
                            R`(a) $v_B = \sqrt{2gh} \approx 19{,}8$ m/s. Düzlükte: $\Delta E = -\mu_kmgd \Rightarrow 0 - \tfrac12mv_B^2 = -\mu_kmgd \Rightarrow d = \dfrac{h}{\mu_k} = \dfrac{20}{0{,}21} \approx 95{,}2$ m.`,
                            R`(b) Rampa boyu $L = h/\sin\theta$; rampadaki sürtünme işi $-\mu_kmg\cos\theta\,L = -\mu_kmgh\cot\theta$.`,
                            R`$\tfrac12mv_B^2 = mgh(1 - \mu_k\cot20^\circ) \Rightarrow v_B = \sqrt{2gh(1 - 0{,}21 \times 2{,}75)} \approx 12{,}9$ m/s.`,
                            R`$d = \dfrac{v_B^2}{2\mu_kg} \approx 40{,}3$ m.`,
                        ], R`(a) $\approx 95{,}2$ m, $\;$(b) $\approx 40{,}3$ m`),
                        widget("workEnergy", "Sürtünme enerjiyi nasıl tüketir?", R`Kayakçının düzlükteki hareketini düşün: $F = 0$ yap, ilk hızı ver ve $\mu_k$'yı değiştir. Kırmızı çubuk (sürtünmenin işi) mekanik enerjiden düşülür.`, { m: 60, F: 0, muk: 0.21, d: 10, v0: 8 }),
                        quiz(R`5 kg'lık cisim 10 m yükseklikten düşüp yere 12 m/s ile çarpıyor. Hava direncine kaybolan enerji kaç J'dür? ($g = 10$)`, ["140", "360", "500", "0"], 0, R`$500 - \tfrac12\cdot5\cdot144 = 500 - 360$.`),
                        quiz("Sürtünmeli bir yüzeyde kayan bloğun mekanik enerjisi nasıl değişir?", ["Azalır", "Artar", "Değişmez", "Önce artar sonra azalır"], 0, R`$\Delta E = -f_kd < 0$.`),
                    ],
                },
                {
                    id: "enerji-problemleri", title: "Yay, Makara ve Rampa Problemleri",
                    summary: "ΔK + ΔU_g + ΔU_yay = W_sürtünme.",
                    blocks: [
                        simple(R`Karmaşık görünen sistemlerde de tarif aynıdır: başlangıç ve son durumu seç, her enerji türünün değişimini yaz ($\Delta K$, $\Delta U_g$, $\Delta U_{yay}$), toplamını sürtünmenin işine eşitle. Ara yollar, ivmeler, gerilmeler gerekmez!`),
                        formula("Genel enerji denklemi", R`$$\Delta K + \Delta U_g + \Delta U_{yay} = \Delta E_{mek} = -f_kd$$`),
                        ex(R`Yatay masadaki $m_1$ kütleli blok yay sabiti $k$ olan bir yaya bağlı ve makaradan geçen iple asılı $m_2$ kütleli bloğa bağlıdır. Yay uzamamışken sistem serbest bırakılıyor ve $m_2$ bloğu $h$ kadar düşünce bir an duruyor. $m_1$ ile zemin arasındaki sürtünme katsayısı nedir?`, [
                            R`Başta ve sonda durgun: $\Delta K = 0$.`,
                            R`$\Delta U_g = -m_2gh$, $\;\Delta U_{yay} = \tfrac12kh^2$, $\;\Delta E = -\mu_km_1gh$.`,
                            R`$0 - m_2gh + \tfrac12kh^2 = -\mu_km_1gh$.`,
                        ], R`$\mu_k = \dfrac{m_2g - \tfrac12kh}{m_1g}$`),
                        ex(R`Bir blok $h$ yüksekliğindeki sürtünmesiz bir rampadan ilk hızsız kayıyor ve karşıdaki $\theta$ eğimli, kinetik sürtünme katsayısı $\mu_k$ olan bir eğik düzlemi tırmanıyor. Blok bu düzlemde ne kadar yükselir?`, [
                            R`Başta ve sonda $K = 0$. Eğik düzlemde alınan yol $L = y_{max}/\sin\theta$.`,
                            R`$\Delta U_g = mgy_{max} - mgh$, $\;\Delta E = -\mu_kmg\cos\theta\,L = -\mu_kmgy_{max}\cot\theta$.`,
                            R`$mgy_{max} - mgh = -\mu_kmgy_{max}\cot\theta$.`,
                        ], R`$y_{max} = \dfrac{h}{1 + \mu_k\cot\theta}$`),
                        ex(R`Kütlesi 10 kg olan blok, 3 m yüksekteki $A$ noktasından sürtünmesiz rampadan ilk hızsız bırakılıyor. 6 m uzunluğundaki sürtünmeli $BC$ bölgesini geçtikten sonra $k = 2250$ N/m'lik yaya çarparak yayı 30 cm sıkıştırıyor. $BC$ bölgesinin sürtünme katsayısını bulunuz. ($g = 9{,}8$ m/s²)`, [
                            R`$\Delta K = 0$, $\;\Delta U_g = -mgh$, $\;\Delta U_{yay} = \tfrac12kx_m^2$, $\;\Delta E = -\mu_kmgL$.`,
                            R`$-mgh + \tfrac12kx_m^2 = -\mu_kmgL \Rightarrow \mu_k = \dfrac{mgh - \tfrac12kx_m^2}{mgL}$.`,
                            R`$\mu_k = \dfrac{294 - 101{,}25}{588} \approx 0{,}328$.`,
                        ], R`$\mu_k \approx 0{,}328$`),
                        ex(R`$40^\circ$ eğimli sürtünmesiz eğik düzlemdeki $m_1 = 20$ kg'lık blok, makaradan asılı $m_2 = 30$ kg'lık bloğa iple bağlıdır. $m_1$ ayrıca eğimin altındaki $k = 250$ N/m'lik yaya bağlıdır; yay başta uzamamıştır. $m_1$ eğim boyunca 20 cm aşağı çekilip ($m_2$ yükselir) ilk hızsız bırakılıyor. Yay tekrar uzamasız hâle geldiğinde blokların hızı nedir?`, [
                            R`Tüm kuvvetler korunumlu: $\Delta K + \Delta U_g + \Delta U_{yay} = 0$.`,
                            R`$\Delta K = \tfrac12(m_1 + m_2)v^2$; $\;\Delta U_g = m_1gL\sin\theta - m_2gL$; $\;\Delta U_{yay} = -\tfrac12kL^2$.`,
                            R`$v = \sqrt{\dfrac{kL^2 + 2(m_2 - m_1\sin\theta)gL}{m_1 + m_2}} = \sqrt{\dfrac{10 + 67{,}2}{50}}$.`,
                        ], R`$v \approx 1{,}24$ m/s`),
                        quiz(R`Sürtünmesiz rampadan $h$ yükseklikten kayan blok, karşıdaki sürtünmesiz rampada ne kadar yükselir?`, [R`$h$`, R`$h/2$`, R`$2h$`, "Rampanın eğimine bağlıdır"], 0, "Mekanik enerji korunur."),
                        quiz(R`Enerji denkleminde sürtünmenin işi neden negatif yazılır?`, ["Sürtünme mekanik enerjiyi azaltır", "Sürtünme hep aşağı yöndedir", "Sürtünme korunumludur", "Yazılmaz, sıfırdır"], 0, "Sürtünme enerjiyi ısıya çevirir."),
                    ],
                },
            ],
        },
    ];

    global.CHAPTERS = global.CHAPTERS || {};
    global.CHAPTERS["potansiyel-enerji"] = {
        no: 8, id: "potansiyel-enerji", title: "Potansiyel Enerji ve Enerjinin Korunumu",
        intro: "Potansiyel enerji, korunumlu ve korunumsuz kuvvetler, yerçekimi ve yay potansiyel enerjisi, mekanik enerjinin korunumu, potansiyel enerji eğrisi, dönüm ve denge noktaları, sürtünme ve dış kuvvetlerin işi.",
        sections,
    };
})(window);
