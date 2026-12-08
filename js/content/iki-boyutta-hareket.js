/*
 * Bölüm 4 - İki ve Üç Boyutta Hareket (Genel Fizik I Ders Notları, s. 77-103)
 * Konum, hız ve ivme vektörleri, eğik atış, düzgün dairesel hareket, bağıl hareket ve nehir problemleri.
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
        /* =========================== 4.1 =========================== */
        {
            no: "4.1", title: "Konum, Hız ve İvme Vektörleri", page: 78,
            lessons: [
                {
                    id: "konum-hiz-vektoru", title: "Konum, Yer Değiştirme ve Hız Vektörü",
                    summary: "r = xî + yĵ + zk̂, v = dr/dt: her bileşen ayrı ayrı türetilir.",
                    blocks: [
                        simple(R`Bölüm 3'te her şey bir doğru üzerindeydi ve yönü sadece “+” ya da “−” işareti gösteriyordu. Şimdi cisim bir düzlemde ya da uzayda hareket ediyor. İşin güzel yanı: hareketi $x$, $y$ ve $z$ eksenlerine <b>ayrı ayrı</b> bakarak inceleyebiliriz; her eksen kendi Bölüm 3 problemidir!`),
                        def("Konum vektörü", R`Bir parçacığın konum vektörü $\vec r$, koordinat sisteminin merkezinden parçacığın bulunduğu noktaya çizilen vektördür:
                            $$\vec r = x\,\hat i + y\,\hat j + z\,\hat k$$
                            Örneğin $P$ noktasındaki bir cismin konumu $\vec r = -3\,\hat i + 2\,\hat j + 5\,\hat k$ (m) olabilir.`),
                        formula("Yer değiştirme vektörü", R`$\vec r_1$ konumundan $\vec r_2$ konumuna giden bir cismin yer değiştirmesi:
                            $$\Delta\vec r = \vec r_2 - \vec r_1 = (x_2 - x_1)\,\hat i + (y_2 - y_1)\,\hat j + (z_2 - z_1)\,\hat k = \Delta x\,\hat i + \Delta y\,\hat j + \Delta z\,\hat k$$`),
                        formula("Ortalama ve anlık hız", R`$$\vec v_{ort} = \frac{\Delta\vec r}{\Delta t} = \frac{\Delta x}{\Delta t}\,\hat i + \frac{\Delta y}{\Delta t}\,\hat j + \frac{\Delta z}{\Delta t}\,\hat k$$
                            $$\vec v = \lim_{\Delta t\to0}\frac{\Delta\vec r}{\Delta t} = \frac{d\vec r}{dt} = v_x\,\hat i + v_y\,\hat j + v_z\,\hat k,\qquad v_x = \frac{dx}{dt},\; v_y = \frac{dy}{dt},\; v_z = \frac{dz}{dt}$$`),
                        def("Anlık hızın yönü", R`$\Delta t \to 0$ iken:
                            <ol>
                                <li>$\vec r_2$ vektörü $\vec r_1$ üzerine doğru kayar ve $\Delta\vec r \to 0$ olur.</li>
                                <li>$\Delta\vec r / \Delta t$ (yani $\vec v_{ort}$), “1” noktasında yörüngeye çizilen <b>teğet</b> yönüne yaklaşır.</li>
                                <li>Sonuç: <b>anlık hız vektörü her zaman yörüngeye teğettir.</b></li>
                            </ol>`),
                        ex(R`Bir cisim $t_1 = 1$ s'de $\vec r_1 = 2\,\hat i - \hat j$ (m), $t_2 = 3$ s'de $\vec r_2 = 8\,\hat i + 3\,\hat j$ (m) konumundadır. Yer değiştirmeyi ve ortalama hızı bulunuz.`, [
                            R`$\Delta\vec r = (8 - 2)\,\hat i + (3 - (-1))\,\hat j = 6\,\hat i + 4\,\hat j$ m.`,
                            R`$\vec v_{ort} = \dfrac{\Delta\vec r}{\Delta t} = \dfrac{6\,\hat i + 4\,\hat j}{2} = 3\,\hat i + 2\,\hat j$ m/s.`,
                            R`Büyüklüğü: $|\vec v_{ort}| = \sqrt{9 + 4} \approx 3{,}61$ m/s.`,
                        ], R`$\Delta\vec r = 6\,\hat i + 4\,\hat j$ m, $\;\vec v_{ort} = 3\,\hat i + 2\,\hat j$ m/s`),
                        quiz(R`$\vec r(t) = 3t^2\,\hat i + 4t\,\hat j$ (m) ise $t = 1$ s'deki hız vektörü nedir?`, [R`$6\,\hat i + 4\,\hat j$ m/s`, R`$3\,\hat i + 4\,\hat j$ m/s`, R`$6\,\hat i$ m/s`, R`$6t\,\hat i + 4\,\hat j$ m/s`], 0, R`$v_x = 6t = 6$, $\;v_y = 4$.`),
                        quiz("Anlık hız vektörü yörüngeye göre nasıl yönelir?", ["Her zaman yörüngeye teğettir", "Her zaman merkeze doğrudur", "Yörüngeye diktir", "Konum vektörüyle aynı yöndedir"], 0, R`$\Delta t \to 0$ limitinde kiriş teğete dönüşür.`),
                    ],
                },
                {
                    id: "ivme-vektoru", title: "Ortalama ve Anlık İvme Vektörü",
                    summary: "a = dv/dt; ivmenin yörüngeyle özel bir ilişkisi yoktur.",
                    blocks: [
                        simple(R`Hız vektörü iki şekilde değişebilir: <b>büyüklüğü</b> değişebilir (hızlanma/yavaşlama) ya da <b>yönü</b> değişebilir (dönme). İkisinden biri bile olsa ivme vardır. Bu yüzden sabit süratle viraj alan bir araba da ivmelidir!`),
                        formula("Ortalama ve anlık ivme", R`$$\vec a_{ort} = \frac{\vec v_2 - \vec v_1}{t_2 - t_1} = \frac{\Delta\vec v}{\Delta t}$$
                            $$\vec a = \lim_{\Delta t\to0}\frac{\Delta\vec v}{\Delta t} = \frac{d\vec v}{dt} = a_x\,\hat i + a_y\,\hat j + a_z\,\hat k,\qquad a_x = \frac{dv_x}{dt},\; a_y = \frac{dv_y}{dt},\; a_z = \frac{dv_z}{dt}$$`),
                        warn(R`İvme vektörünün, hızdaki gibi, izlenen yörüngeyle <b>özel bir ilişkisi yoktur</b>. Teğet de olabilir, dik de, herhangi bir açıda da.`),
                        formula("Sabit ivmede bileşen denklemleri", R`Her eksen bağımsız olarak Bölüm 3'teki sabit ivme denklemlerine uyar:
                            $$v_x = v_{0x} + a_xt,\quad x = x_0 + v_{0x}t + \tfrac12a_xt^2;\qquad v_y = v_{0y} + a_yt,\quad y = y_0 + v_{0y}t + \tfrac12a_yt^2$$`),
                        ex(R`Bir cisim $t = 0$ anında orijinden, ilk hız bileşenleri $v_{0x} = 20$ m/s ve $v_{0y} = -15$ m/s olacak şekilde harekete başlıyor. $xy$-düzleminde hareket eden cismin ivme bileşenleri $a_x = 4$ m/s² ve $a_y = 0$'dır. (a) Cismin herhangi bir andaki hızını, (b) herhangi bir andaki konumunu bulunuz.`, [
                            R`(a) $v_x = v_{0x} + a_xt = 20 + 4t$ m/s; $\;v_y = v_{0y} + a_yt = -15$ m/s.`,
                            R`$\vec v(t) = (20 + 4t)\,\hat i - 15\,\hat j$ m/s.`,
                            R`(b) $x_0 = y_0 = 0$: $\;x(t) = 20t + \tfrac12(4)t^2 = 20t + 2t^2$; $\;y(t) = -15t$.`,
                            R`$\vec r(t) = (20t + 2t^2)\,\hat i - 15t\,\hat j$ m.`,
                        ], R`$\vec v = (20 + 4t)\,\hat i - 15\,\hat j$ m/s, $\;\vec r = (20t + 2t^2)\,\hat i - 15t\,\hat j$ m`),
                        quiz(R`Yukarıdaki örnekte $t = 5$ s'de hızın büyüklüğü kaçtır?`, ["≈ 42,7 m/s", "40 m/s", "25 m/s", "55 m/s"], 0, R`$v_x = 20 + 4\cdot5 = 40$, $v_y = -15$: $\sqrt{1600 + 225} \approx 42{,}7$ m/s.`),
                        quiz(R`$\vec v(t) = 3t\,\hat i + 2\,\hat j$ (m/s) ise ivme vektörü nedir?`, [R`$3\,\hat i$ m/s²`, R`$3\,\hat i + 2\,\hat j$ m/s²`, R`$2\,\hat j$ m/s²`, R`$0$`], 0, R`$a_x = d(3t)/dt = 3$, $a_y = d(2)/dt = 0$.`),
                    ],
                },
            ],
        },

        /* =========================== 4.2 =========================== */
        {
            no: "4.2", title: "Eğik Atış", page: 84,
            lessons: [
                {
                    id: "egik-atis-denklemleri", title: "Eğik Atış: İki Bağımsız Hareket",
                    summary: "Yatayda sabit hız (aₓ = 0), düşeyde serbest düşme (a_y = −g).",
                    blocks: [
                        simple(R`Bir topu eğik attığında aslında <b>iki hareketi birden</b> izlersin: yatayda top hiç yavaşlamadan ilerler (havayı ihmal edersek kimse onu itmiyor ya da frenlemiyor), düşeyde ise tıpkı yukarı atılan bir taş gibi yükselip düşer. Bu iki hareket <b>birbirinden bağımsızdır</b>; onları birleştiren tek şey <b>zaman</b>dır.`),
                        def("Eğik atış", R`Bir cismin yerçekimi kuvvetinin etkisi altında düşey düzlemdeki hareketi <b>eğik atış</b> olarak adlandırılır. Cisim hareketine $v_0$ ilk hızıyla, yatayla $\theta_0$ açısı yaparak başlar. İlk hızın bileşenleri:
                            $$v_{0x} = v_0\cos\theta_0,\qquad v_{0y} = v_0\sin\theta_0$$
                            Hareket $x$ ve $y$ eksenleri boyunca ayrı ayrı incelenir: $x$ yönündeki ivme <b>sıfır</b>, $y$ yönündeki ivme ise $a_y = -g$'dir.`),
                        formula("Eğik atış denklemleri", R`<b>Yatay hareket</b> ($a_x = 0$, hız değişmez):
                            $$v_x = v_0\cos\theta_0 \quad(\text{Eş-1}),\qquad x - x_0 = (v_0\cos\theta_0)\,t \quad(\text{Eş-2})$$
                            <b>Düşey hareket</b> ($a_y = -g$, serbest düşme):
                            $$v_y = v_0\sin\theta_0 - gt \quad(\text{Eş-3}),\qquad y - y_0 = (v_0\sin\theta_0)\,t - \tfrac12gt^2 \quad(\text{Eş-4})$$
                            Eş-3'ten $t$ çekilip Eş-4'te kullanılırsa: $\;v_y^2 = (v_0\sin\theta_0)^2 - 2g(y - y_0)$.
                            Çoğu problemde hareketin başladığı nokta orijin alınır ($x_0 = y_0 = 0$).`),
                        widget("projectile", "Eğik atış laboratuvarı", R`İlk hızı ve açıyı değiştir, sonra ▶ ile topu uçur. Yeşil ok ($v_x$) hiç değişmezken turuncu ok ($v_y$) tepe noktasında sıfır olur ve sonra aşağı döner.`, { v0: 20, th: 50, h: 0 }),
                        tip(R`Eğik atış problemi çözerken önce bir tablo yap: $x$ ekseni için $v_{0x}$, $a_x = 0$; $y$ ekseni için $v_{0y}$, $a_y = -g$. İki ekseni birbirine bağlayan tek ortak nicelik <b>uçuş süresi $t$</b>'dir. Genellikle $t$'yi düşey hareketten bulup yatay harekette kullanırsın.`, "Çözüm stratejisi"),
                        quiz("Hava direnci yoksa eğik atılan bir cismin tepe noktasındaki hızı için hangisi doğrudur?", [R`Sadece yatay bileşen kalır: $v = v_0\cos\theta_0$`, "Hız sıfırdır", R`Hız $v_0$'a eşittir`, R`Sadece düşey bileşen kalır`], 0, R`Tepede $v_y = 0$ olur, ama $v_x$ hiç değişmez.`),
                        quiz("Eğik atışta ivme nasıldır?", [R`Her an $g$, aşağı doğru`, "Çıkarken yukarı, inerken aşağı", "Tepe noktasında sıfır", "Hareket yönünde"], 0, R`$a_x = 0$, $a_y = -g$: ivme sabittir.`),
                    ],
                },
                {
                    id: "menzil-yukseklik", title: "Yörünge, Menzil ve Maksimum Yükseklik",
                    summary: "y = x·tanθ₀ − g x² / (2v₀²cos²θ₀); R = v₀² sin2θ₀ / g; H = v₀² sin²θ₀ / 2g.",
                    blocks: [
                        simple(R`Eğik atılan top bir <b>parabol</b> çizer. Topun ne kadar uzağa (menzil) ve ne kadar yükseğe gideceği sadece ilk hıza ve açıya bağlıdır. Hortumla bahçe sularken fark etmişsindir: suyu en uzağa göndermek için hortumu ne çok dik ne çok yatay, yaklaşık <b>45°</b> tutarsın.`),
                        formula("Yörünge denklemi", R`Eş-2'den $t = \dfrac{x}{v_0\cos\theta_0}$ çekilip Eş-4'te kullanılırsa ($x_0 = y_0 = 0$):
                            $$y = (\tan\theta_0)\,x - \frac{g}{2(v_0\cos\theta_0)^2}\,x^2$$
                            Bu denklem $y = ax + bx^2$ formundadır ve bir <b>parabol</b> tanımlar.`),
                        formula("Yatay menzil (R)", R`Cismin harekete başladığı nokta ile yere düştüğü nokta aynı yükseklikteyse ($y = y_0$), yatayda alınan yol <b>menzil</b>dir. Eş-4'ten:
                            $$0 = (v_0\sin\theta_0)t - \tfrac12gt^2 \;\Rightarrow\; t_{uçuş} = \frac{2v_0\sin\theta_0}{g}$$
                            Bu süre Eş-2'de yerine konursa: $\;R = v_0\cos\theta_0 \cdot \dfrac{2v_0\sin\theta_0}{g}$
                            $$R = \frac{v_0^2\sin 2\theta_0}{g},\qquad \theta_0 = 45^\circ \Rightarrow R_{max} = \frac{v_0^2}{g}$$`),
                        formula("Maksimum yükseklik (H)", R`Tepe noktası $A$'da $v_y = 0$: $\;v_0\sin\theta_0 - gt_A = 0 \Rightarrow t_A = \dfrac{v_0\sin\theta_0}{g}$ (uçuş süresinin yarısı).
                            $$H = (v_0\sin\theta_0)t_A - \tfrac12gt_A^2 \;\Rightarrow\; H = \frac{v_0^2\sin^2\theta_0}{2g}$$`),
                        widget("projectile", "Menzil avı", R`Yükseklik 0 iken açıyı 45°'ye getir: menzil en büyük olur. 30° ve 60° gibi <b>tümler</b> açıların aynı menzili verdiğini dene; ama yükseklikleri farklıdır.`, { v0: 20, th: 30, h: 0 }),
                        ex(R`Bir top yatayla $30^\circ$ açı yapacak şekilde $v_0 = 20$ m/s hızla yerden atılıyor ($g = 9{,}8$ m/s²). Uçuş süresini, menzili ve maksimum yüksekliği bulunuz.`, [
                            R`$v_{0x} = 20\cos30^\circ = 17{,}3$ m/s, $\;v_{0y} = 20\sin30^\circ = 10$ m/s.`,
                            R`$t_{uçuş} = \dfrac{2v_{0y}}{g} = \dfrac{20}{9{,}8} \approx 2{,}04$ s.`,
                            R`$R = \dfrac{v_0^2\sin60^\circ}{g} = \dfrac{400 \times 0{,}866}{9{,}8} \approx 35{,}3$ m.`,
                            R`$H = \dfrac{v_{0y}^2}{2g} = \dfrac{100}{19{,}6} \approx 5{,}1$ m.`,
                        ], R`$t \approx 2{,}04$ s, $\;R \approx 35{,}3$ m, $\;H \approx 5{,}1$ m`),
                        warn(R`$R = \dfrac{v_0^2\sin2\theta_0}{g}$ formülü <b>sadece</b> cisim atıldığı yükseklikle aynı seviyeye düşüyorsa geçerlidir. Bir binanın tepesinden atılan cisim için Eş-1–Eş-4 ile baştan çözmelisin.`),
                        quiz("Aynı ilk hızla atılan iki cisimden biri 25°, diğeri 65° ile atılıyor. Menzilleri için ne söylenebilir?", ["Eşittir", "25° olanınki büyüktür", "65° olanınki büyüktür", "Karşılaştırılamaz"], 0, R`$\sin50^\circ = \sin130^\circ$: tümler açılar ($25 + 65 = 90$) aynı menzili verir.`),
                        quiz(R`İlk hız iki katına çıkarılırsa menzil kaç katına çıkar?`, ["4", "2", "√2", "8"], 0, R`$R \propto v_0^2$.`),
                    ],
                },
                {
                    id: "egik-atis-ornekler", title: "Eğik Atış Örnekleri: Bina, Uçak, Kayakçı",
                    summary: "Yüksekten yapılan atışlarda t'yi düşey denklemden bul.",
                    blocks: [
                        simple(R`Gerçek problemlerde cisim genelde atıldığı seviyeye düşmez: binanın tepesinden atılır, uçaktan bırakılır, rampaya iner. Hazır menzil formülü işe yaramaz, ama dört temel denklem hep çalışır.`),
                        ex(R`Bir taş, yüksekliği 45 m olan bir binanın tepesinden yatayla $30^\circ$ açı yapacak şekilde $v_0 = 20$ m/s'lik ilk hızla fırlatılıyor. (a) Taş ne kadar sürede yere düşer? (b) Taş atıldığı noktadan yatayda ne kadar uzakta yere düşer? (c) Taş yere hangi hızla çarpar? ($g = 9{,}8$ m/s²)`, [
                            R`(a) $y - y_0 = (v_0\sin\theta_0)t - \tfrac12gt^2$: $\;-45 = (20\sin30^\circ)t - 4{,}9t^2 \Rightarrow 4{,}9t^2 - 10t - 45 = 0$.`,
                            R`$t = \dfrac{10 + \sqrt{100 + 882}}{9{,}8} \approx 4{,}22$ s.`,
                            R`(b) $x - x_0 = (v_0\cos\theta_0)t = (20\cos30^\circ)(4{,}22) \approx 73$ m.`,
                            R`(c) $v_x = 20\cos30^\circ = 17{,}3$ m/s; $\;v_y = 20\sin30^\circ - 9{,}8(4{,}22) = -31{,}4$ m/s.`,
                            R`$\vec v = 17{,}3\,\hat i - 31{,}4\,\hat j$ m/s, $\;|\vec v| = \sqrt{17{,}3^2 + 31{,}4^2} \approx 35{,}9$ m/s.`,
                        ], R`(a) $4{,}22$ s, (b) $73$ m, (c) $\vec v = 17{,}3\,\hat i - 31{,}4\,\hat j$ m/s`),
                        widget("projectile", "Binadan atış", R`Yukarıdaki örnek: 45 m yükseklikten 20 m/s ve 30° ile atış. Zamanı sona getirip sonuçları karşılaştır.`, { v0: 20, th: 30, h: 45 }),
                        ex(R`Bir kurtarma uçağı yerden 100 m yükseklikte, 40 m/s yatay hızla giderken mahsur kalmış bir gruba yardım paketi ulaştırmak istiyor. (a) Paketin yere düşmesi için geçen süre nedir? (b) Paket hangi yatay uzaklıktan bırakılmalıdır? (c) Paket yere hangi hızla çarpar?`, [
                            R`Paketin ilk hızı uçağınkiyle aynıdır: $v_{0x} = 40$ m/s, $\;v_{0y} = 0$.`,
                            R`(a) $-100 = -\tfrac12(9{,}8)t^2 \Rightarrow t = \sqrt{\dfrac{200}{9{,}8}} \approx 4{,}52$ s.`,
                            R`(b) $x = v_{0x}t = 40 \times 4{,}52 \approx 181$ m.`,
                            R`(c) $v_x = 40$ m/s, $\;v_y = -9{,}8 \times 4{,}52 = -44{,}3$ m/s $\Rightarrow \vec v = 40\,\hat i - 44{,}3\,\hat j$ m/s.`,
                        ], R`(a) $4{,}52$ s, (b) $181$ m, (c) $\vec v = 40\,\hat i - 44{,}3\,\hat j$ m/s`),
                        widget("projectile", "Uçaktan bırakılan paket", R`Yatay atış: açı $0^\circ$. Uçak hızını değiştir: düşme süresi değişmiyor, sadece yatay uzaklık değişiyor!`, { v0: 40, th: 0, h: 100 }),
                        ex(R`Bir kayakçı 25 m/s'lik yatay bir hızla atlayış yapıyor ve eğim açısı $35^\circ$ olan rampanın alt ucuna düşüyor. (a) Kayakçı ne kadar süre havada kalır? (b) Rampanın uzunluğu $d$ nedir? (c) Kayakçı rampaya hangi hızla çarpar?`, [
                            R`Düşme noktası: $x = d\cos35^\circ$, $\;y = -d\sin35^\circ$. Ayrıca $x = 25t$ ve $y = -4{,}9t^2$.`,
                            R`(a) $\dfrac{y}{x} = -\tan35^\circ$: $\;\dfrac{-4{,}9t^2}{25t} = -\tan35^\circ \Rightarrow t = \dfrac{25\tan35^\circ}{4{,}9} \approx 3{,}57$ s.`,
                            R`(b) $d = \dfrac{25t}{\cos35^\circ} = \dfrac{25 \times 3{,}57}{0{,}819} \approx 109$ m.`,
                            R`(c) $v_x = 25$ m/s, $\;v_y = -9{,}8 \times 3{,}57 \approx -35$ m/s $\Rightarrow \vec v = 25\,\hat i - 35\,\hat j$ m/s.`,
                        ], R`(a) $3{,}57$ s, (b) $109$ m, (c) $\vec v = 25\,\hat i - 35\,\hat j$ m/s`),
                        quiz("Aynı yükseklikten biri serbest bırakılan, diğeri yatay atılan iki top için hangisi doğrudur?", ["Yere aynı anda düşerler", "Yatay atılan önce düşer", "Serbest bırakılan önce düşer", "Atış hızına bağlıdır"], 0, R`Düşey hareketleri aynı: $v_{0y} = 0$, $a_y = -g$.`),
                        quiz(R`80 m yükseklikten 15 m/s ile yatay atılan bir taş kaç metre ileriye düşer? ($g = 10$ m/s²)`, ["60 m", "120 m", "80 m", "45 m"], 0, R`$t = \sqrt{2 \cdot 80 / 10} = 4$ s, $\;x = 15 \cdot 4$.`),
                    ],
                },
            ],
        },

        /* =========================== 4.3 =========================== */
        {
            no: "4.3", title: "Düzgün Dairesel Hareket", page: 92,
            lessons: [
                {
                    id: "duzgun-dairesel-hareket", title: "Düzgün Dairesel Hareket ve Merkezcil İvme",
                    summary: "a = v²/r, hep merkeze doğru; T = 2πr/v.",
                    blocks: [
                        simple(R`Bir ipin ucundaki taşı başının üzerinde sabit hızla döndürdüğünü düşün. Taşın sürati değişmiyor, ama yönü <b>her an</b> değişiyor. İpi bırakırsan taş teğet doğrultuda uçar gider. İp taşı sürekli merkeze doğru “çekerek” yönünü değiştirir: işte bu, <b>merkezcil ivme</b>dir.`),
                        def("Düzgün dairesel hareket", R`Yarıçapı $r$ olan çembersel bir yörüngede <b>sabit $v$ süratiyle</b> hareket eden cisim düzgün dairesel hareket yapıyor denir. Yörüngenin her noktasında hızın büyüklüğü aynı, fakat yönü farklıdır.
                            Cisim bir tam turu bir <b>periyotluk</b> sürede ($T$) alır:
                            $$T = \frac{2\pi r}{v}$$`),
                        formula("Merkezcil ivme", R`Hızın (yönünün) değişmesi ivmenin sıfır olmadığı anlamına gelir. Düzgün dairesel harekette ivme:
                            <ol><li>Çemberin her noktasında çemberin merkezi $C$'ye doğrudur; bu yüzden <b>merkezcil ivme</b> denir.</li>
                            <li>Büyüklüğü: $$a = \frac{v^2}{r}$$</li></ol>`),
                        def("Türetme (ders notundaki yol)", R`$P$ noktasında $x_P = r\cos\theta$, $y_P = r\sin\theta$ ve hız $\vec v = -v\sin\theta\,\hat i + v\cos\theta\,\hat j = -\dfrac{v\,y_P}{r}\,\hat i + \dfrac{v\,x_P}{r}\,\hat j$'dir. Türev alınırsa ($dy_P/dt = v_y$, $dx_P/dt = v_x$):
                            $$\vec a = \frac{d\vec v}{dt} = -\frac{v^2}{r}\cos\theta\,\hat i - \frac{v^2}{r}\sin\theta\,\hat j,\qquad a = \sqrt{a_x^2 + a_y^2} = \frac{v^2}{r}$$
                            $\tan\phi = \dfrac{a_y}{a_x} = \tan\theta$ olduğundan $\vec a$, $\vec r$'nin tam tersi yönde, yani merkeze doğrudur.`),
                        widget("circular", "Dönen cisim", R`▶ ile cismi döndür. Yeşil ok (hız) hep teğet, turuncu ok (ivme) hep merkeze doğru. Sürati iki katına çıkarınca ivmenin dört katına çıktığını gör.`, { r: 2, v: 3 }),
                        ex(R`Bir taş, $0{,}5$ m uzunluğundaki bir ipin ucuna bağlanmış ve düşey düzlemde çembersel bir yörünge üzerinde salınım yapmaktadır. İp düşeyle $20^\circ$'lik açı yaptığında taşın hızı $1{,}5$ m/s'dir. (a) Bu anda radyal ve teğetsel ivme nedir? (b) Net ivmenin büyüklüğünü ve yönünü bulunuz.`, [
                            R`(a) Radyal (merkezcil): $a_r = \dfrac{v^2}{r} = \dfrac{1{,}5^2}{0{,}5} = 4{,}50$ m/s².`,
                            R`Teğetsel: yerçekiminin teğet bileşeninden: $a_t = g\sin\theta = 9{,}8\sin20^\circ \approx 3{,}35$ m/s².`,
                            R`(b) $a = \sqrt{a_r^2 + a_t^2} = \sqrt{4{,}50^2 + 3{,}35^2} \approx 5{,}61$ m/s².`,
                            R`İp doğrultusuyla açı: $\phi = \tan^{-1}\dfrac{3{,}35}{4{,}50} \approx 36{,}7^\circ$.`,
                        ], R`$a_r = 4{,}50$ m/s², $a_t = 3{,}35$ m/s², $a \approx 5{,}61$ m/s², $\phi \approx 36{,}7^\circ$`),
                        tip(R`Sürat de değişiyorsa (salınan taş gibi) ivmenin iki bileşeni olur: süratin değişimini veren <b>teğetsel</b> $a_t$ ve yönün değişimini veren <b>radyal</b> $a_r = v^2/r$. Toplam ivme $a = \sqrt{a_r^2 + a_t^2}$'dir.`, "Düzgün olmayan dairesel hareket"),
                        quiz(R`$r = 4$ m yarıçaplı çemberde $v = 6$ m/s ile dönen cismin merkezcil ivmesi kaçtır?`, ["9 m/s²", "1,5 m/s²", "24 m/s²", "36 m/s²"], 0, R`$a = 36/4$.`),
                        quiz("Düzgün dairesel hareket yapan bir cisim için hangisi yanlıştır?", ["İvmesi sıfırdır", "Sürati sabittir", "Hızının yönü sürekli değişir", "İvmesi merkeze doğrudur"], 0, R`Yön değiştiği için ivme vardır: $a = v^2/r$.`),
                    ],
                },
            ],
        },

        /* =========================== 4.4 =========================== */
        {
            no: "4.4", title: "Bağıl Hareket", page: 95,
            lessons: [
                {
                    id: "bagil-hareket", title: "Bir ve İki Boyutta Bağıl Hareket",
                    summary: "v_PA = v_PB + v_BA; v_bağıl = v_bakılan − v_bakan.",
                    blocks: [
                        simple(R`Otobüste oturan arkadaşın sana göre <b>duruyor</b>, ama durakta bekleyen birine göre saatte 50 km gidiyor. Hız, <b>kime göre</b> ölçüldüğüne bağlıdır. Bağıl hareket, farklı gözlemcilerin ölçtüğü hızları birbirine bağlar.`),
                        formula("Bir boyutta bağıl hareket", R`$B$ gözlemcisi, durgun $A$ gözlemcisine göre sabit $v_{BA}$ hızıyla hareket etsin. $P$ cisminin konumu $A$'ya göre $x_{PA}$, $B$'ye göre $x_{PB}$, $B$'nin konumu $A$'ya göre $x_{BA}$ ise:
                            $$x_{PA} = x_{PB} + x_{BA} \;\xrightarrow{d/dt}\; v_{PA} = v_{PB} + v_{BA}$$
                            $v_{BA}$ sabit olduğundan $\dfrac{dv_{BA}}{dt} = 0 \Rightarrow a_{PA} = a_{PB}$.`),
                        formula("İki boyutta bağıl hareket", R`$$\vec r_{PA} = \vec r_{PB} + \vec r_{BA} \;\Rightarrow\; \vec v_{PA} = \vec v_{PB} + \vec v_{BA} \;\Rightarrow\; \vec a_{PA} = \vec a_{PB}$$`),
                        tip(R`<b>A ve B gözlemcileri P cisminin hızını farklı ölçerler, fakat ivmesini aynı ölçerler</b> (birbirlerine göre sabit hızla hareket ediyorlarsa).`, "Önemli not"),
                        def("Pratik kural: bakan ve bakılan", R`$$\vec v_{bağıl} = \vec v_{bakılan} - \vec v_{bakan}$$
                            Hızların başlangıç noktalarını birleştir; <b>bakandan bakılana</b> doğru bir vektör çiz. Çizdiğin bu vektör bağıl hızdır.`),
                        ex(R`Bir dörtyol kavşağına aynı $v$ süratiyle dört araç geliyor: $K$ kuzeye, $M$ güneye, $L$ doğuya gidiyor. (a) $K$'dan bakan $L$'yi nasıl görür? (b) $M$'den bakan $K$'yı nasıl görür? (Doğu $+\hat i$, kuzey $+\hat j$)`, [
                            R`$\vec v_K = v\,\hat j$, $\;\vec v_M = -v\,\hat j$, $\;\vec v_L = v\,\hat i$.`,
                            R`(a) $\vec v_{LK} = \vec v_L - \vec v_K = v\,\hat i - v\,\hat j$ $\Rightarrow$ $|\vec v_{LK}| = \sqrt2\,v$ (güneydoğuya).`,
                            R`(b) $\vec v_{KM} = \vec v_K - \vec v_M = v\,\hat j - (-v\,\hat j) = 2v\,\hat j$ $\Rightarrow$ kuzeye $2v$.`,
                        ], R`(a) $\sqrt2\,v$, güneydoğuya; $\;$(b) $2v$, kuzeye`),
                        ex(R`Doğuya doğru $v$ hızıyla giden bir aracın içindeki yolcu, yere düşen yağmur damlasını güneye doğru $v$ hızıyla gidiyormuş gibi görüyor. Yağmur damlasının yere göre hızı nedir? (Doğu $+\hat i$, kuzey $+\hat j$; damlanın düşey hareketini bu düzlemsel görünümde ihmal ediyoruz.)`, [
                            R`$\vec v_{\text{araç-yer}} = v\,\hat i$, $\;\vec v_{\text{damla-araç}} = -v\,\hat j$.`,
                            R`$\vec v_{\text{damla-yer}} = \vec v_{\text{damla-araç}} + \vec v_{\text{araç-yer}} = v\,\hat i - v\,\hat j$.`,
                            R`$|\vec v_{\text{damla-yer}}| = \sqrt{v^2 + v^2} = \sqrt2\,v$; $\;\theta = \tan^{-1}(-v/v) = -45^\circ$ (güneydoğu).`,
                        ], R`$\vec v_{\text{damla-yer}} = \sqrt2\,v$, güneydoğu yönünde`),
                        ex(R`Doğuya doğru giden $X$ aracındaki gözlemci, $Y$ aracını doğuya, $Z$ aracını batıya doğru gidiyormuş gibi görüyor. $Y$ ve $Z$'nin hareketleri hakkında ne söylenebilir?`, [
                            R`$\vec v_{YX} = \vec v_Y - \vec v_X$ doğuya ise $v_Y > v_X$ ve $Y$ kesinlikle doğuya gidiyordur.`,
                            R`$\vec v_{ZX} = \vec v_Z - \vec v_X$ batıya ise $v_Z < v_X$ demektir. Bu üç durumla mümkündür: $Z$, $X$'ten yavaş doğuya gidiyor olabilir; $Z$ duruyor olabilir; ya da $Z$ batıya gidiyor olabilir.`,
                        ], R`$Y$: doğuya, $X$'ten hızlı. $Z$: kesin bir şey söylenemez (yavaş doğuya / durgun / batıya).`),
                        quiz("Aynı yönde 80 km/sa ve 60 km/sa ile giden iki araçtan yavaş olanın sürücüsü hızlıyı nasıl görür?", ["İleri doğru 20 km/sa", "İleri doğru 140 km/sa", "Geri doğru 20 km/sa", "Duruyor"], 0, R`$v_{bağıl} = 80 - 60$.`),
                        quiz("Birbirine göre sabit hızla hareket eden iki gözlemci bir cismin hangi niceliğini aynı ölçer?", ["İvmesini", "Hızını", "Konumunu", "Yer değiştirmesini"], 0, R`$\vec a_{PA} = \vec a_{PB}$.`),
                    ],
                },
                {
                    id: "nehir-problemleri", title: "Nehir Problemleri",
                    summary: "v_kayık-yer = v_kayık-su + v_su; her hız kendi yolunu alır.",
                    blocks: [
                        simple(R`Akan bir nehirde kayığın burnunu tam karşıya çevirsen bile akıntı seni aşağıya sürükler. Kayığın kıyıdan izlenen gerçek hızı, <b>kendi kürek hızı</b> ile <b>akıntının hızının</b> vektörel toplamıdır.`),
                        def("Üç hız", R`<ol>
                                <li><b>Suya göre hız:</b> su durgunken yüzücünün veya kayığın sahip olduğu hızdır ($\vec v_{\text{kayık-su}}$).</li>
                                <li><b>Kayığa göre hız:</b> kayık durgunken kayığın içindeki hareketlinin hızıdır.</li>
                                <li><b>Yere göre hız:</b> suya göre hız ile akıntı hızının vektörel bileşkesidir; yerde duran bir gözlemciye göre hızdır: $\vec v_{\text{kayık-yer}} = \vec v_{\text{kayık-su}} + \vec v_{\text{su-yer}}$.</li>
                            </ol>
                            <b>Not:</b> Nehir problemlerinde yere göre hız ile işlem yapılır.`),
                        formula("İki boyutta nehir: her hız kendi yolunu alır", R`Kayık $K$'dan çıkıp karşı kıyıda $M$'ye varsın ($L$, $K$'nın tam karşısı):
                            $$KL = v_{\text{kayık-su}}\,t,\qquad LM = v_{su}\,t,\qquad KM = v_{\text{kayık-yer}}\,t$$
                            Kayık karşı kıyıya her zaman <b>yere göre hızı doğrultusunda</b> çıkar.`),
                        widget("river", "Nehirde kayık", R`Burun açısını değiştir. Açı 0 iken kayık en kısa sürede karşıya geçer ama aşağıya sürüklenir; burnu akıntıya karşı çevirince tam karşıya varabilirsin, ama geçiş uzar.`, { d: 3, vs: 5, vk: 10, al: 0 }),
                        ex(R`Genişliği 3 km olan ve doğu yönünde 5 km/sa düzgün hızla akan bir nehirde, kayıkçı rotasını tam olarak kuzeye yönlendirmiş ve suya göre 10 km/sa hızla ilerlemektedir. (a) Karadaki bir gözlemciye göre kayıkçının hızını bulunuz. (b) Kayıkçı ne kadar sürede karşı kıyıya ulaşır? (c) Tam karşıdaki bir noktaya ulaşması için rotası ne olmalıdır?`, [
                            R`(a) $\vec v_{KY} = \vec v_{KN} + \vec v_{NY} = 10\,\hat j + 5\,\hat i$ km/sa; $\;|\vec v_{KY}| = \sqrt{10^2 + 5^2} \approx 11{,}2$ km/sa.`,
                            R`Yönü: $\theta = \tan^{-1}\dfrac{5}{10} \approx 26{,}6^\circ$ (kuzeyden doğuya).`,
                            R`(b) Karşıya geçişi sadece kuzey bileşeni sağlar: $t = \dfrac{d}{v_{KN}} = \dfrac{3}{10} = 0{,}3$ sa $= 18$ dk.`,
                            R`(c) Yere göre hız tam kuzeye olmalı: $\vec v_{KN}$'nin doğu bileşeni akıntıyı sıfırlamalı: $\sin\theta = \dfrac{5}{10} \Rightarrow \theta = 30^\circ$ (kuzeyden batıya).`,
                            R`Bu durumda $v_{KY} = \sqrt{10^2 - 5^2} \approx 8{,}66$ km/sa.`,
                        ], R`(a) $11{,}2$ km/sa, $26{,}6^\circ$; (b) $18$ dk; (c) kuzeyden $30^\circ$ batıya`),
                        widget("river", "Tam karşıya geç", R`(c) şıkkı: burun açısını $30^\circ$'ye getir; pembe ok (yere göre hız) tam karşıyı göstersin.`, { d: 3, vs: 5, vk: 10, al: 30 }),
                        ex(R`Akıntı hızının 5 m/s olduğu bir nehirde bir kayık, $K$ noktasından $L$ noktasına (akıntı yönünde) suya göre sabit hızla 10 s'de gidiyor ve 20 s'de geri dönüyor. $K$–$L$ uzaklığı kaç m'dir?`, [
                            R`Giderken yere göre hız $v + 5$, dönerken $v - 5$ (akıntıya karşı).`,
                            R`$KL = LK$: $\;(v + 5)\cdot10 = (v - 5)\cdot20 \Rightarrow 10v + 50 = 20v - 100 \Rightarrow v = 15$ m/s.`,
                            R`$KL = (15 + 5)\cdot10 = 200$ m.`,
                        ], R`$KL = 200$ m`),
                        quiz("Kayık burnunu tam karşı kıyıya çevirirse, akıntı hızı artarsa karşıya geçiş süresi nasıl değişir?", ["Değişmez", "Artar", "Azalır", "Sıfır olur"], 0, R`Süre $t = d / v_{\text{kayık-su}}$; akıntı sadece sürüklenme miktarını değiştirir.`),
                        quiz(R`Suya göre hızı 4 m/s olan bir yüzücü, akıntı hızı 3 m/s olan nehirde burnunu karşıya tutuyor. Yere göre hızı kaçtır?`, ["5 m/s", "7 m/s", "1 m/s", "4 m/s"], 0, R`$\sqrt{4^2 + 3^2}$.`),
                    ],
                },
            ],
        },
    ];

    global.CHAPTERS = global.CHAPTERS || {};
    global.CHAPTERS["iki-boyutta-hareket"] = {
        no: 4, id: "iki-boyutta-hareket", title: "İki ve Üç Boyutta Hareket",
        intro: "Konum, hız ve ivme vektörleri, eğik atış (yörünge, menzil, maksimum yükseklik), düzgün dairesel hareket ve merkezcil ivme, bağıl hareket ve nehir problemleri.",
        sections,
    };
})(window);
