/*
 * Bölüm 10 - Dönme (Genel Fizik I Ders Notları, s. 235-270)
 * Açısal değişkenler, sabit açısal ivme, çizgisel-açısal ilişki, eylemsizlik momenti, tork, τ = Iα, dönmede iş ve güç.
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
        /* =========================== 10.1 =========================== */
        {
            no: "10.1", title: "Dönmedeki Değişkenler", page: 236,
            lessons: [
                {
                    id: "donme-degiskenleri", title: "Açısal Konum, Açısal Hız ve Açısal İvme",
                    summary: "θ = s/r, ω = dθ/dt, α = dω/dt; yön sağ el kuralıyla.",
                    blocks: [
                        simple(R`Dönme dolapta oturan herkes aynı sürede bir tur atar; ama dışta oturan daha uzun yol alır. Bu yüzden dönen bir cismi “kaç metre gitti” yerine “<b>kaç derece (radyan) döndü</b>” diye anlatmak çok daha kolaydır: cismin tüm noktaları aynı açıyı döner.`),
                        def("Katı cisim ve açısal konum", R`<b>Katı cisim</b>, üzerindeki tüm noktaların birbirine göre hareket etmediği cisimdir. Bir eksen etrafında dönen katı cismi tek bir değişkenle tarif edebiliriz.
                            <ul><li>Dönme eksenine dik bir referans çizgisi seçilir. Bu çizginin $t = 0$ anındaki konumuyla yaptığı açı $\theta$, <b>açısal konum</b>dur.</li>
                            <li>Eksenden $r$ uzaklıktaki bir noktanın çizdiği yay uzunluğu: $s = r\theta$ ($\theta$ radyan cinsinden).</li>
                            <li><b>Açısal yer değiştirme:</b> $\Delta\theta = \theta_2 - \theta_1$.</li></ul>`),
                        formula("Açısal hız ve açısal ivme", R`$$\omega_{ort} = \frac{\theta_2 - \theta_1}{t_2 - t_1} = \frac{\Delta\theta}{\Delta t},\qquad \omega = \lim_{\Delta t\to0}\frac{\Delta\theta}{\Delta t} = \frac{d\theta}{dt}\quad(\text{rad/s})$$
                            $$\alpha_{ort} = \frac{\omega_2 - \omega_1}{t_2 - t_1} = \frac{\Delta\omega}{\Delta t},\qquad \alpha = \lim_{\Delta t\to0}\frac{\Delta\omega}{\Delta t} = \frac{d\omega}{dt}\quad(\text{rad/s}^2)$$`),
                        def("Açısal hız vektörü (sağ el kuralı)", R`Açısal hız vektörü $\vec\omega$ <b>dönme ekseni doğrultusundadır</b>. Kesin yönü sağ el kuralı ile bulunur: dönme eksenini, parmak uçlarınız dönme yönünü gösterecek şekilde sağ avucunuza alın; başparmağınız $\vec\omega$'nın yönünü verir.
                            <ul><li>Cisim saat ibrelerinin <b>tersi</b> yönünde dönüyorsa $\omega$ <b>pozitif</b>,</li>
                            <li>saat ibreleri yönünde dönüyorsa <b>negatif</b> alınır.</li></ul>`),
                        ex(R`Bir döner kapının açısal konumu $\theta(t) = 5 + 10t + 2t^2$ rad ifadesiyle veriliyor. $t = 0$ ve $t = 3$ s anlarında kapının açısal hızını ve açısal ivmesini bulunuz.`, [
                            R`$\omega(t) = \dfrac{d\theta}{dt} = 10 + 4t \Rightarrow \omega(0) = 10$ rad/s, $\;\omega(3) = 22$ rad/s.`,
                            R`$\alpha(t) = \dfrac{d\omega}{dt} = 4 \Rightarrow \alpha(0) = \alpha(3) = 4$ rad/s² (sabit).`,
                        ], R`$\omega(0) = 10$, $\omega(3) = 22$ rad/s; $\;\alpha = 4$ rad/s²`),
                        ex(R`Bir mil 65 rad/s hızla dönerken, $t = 0$ anında $\alpha(t) = -10 - 5t$ (rad/s²) ile verilen ivmeli bir harekete başlıyor. $t = 3$ s anındaki açısal hızını ve bu 3 s'lik sürede yaptığı açısal yer değiştirmeyi bulunuz.`, [
                            R`$\omega(t) = \omega_0 + \displaystyle\int_0^t\alpha\,dt = 65 - 10t - 2{,}5t^2 \Rightarrow \omega(3) = 65 - 30 - 22{,}5 = 12{,}5$ rad/s.`,
                            R`$\Delta\theta = \displaystyle\int_0^3\omega\,dt = \left[65t - 5t^2 - \tfrac{5}{6}t^3\right]_0^3 = 195 - 45 - 22{,}5$.`,
                        ], R`$\omega(3) = 12{,}5$ rad/s, $\;\Delta\theta = 127{,}5$ rad`),
                        warn(R`Dönme formüllerinde açılar her zaman <b>radyan</b> cinsinden olmalıdır: $1\ \text{tur} = 360^\circ = 2\pi$ rad.`),
                        quiz(R`$\theta(t) = 3t^2$ rad ise $t = 2$ s'de açısal hız kaç rad/s'dir?`, ["12", "6", "3", "24"], 0, R`$\omega = 6t$.`),
                        quiz("Yatay bir masada saat yönünde dönen diskin açısal hız vektörü hangi yöndedir?", ["Aşağı (masaya doğru)", "Yukarı", "Diskin kenarına teğet", "Merkeze doğru"], 0, "Sağ el kuralı: saat yönü → başparmak aşağı."),
                    ],
                },
            ],
        },

        /* =========================== 10.2 =========================== */
        {
            no: "10.2", title: "Sabit Açısal İvme ile Dönme", page: 242,
            lessons: [
                {
                    id: "sabit-acisal-ivme", title: "Sabit Açısal İvmeli Dönme",
                    summary: "x ↔ θ, v ↔ ω, a ↔ α: Bölüm 3'teki denklemlerin aynısı.",
                    blocks: [
                        simple(R`Sabit ivmeli doğrusal hareketin denklemlerini zaten biliyorsun. Dönmede yeni bir şey ezberlemene gerek yok: $x$ yerine $\theta$, $v$ yerine $\omega$, $a$ yerine $\alpha$ yaz, aynı denklemler çıkar.`),
                        table(R`<table class="mtable"><thead><tr><th></th><th>Ötelenme</th><th>Dönme</th></tr></thead><tbody>
                            <tr><td>Eş-1</td><td>$v = v_0 + at$</td><td>$\omega = \omega_0 + \alpha t$</td></tr>
                            <tr><td>Eş-2</td><td>$x = x_0 + v_0t + \tfrac12at^2$</td><td>$\theta = \theta_0 + \omega_0t + \tfrac12\alpha t^2$</td></tr>
                            <tr><td>Eş-3</td><td>$v^2 = v_0^2 + 2a(x - x_0)$</td><td>$\omega^2 = \omega_0^2 + 2\alpha(\theta - \theta_0)$</td></tr></tbody></table>`),
                        ex(R`Bir tekerlek 3,5 rad/s²'lik sabit açısal ivme ile dönmektedir. Tekerleğin $t = 0$ anındaki açısal hızı 2 rad/s olduğuna göre, (a) ilk 2 s içinde ne kadarlık açısal yer değiştirme yapmıştır? (b) $t = 2$ s anındaki açısal hızı nedir?`, [
                            R`(a) $\Delta\theta = \omega_0t + \tfrac12\alpha t^2 = 2(2) + \tfrac12(3{,}5)(2)^2 = 11$ rad; $\;N = \dfrac{11}{2\pi} \approx 1{,}75$ tur.`,
                            R`(b) $\omega = \omega_0 + \alpha t = 2 + 3{,}5(2) = 9$ rad/s.`,
                        ], R`(a) $11$ rad ($\approx 1{,}75$ tur), (b) $9$ rad/s`),
                        ex(R`Bir CD-çalarda okuyucu lensin yüzeye temas ettiği noktanın çizgisel hızı 1,3 m/s ve sabittir. CD'nin iç okuma yarıçapı 23 mm, dış okuma yarıçapı 58 mm'dir; CD sabit açısal ivme ile dönüyor kabul edilsin. (a) Lens iç ve dış kenarlarda hangi açısal hızlarla okur? (b) Çalma süresi 74 dk 33 s ise ortalama açısal ivme nedir? (c) Bu sürede CD kaç tur döner?`, [
                            R`(a) $\omega_{iç} = \dfrac{v}{r_{iç}} = \dfrac{1{,}3}{23\times10^{-3}} = 56{,}5$ rad/s; $\;\omega_{dış} = \dfrac{1{,}3}{58\times10^{-3}} = 22{,}4$ rad/s.`,
                            R`(b) $t = 74 \times 60 + 33 = 4473$ s; $\;\alpha = \dfrac{22{,}4 - 56{,}5}{4473} \approx -7{,}6\times10^{-3}$ rad/s².`,
                            R`(c) $\Delta\theta = \dfrac{\omega_i + \omega_s}{2}t = \dfrac{56{,}5 + 22{,}4}{2}(4473)$; $\;n = \dfrac{\Delta\theta}{2\pi} \approx 2{,}81 \times 10^4$ tur.`,
                        ], R`(a) $56{,}5$ ve $22{,}4$ rad/s, (b) $-7{,}6\times10^{-3}$ rad/s², (c) $\approx 28\,100$ tur`),
                        tip(R`Sabit ivmede ortalama açısal hız, ilk ve son açısal hızın aritmetik ortalamasıdır: $\Delta\theta = \dfrac{\omega_0 + \omega}{2}\,t$. Zaman verilip ivme sorulmuyorsa bu formül en kısa yoldur.`),
                        quiz(R`Duran bir disk 2 rad/s² ile hızlanıyor. 5 s sonra açısal hızı kaç rad/s'dir?`, ["10", "25", "2,5", "50"], 0, R`$\omega = \alpha t$.`),
                        quiz("Aynı disk bu 5 s'de kaç radyan döner?", ["25", "10", "50", "12,5"], 0, R`$\tfrac12\alpha t^2 = \tfrac12\cdot2\cdot25$.`),
                    ],
                },
            ],
        },

        /* =========================== 10.3 =========================== */
        {
            no: "10.3", title: "Çizgisel ve Açısal Değişkenler Arasındaki İlişki", page: 245,
            lessons: [
                {
                    id: "cizgisel-acisal", title: "v = ωr, aₜ = αr, aᵣ = ω²r",
                    summary: "Her nokta aynı ω'ya sahip; çizgisel hız ve ivme r ile büyür.",
                    blocks: [
                        simple(R`Atlıkarıncada dışarıdaki at, içerideki attan daha hızlı gider ama ikisi de aynı sürede tur atar. Açısal hız herkes için aynıdır; çizgisel hız ise <b>eksene uzaklıkla</b> orantılıdır.`),
                        formula("Açısal hız ile çizgisel hız", R`$s = r\theta$ ifadesinin türevi alınırsa ($r$ sabit):
                            $$v = \frac{ds}{dt} = r\frac{d\theta}{dt} = r\omega$$
                            Hareketin periyodu ve frekansı:
                            $$T = \frac{\text{çevre}}{\text{hız}} = \frac{2\pi r}{\omega r} = \frac{2\pi}{\omega},\qquad f = \frac1T \;\Rightarrow\; \omega = 2\pi f$$`),
                        formula("İvmenin iki bileşeni", R`<ul><li><b>Radyal (merkezcil) bileşen:</b> merkeze doğrudur: $\;a_r = \dfrac{v^2}{r} = \omega^2r$</li>
                            <li><b>Teğetsel bileşen:</b> yörüngeye teğettir: $\;a_t = \dfrac{dv}{dt} = r\dfrac{d\omega}{dt} = r\alpha$</li></ul>
                            $$\vec a = a_t\,\hat t + a_r\,(-\hat r),\qquad a = \sqrt{a_t^2 + a_r^2}$$`),
                        widget("rotationKinematics", "Dönen disk", R`Örnekteki tekerlek: $\omega_0 = 2$ rad/s, $\alpha = 3{,}5$ rad/s². ▶ ile döndür. P noktasını dışarı kaydır (r'yi büyüt): θ ve ω değişmez, v, aₜ ve aᵣ büyür.`, { w0: 2, al: 3.5, r: 1 }),
                        ex(R`Bir tekerlek $\omega = 4$ rad/s ile dönerken $\alpha = 2$ rad/s² ile hızlanıyor. Merkezden 0,5 m uzaktaki bir noktanın (a) çizgisel hızını, (b) teğetsel ve radyal ivmesini, (c) toplam ivmesini bulunuz.`, [
                            R`(a) $v = r\omega = 0{,}5 \times 4 = 2$ m/s.`,
                            R`(b) $a_t = r\alpha = 0{,}5 \times 2 = 1$ m/s²; $\;a_r = \omega^2r = 16 \times 0{,}5 = 8$ m/s².`,
                            R`(c) $a = \sqrt{1^2 + 8^2} \approx 8{,}06$ m/s².`,
                        ], R`(a) $2$ m/s, (b) $a_t = 1$, $a_r = 8$ m/s², (c) $\approx 8{,}06$ m/s²`),
                        quiz(R`Dakikada 60 tur atan bir diskin açısal hızı kaç rad/s'dir?`, ["2π", "60", "π", "120π"], 0, R`$f = 1$ Hz, $\omega = 2\pi f$.`),
                        quiz("Sabit açısal hızla dönen bir diskin kenarındaki noktanın hangi ivmesi vardır?", ["Sadece radyal (merkezcil)", "Sadece teğetsel", "Her ikisi", "Hiçbiri"], 0, R`$\alpha = 0 \Rightarrow a_t = 0$; ama yön değiştiği için $a_r = \omega^2r$.`),
                    ],
                },
            ],
        },

        /* =========================== 10.4 =========================== */
        {
            no: "10.4", title: "Dönme Kinetik Enerjisi ve Eylemsizlik Momenti", page: 247,
            lessons: [
                {
                    id: "donme-kinetik-enerjisi", title: "Dönme Kinetik Enerjisi",
                    summary: "K = ½Iω², I = Σmᵢrᵢ²: kütlenin eksene göre dağılımı.",
                    blocks: [
                        simple(R`Dönen bir pervane yerinden kıpırdamasa da enerjisi vardır: her parçası bir hızla hareket eder. Bu parçaların kinetik enerjilerini toplayınca ortaya yeni bir “kütle” çıkar: <b>eylemsizlik momenti</b>. Dönmede kütlenin miktarı kadar <b>nerede durduğu</b> da önemlidir.`),
                        formula("Dönme kinetik enerjisi", R`Cismi kütleleri $m_i$ olan küçük parçalara bölelim; $i.$ elemanın hızı $v_i = r_i\omega$'dır:
                            $$K = \sum\tfrac12m_iv_i^2 = \tfrac12\left(\sum m_ir_i^2\right)\omega^2 = \tfrac12I\omega^2$$
                            $$I = \sum m_ir_i^2\quad(\text{parçacıklar}),\qquad I = \int r^2\,dm\quad(\text{katı cisim})\qquad(\text{kg}\cdot\text{m}^2)$$`),
                        def("Eylemsizlik momenti", R`<ul><li>$I$, katı cismin dönme eksenine göre <b>dönme eylemsizlik momenti</b>dir; ötelenmedeki kütlenin karşılığıdır.</li>
                            <li>Cismin kütlesine <b>ve dönme ekseninin konumuna</b> bağlıdır; bu yüzden hangi eksene göre hesaplandığı belirtilmelidir.</li>
                            <li>Kütlenin dönme eksenine göre nasıl dağıldığını tanımlar: kütle eksenden uzaklaştıkça $I$ büyür.</li></ul>`),
                        ex(R`$xy$-düzleminde bulunan bir oksijen molekülü (O₂), ortasından dik geçen $z$-ekseni etrafında dönüyor. Her oksijen atomunun kütlesi $2{,}66\times10^{-26}$ kg ve atomlar arası uzaklık $1{,}21\times10^{-10}$ m'dir. (a) Molekülün $z$-eksenine göre eylemsizlik momenti nedir? (b) Açısal hızı $4{,}6\times10^{12}$ rad/s ise dönme kinetik enerjisi nedir?`, [
                            R`(a) Her atom eksenden $d/2$ uzakta: $I = 2m\left(\dfrac d2\right)^2 = \dfrac{md^2}{2} = \dfrac{(2{,}66\times10^{-26})(1{,}21\times10^{-10})^2}{2}$.`,
                            R`$I \approx 1{,}95\times10^{-46}$ kg·m².`,
                            R`(b) $K = \tfrac12I\omega^2 = \tfrac12(1{,}95\times10^{-46})(4{,}6\times10^{12})^2 \approx 2{,}06\times10^{-21}$ J.`,
                        ], R`(a) $1{,}95\times10^{-46}$ kg·m², (b) $2{,}06\times10^{-21}$ J`),
                        ex(R`Dört küçük küre hafif çubukların uçlarına tutturulmuştur: $M$ kütleli ikisi $x$ ekseni üzerinde $x = \pm a$'da, $m$ kütleli ikisi $y$ ekseni üzerinde $y = \pm b$'dedir. Sistem (a) $y$-ekseni, (b) $z$-ekseni etrafında $\omega$ açısal hızıyla döndürülürse eylemsizlik momenti ve dönme kinetik enerjisi nedir?`, [
                            R`(a) $y$ ekseni üzerindeki $m$ kütleleri eksenin üzerindedir ($r = 0$): $I_y = 2Ma^2$, $\;K = \tfrac12(2Ma^2)\omega^2 = Ma^2\omega^2$.`,
                            R`(b) Dört kürenin hepsi $z$-ekseninden uzakta: $I_z = 2Ma^2 + 2mb^2$, $\;K = (Ma^2 + mb^2)\omega^2$.`,
                        ], R`(a) $I_y = 2Ma^2$, $K = Ma^2\omega^2$; $\;$(b) $I_z = 2Ma^2 + 2mb^2$, $K = (Ma^2 + mb^2)\omega^2$`),
                        quiz(R`$I = 2$ kg·m² olan bir tekerlek 3 rad/s ile dönüyor. Dönme kinetik enerjisi kaç J'dür?`, ["9", "6", "18", "3"], 0, R`$\tfrac12\cdot2\cdot9$.`),
                        quiz("Aynı kütleli bir halka ile bir diskten hangisinin (merkez eksenine göre) eylemsizlik momenti daha büyüktür?", ["Halka", "Disk", "Eşittir", "Hıza bağlıdır"], 0, "Halkanın tüm kütlesi eksenden en uzakta (R) toplanmıştır."),
                    ],
                },
                {
                    id: "eylemsizlik-momenti", title: "Eylemsizlik Momenti Hesabı ve Paralel Eksen Teoremi",
                    summary: "I = ∫r²dm; I = I_km + Mh².",
                    blocks: [
                        simple(R`Bir kapıyı menteşeden uzak tutup itmek kolaydır; aynı kapıyı kendi ortasından döndürmek bambaşka bir histir. Eksen değişince eylemsizlik momenti de değişir. Neyse ki her eksen için integrali baştan almak zorunda değiliz: <b>paralel eksen teoremi</b> bunu tek satırda yapar.`),
                        table(R`<table class="mtable"><thead><tr><th>Cisim</th><th>Eksen</th><th>$I$</th></tr></thead><tbody>
                            <tr><td>İnce halka (çember)</td><td>Merkezden, düzleme dik</td><td>$MR^2$</td></tr>
                            <tr><td>İnce halka</td><td>Çapı boyunca</td><td>$\tfrac12MR^2$</td></tr>
                            <tr><td>Dolu disk / silindir</td><td>Simetri ekseni</td><td>$\tfrac12MR^2$</td></tr>
                            <tr><td>İnce çubuk (uzunluk $L$)</td><td>Merkezden, dik</td><td>$\tfrac1{12}ML^2$</td></tr>
                            <tr><td>İnce çubuk</td><td>Bir ucundan, dik</td><td>$\tfrac13ML^2$</td></tr>
                            <tr><td>Dolu küre</td><td>Çapı boyunca</td><td>$\tfrac25MR^2$</td></tr>
                            <tr><td>İnce küresel kabuk</td><td>Çapı boyunca</td><td>$\tfrac23MR^2$</td></tr></tbody></table>`),
                        formula("Paralel eksen teoremi", R`Kütlesi $M$ olan cismin kütle merkezinden geçen eksene göre eylemsizlik momenti $I_{km}$ olsun. Bu eksene paralel ve $h$ kadar uzaktaki bir eksene göre eylemsizlik momenti:
                            $$I = I_{km} + Mh^2$$
                            <b>İspat:</b> $I_P = \displaystyle\int[(x - a)^2 + (y - b)^2]\,dm = \int(x^2 + y^2)\,dm - 2a\int x\,dm - 2b\int y\,dm + (a^2 + b^2)\int dm$. İlk integral $I_{km}$'dir; ikinci ve üçüncü integraller kütle merkezinin koordinatlarına karşılık geldiği için (orijin KM'de) sıfırdır; sonuncusu $Mh^2$'dir.`),
                        widget("inertia", "Eylemsizlik momenti karşılaştırıcı", R`Şekli seç, eksen noktasını (kırmızı halka) KM'den uzaklaştır. Alttaki çubuklar aynı $M$, $R$ ve $h$ için beş cismin $I$ değerini karşılaştırır.`, { shape: 1, M: 2, R: 1, h: 0 }),
                        ex(R`Kütlesi $M$ ve yarıçapı $R$ olan çembersel bir halkanın (a) yüzeyine dik ve merkezinden geçen eksene, (b) çapı boyunca olan eksene göre eylemsizlik momenti nedir?`, [
                            R`(a) Tüm kütle eksenden $R$ uzakta: $I = \displaystyle\int R^2\,dm = MR^2$.`,
                            R`(b) $dm = \lambda R\,d\theta$, eksene uzaklık $y = R\sin\theta$: $\;I = \displaystyle\int_0^{2\pi}R^2\sin^2\theta\,\lambda R\,d\theta = \lambda R^3\pi$.`,
                            R`$\lambda = \dfrac{M}{2\pi R}$ yerine konursa: $I = \dfrac{M}{2\pi R}R^3\pi = \tfrac12MR^2$.`,
                        ], R`(a) $MR^2$, (b) $\tfrac12MR^2$`),
                        ex(R`(a) Kütlesi $M$, uzunluğu $L$ olan çubuğun merkezinden dik geçen eksene göre eylemsizlik momenti nedir? (b) Kütlesi $M$, yarıçapı $R$, yüksekliği $L$ olan dolu silindirin simetri eksenine göre eylemsizlik momenti nedir?`, [
                            R`(a) $dm = \dfrac ML\,dx$: $\;I = \displaystyle\int_{-L/2}^{L/2}x^2\dfrac ML\,dx = \dfrac ML\cdot\dfrac{x^3}{3}\Big|_{-L/2}^{L/2} = \dfrac{ML^2}{12}$.`,
                            R`(b) $r$ yarıçaplı, $dr$ kalınlığında silindirik kabuk: $dm = \rho\,dV = \rho(2\pi rL)\,dr$, $\;\rho = \dfrac{M}{\pi R^2L}$.`,
                            R`$I = \displaystyle\int_0^Rr^2\rho\,2\pi rL\,dr = \dfrac{2M}{R^2}\int_0^Rr^3\,dr = \dfrac{2M}{R^2}\cdot\dfrac{R^4}{4}$.`,
                        ], R`(a) $\tfrac1{12}ML^2$, (b) $\tfrac12MR^2$`),
                        ex(R`Paralel eksen teoremini kullanarak, kütlesi $M$ ve uzunluğu $L$ olan çubuğun (a) sol ucundan, (b) kütle merkezinden $L/4$ uzaktan dik geçen eksene göre eylemsizlik momentini bulunuz.`, [
                            R`(a) $h = L/2$: $\;I = \tfrac1{12}ML^2 + M\left(\dfrac L2\right)^2 = \tfrac13ML^2$.`,
                            R`(b) $h = L/4$: $\;I = \tfrac1{12}ML^2 + M\left(\dfrac L4\right)^2 = \dfrac{4 + 3}{48}ML^2$.`,
                        ], R`(a) $\tfrac13ML^2$, (b) $\tfrac{7}{48}ML^2$`),
                        warn(R`Paralel eksen teoreminde başlangıç noktası mutlaka <b>kütle merkezinden</b> geçen eksen olmalıdır. Uçtan geçen eksenden başka bir eksene geçerken önce KM'ye dönmelisin.`),
                        quiz(R`4 kg'lık, 2 m'lik çubuğun ucundan dik geçen eksene göre $I$ kaç kg·m²'dir?`, ["16/3 ≈ 5,33", "4/3", "16", "2"], 0, R`$\tfrac13\cdot4\cdot4$.`),
                        quiz(R`Kütlesi 2 kg, yarıçapı 0,5 m olan diskin kenarından (eksene paralel) geçen eksene göre $I$ kaç kg·m²'dir?`, ["0,75", "0,25", "0,5", "1"], 0, R`$\tfrac12\cdot2\cdot0{,}25 + 2\cdot0{,}25$.`),
                    ],
                },
            ],
        },

        /* =========================== 10.5 =========================== */
        {
            no: "10.5", title: "Tork", page: 256,
            lessons: [
                {
                    id: "tork", title: "Tork (Dönme Etkisi)",
                    summary: "τ = rF sinφ = rFₜ = r⊥F; saatin tersi pozitif.",
                    blocks: [
                        simple(R`Kapıyı menteşeye yakın yerden itersen zor açılır; kolundan itersen kolay açılır. Dik itersen kolay, kapıya paralel itersen hiç açılmaz. Bir kuvvetin döndürme etkisi hem <b>kuvvete</b>, hem <b>uzaklığa</b>, hem de <b>açıya</b> bağlıdır: buna <b>tork</b> denir.`),
                        def("Torkun kaynağı", R`<ul><li>Katı cisim, O noktasından $r$ kadar uzaktaki P noktasına uygulanan $\vec F$ kuvvetiyle O etrafında rahatça dönebilsin.</li>
                            <li>$\vec F$ radyal ($F_r$) ve teğetsel ($F_t = F\sin\phi$) bileşenlerine ayrılır.</li>
                            <li>Radyal bileşen O'dan geçen doğru boyunca etkidiği için dönmeye katkı yapmaz; <b>sadece teğetsel bileşen döndürür</b>.</li></ul>`),
                        formula("Tork", R`$$\tau = rF_t = rF\sin\phi = r_\perp F$$
                            $r_\perp = r\sin\phi$, kuvvetin etki çizgisinin O noktasına olan dik uzaklığıdır ve <b>kuvvet kolu</b> olarak adlandırılır. Birimi N·m'dir.
                            <ul><li>Kuvvet cismi saat ibrelerinin <b>tersi</b> yönünde döndürüyorsa tork <b>pozitif</b>,</li>
                            <li>saat ibreleri yönünde döndürüyorsa <b>negatif</b> alınır.</li></ul>`),
                        widget("torque", "Anahtarla vida sıkma", R`Kuvvetin büyüklüğünü, uygulama uzaklığını ve açısını değiştir. Turuncu çizgi kuvvet kolunu ($r_\perp$), pembe ok döndüren bileşeni ($F_t$) gösterir. φ = 0° veya 180° olunca tork sıfırdır.`, { F: 20, r: 1.5, phi: 60 }),
                        ex(R`Yarıçapları $R_1 = 1$ m ve $R_2 = 0{,}5$ m olan iki silindir eş eksenli olarak birleştirilmiştir. $R_1$ silindiri üzerine sarılmış ip sağa doğru $F_1 = 5$ N ile (silindiri saat yönünde döndürecek biçimde), $R_2$ silindiri üzerine sarılmış ip aşağı doğru $F_2 = 15$ N ile (saatin tersi yönünde döndürecek biçimde) çekiliyor. $z$-eksenine göre net tork nedir? Silindir hangi yönde döner?`, [
                            R`$\vec\tau = (-R_1F_1 + R_2F_2)\,\hat k = (-1 \times 5 + 0{,}5 \times 15)\,\hat k = (-5 + 7{,}5)\,\hat k$.`,
                            R`$\tau > 0$: silindir $z$-ekseni etrafında saatin tersi yönünde döner.`,
                        ], R`$\vec\tau = 2{,}5\,\hat k$ N·m; saatin tersi yönünde`),
                        tip(R`Tork sorularında önce dönme eksenini seç, sonra her kuvvet için “kuvvet kolu × kuvvet” hesapla ve döndürme yönüne göre işaret ver. Eksenden geçen kuvvetlerin torku sıfırdır.`),
                        quiz(R`3 m'lik bir kola 10 N kuvvet, kolla $30^\circ$ açı yapacak şekilde uygulanıyor. Tork kaç N·m'dir?`, ["15", "30", "26", "10"], 0, R`$3 \cdot 10 \cdot \sin30^\circ$.`),
                        quiz("Kapıyı en kolay açmak için kuvvet nasıl uygulanmalıdır?", ["Menteşeden en uzakta, kapıya dik", "Menteşeye yakın, kapıya dik", "Menteşeden uzakta, kapıya paralel", "Menteşenin üzerine"], 0, R`$r$ ve $\sin\phi$ en büyük.`),
                    ],
                },
            ],
        },

        /* =========================== 10.6 =========================== */
        {
            no: "10.6", title: "Dönmede Newton'un İkinci Yasası", page: 260,
            lessons: [
                {
                    id: "donmede-newton", title: "Net Tork ve Açısal İvme (τ = Iα)",
                    summary: "Ötelenmedeki F = ma'nın dönmedeki karşılığı.",
                    blocks: [
                        simple(R`Kuvvet kütleyi hızlandırır; tork ise eylemsizlik momentini “döndürerek hızlandırır”. Aynı torkla hafif bir bisiklet tekerleği hızla döner, ağır bir değirmen taşı zor döner. Formül tanıdık gelecek: $F = ma$ yerine $\tau = I\alpha$.`),
                        formula("Tek parçacık", R`Kütlesi $m$ olan cisim $r$ uzunluğundaki ağırlıksız çubuğun ucunda; teğetsel kuvvet $F_t$:
                            $$F_t = ma_t \;\Rightarrow\; \tau = F_tr = m(r\alpha)r = (mr^2)\alpha = I\alpha$$`),
                        formula("Katı cisim", R`Cismi $m_1, m_2, \ldots$ kütleli küçük parçalara bölelim. Her biri için $\tau_i = I_i\alpha$ yazılır (tüm parçalar aynı $\alpha$'ya sahiptir):
                            $$\tau_{net} = \tau_1 + \tau_2 + \ldots = (I_1 + I_2 + \ldots)\alpha \;\Rightarrow\; \tau_{net} = I\alpha$$`),
                        widget("wheelMass", "Makaraya sarılı ip", R`Asılı kütle ipi makaradan çözerek düşer. ▶ ile serbest bırak. Makara kütlesini sıfır yap ve sonra büyüt: ivme ve gerilme nasıl değişiyor?`, { m: 2, M: 4, R: 0.3 }),
                        ex(R`Yarıçapı $R$, kütlesi $M$ ve eylemsizlik momenti $I$ olan bir tekerlek, ortasından geçen sürtünmesiz yatay bir aksa bağlıdır. Tekerlek etrafına sarılmış hafif bir ipin ucuna $m$ kütlesi asılmıştır. Sistem serbest bırakıldığında kütlenin çizgisel ivmesini, ipteki gerilmeyi ve tekerleğin açısal ivmesini bulunuz.`, [
                            R`Kütle: $mg - T = ma$. $\quad$ Tekerlek: $TR = I\alpha$, $\;\alpha = \dfrac aR \Rightarrow T = \dfrac{I}{R^2}a$.`,
                            R`Taraf tarafa toplanırsa: $mg = \left(m + \dfrac{I}{R^2}\right)a \Rightarrow a = \dfrac{g}{1 + I/(mR^2)}$.`,
                            R`$T = \dfrac{mg}{1 + mR^2/I}$, $\quad\alpha = \dfrac aR = \dfrac{g}{R + I/(mR)}$.`,
                        ], R`$a = \dfrac{g}{1 + I/mR^2}$, $\;T = \dfrac{mg}{1 + mR^2/I}$, $\;\alpha = \dfrac aR$`),
                        ex(R`Kütleleri $m_1$ ve $m_2$ ($m_1 > m_2$) olan iki blok, hafif iplerle kütlesi $M$, yarıçapı $R$ ve eylemsizlik momenti $I$ olan sürtünmesiz iki özdeş makara üzerinden birbirine bağlanmıştır (iplerde gerilmeler $T_1$, $T_3$, $T_2$). Sistem serbest bırakıldığında blokların ivmesi ne olur?`, [
                            R`Bloklar: $m_1g - T_1 = m_1a$, $\;T_2 - m_2g = m_2a$ $\;\Rightarrow\; T_1 - T_2 = (m_1 - m_2)g - (m_1 + m_2)a$ (Eş-1).`,
                            R`Makaralar: $(T_1 - T_3)R = I\alpha$, $\;(T_3 - T_2)R = I\alpha$ $\;\Rightarrow\; T_1 - T_2 = \dfrac{2I}{R^2}a$ (Eş-2).`,
                        ], R`$a = \dfrac{(m_1 - m_2)g}{m_1 + m_2 + 2I/R^2}$`),
                        ex(R`Kütleleri $m_1 = 2$ kg ve $m_2 = 6$ kg olan iki blok, yarıçapı 0,25 m ve kütlesi 10 kg olan disk şeklindeki makara üzerinden bir iple bağlanmıştır. $m_1$ yatay yüzeyde, $m_2$ ise $30^\circ$'lik eğik düzlem üzerindedir ve aşağı kaymaktadır. Tüm yüzeylerde $\mu_k = 0{,}36$'dır. Blokların ivmesini ve iplerdeki gerilmeleri bulunuz.`, [
                            R`$m_1$: $T_1 - \mu_km_1g = m_1a$. $\quad m_2$: $m_2g\sin\theta - \mu_km_2g\cos\theta - T_2 = m_2a$.`,
                            R`Makara: $(T_2 - T_1)R = I\alpha = \tfrac12MR^2\dfrac aR \Rightarrow T_2 - T_1 = \tfrac12Ma$.`,
                            R`Toplanırsa: $a = \dfrac{m_2\sin\theta - \mu_km_2\cos\theta - \mu_km_1}{m_1 + m_2 + 0{,}5M}g = \dfrac{3 - 1{,}87 - 0{,}72}{13}(9{,}8) \approx 0{,}309$ m/s².`,
                            R`$T_1 = m_1(a + \mu_kg) = 2(0{,}309 + 3{,}53) \approx 7{,}67$ N; $\;T_2 = T_1 + 0{,}5Ma \approx 9{,}22$ N.`,
                        ], R`$a \approx 0{,}309$ m/s², $\;T_1 \approx 7{,}67$ N, $\;T_2 \approx 9{,}22$ N`),
                        warn(R`Kütleli makara varsa makaranın iki yanındaki ip gerilmeleri <b>farklıdır</b>. Fark, makarayı döndüren torku sağlar: $(T_2 - T_1)R = I\alpha$.`),
                        quiz(R`$I = 0{,}5$ kg·m² olan bir tekerleğe 2 N·m net tork uygulanıyor. Açısal ivme kaç rad/s²'dir?`, ["4", "1", "0,25", "2"], 0, R`$\alpha = \tau/I$.`),
                        quiz("Makaranın kütlesi ihmal edilirse iki yanındaki ip gerilmeleri için ne söylenir?", ["Eşittir", "Ağır taraftaki büyüktür", "Hafif taraftaki büyüktür", "İkisi de sıfırdır"], 0, R`$I = 0 \Rightarrow T_2 - T_1 = 0$.`),
                    ],
                },
            ],
        },

        /* =========================== 10.7 =========================== */
        {
            no: "10.7", title: "Dönmede İş, Enerji ve Güç", page: 265,
            lessons: [
                {
                    id: "donmede-is-guc", title: "İş-Dönme Kinetik Enerjisi Teoremi ve Güç",
                    summary: "W = ∫τ dθ = ΔK, P = τω.",
                    blocks: [
                        simple(R`Bölüm 7'de net işin kinetik enerji değişimine eşit olduğunu görmüştük. Dönmede de aynısı geçerlidir: torkun yaptığı iş, dönme kinetik enerjisini artırır. Enerji yöntemi, özellikle hız sorulan dönme problemlerinde en kısa yoldur.`),
                        formula("Torkun işi", R`Cisim $d\theta$ kadar döndüğünde $F$ kuvvetinin işi: $\;dW = F_t\,r\,d\theta = \tau\,d\theta$ (radyal bileşen harekete dik olduğu için iş yapmaz).
                            $$W = \int_{\theta_i}^{\theta_s}\tau\,d\theta\qquad(\text{tork sabitse } W = \tau(\theta_s - \theta_i))$$`),
                        formula("İş-dönme kinetik enerjisi teoremi ve güç", R`$$W = \Delta K = \tfrac12I\omega_s^2 - \tfrac12I\omega_i^2$$
                            $$P = \frac{dW}{dt} = \tau\frac{d\theta}{dt} = \tau\omega\qquad(P = Fv\text{ ile karşılaştırınız})$$`),
                        ex(R`Kütlesi $M$ ve boyu $L$ olan çubuk, bir ucundan geçen eksen etrafında düşey düzlemde dönebilmektedir. Çubuk yatay konumdan serbest bırakılıyor. (a) Bırakıldığı andaki açısal ivmesi, kütle merkezinin ve uç noktasının çizgisel ivmesi nedir? (b) Düşey konuma geldiğinde açısal hızı, kütle merkezinin ve uç noktasının çizgisel hızı nedir?`, [
                            R`(a) $\tau = Mg\dfrac L2 = I\alpha = \tfrac13ML^2\alpha \Rightarrow \alpha = \dfrac{3g}{2L}$; $\;a_{km} = \dfrac L2\alpha = \dfrac{3g}{4}$, $\;a_{uç} = L\alpha = \dfrac{3g}{2}$.`,
                            R`(b) Enerji: KM $L/2$ alçalır: $Mg\dfrac L2 = \tfrac12\left(\tfrac13ML^2\right)\omega^2 \Rightarrow \omega = \sqrt{\dfrac{3g}{L}}$.`,
                            R`$v_{km} = \dfrac L2\omega = \tfrac12\sqrt{3gL}$, $\;v_{uç} = L\omega = \sqrt{3gL}$.`,
                        ], R`(a) $\alpha = \dfrac{3g}{2L}$, $a_{km} = \dfrac{3g}{4}$, $a_{uç} = \dfrac{3g}{2}$; (b) $\omega = \sqrt{3g/L}$, $v_{uç} = \sqrt{3gL}$`),
                        warn(R`Çubuğun ucunun ivmesi $\dfrac32g$'dir: yani <b>serbest düşmeden hızlıdır</b>! Çubuğun ucuna konan bir bozuk para, çubuğun ucunun altında kalır.`),
                        ex(R`Kütleleri $m_1$ ve $m_2$ ($m_2 > m_1$) olan iki blok hafif bir iple, yarıçapı $R$ ve eylemsizlik momenti $I$ olan sürtünmesiz bir makara üzerinden bağlanmış ve durgun hâlden serbest bırakılmıştır. $m_2$ bloğu $h$ kadar alçaldığında hızı ve makaranın açısal hızı ne olur?`, [
                            R`$\Delta K = \tfrac12m_1v^2 + \tfrac12m_2v^2 + \tfrac12I\omega^2$, $\;\omega = v/R$; $\;\Delta U = m_1gh - m_2gh$.`,
                            R`$\Delta K + \Delta U = 0 \Rightarrow \tfrac12\left(m_1 + m_2 + \dfrac{I}{R^2}\right)v^2 = (m_2 - m_1)gh$.`,
                        ], R`$v = \sqrt{\dfrac{2(m_2 - m_1)gh}{m_1 + m_2 + I/R^2}}$, $\;\omega = \dfrac vR$`),
                        ex(R`Kütleleri $M$ ve $m$ olan iki küçük cisim, $L$ uzunluğundaki ağırlıksız çubuğun uçlarına yapıştırılmıştır. Çubuğa dik bir eksene göre eylemsizlik momentinin minimum olduğu noktayı ve bu değeri bulunuz.`, [
                            R`Eksen $M$'den $x$ uzaktaysa: $I = Mx^2 + m(L - x)^2$.`,
                            R`$\dfrac{dI}{dx} = 2Mx - 2m(L - x) = 0 \Rightarrow x = \dfrac{mL}{M + m}$ (kütle merkezi!).`,
                            R`$I_{min} = M\left(\dfrac{mL}{M + m}\right)^2 + m\left(\dfrac{ML}{M + m}\right)^2 = \dfrac{Mm}{M + m}L^2$.`,
                        ], R`$x = \dfrac{mL}{M + m}$ (KM), $\;I_{min} = \dfrac{Mm}{M + m}L^2$`),
                        table(R`<table class="mtable"><thead><tr><th>Ötelenme</th><th>Dönme</th></tr></thead><tbody>
                            <tr><td>$x$, $v$, $a$</td><td>$\theta$, $\omega$, $\alpha$</td></tr>
                            <tr><td>Kütle $m$</td><td>Eylemsizlik momenti $I$</td></tr>
                            <tr><td>$F = ma$</td><td>$\tau = I\alpha$</td></tr>
                            <tr><td>$K = \tfrac12mv^2$</td><td>$K = \tfrac12I\omega^2$</td></tr>
                            <tr><td>$W = \int F\,dx$</td><td>$W = \int\tau\,d\theta$</td></tr>
                            <tr><td>$P = Fv$</td><td>$P = \tau\omega$</td></tr></tbody></table>`),
                        quiz(R`Sabit 10 N·m'lik tork bir çarkı 2 tur döndürüyor. Yapılan iş kaç J'dür?`, ["40π ≈ 126", "20", "10", "20π"], 0, R`$W = \tau\Delta\theta = 10 \cdot 4\pi$.`),
                        quiz(R`Bir motor 50 N·m tork ile 100 rad/s'de dönüyor. Gücü kaç W'tır?`, ["5000", "150", "2", "500"], 0, R`$P = \tau\omega$.`),
                    ],
                },
            ],
        },
    ];

    global.CHAPTERS = global.CHAPTERS || {};
    global.CHAPTERS.donme = {
        no: 10, id: "donme", title: "Dönme",
        intro: "Açısal konum, açısal hız ve ivme, sabit açısal ivmeli dönme, çizgisel ve açısal değişkenler, dönme kinetik enerjisi, eylemsizlik momenti ve paralel eksen teoremi, tork, τ = Iα, dönmede iş ve güç.",
        sections,
    };
})(window);
