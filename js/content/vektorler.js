/*
 * Bölüm 2 - Vektörler (Genel Fizik I Ders Notları, s. 17-48)
 * Skaler/vektör, geometrik toplama-çıkarma, bileşenler, birim vektörler, skaler ve vektörel çarpım.
 */
(function (global) {
    "use strict";

    const R = String.raw;
    const I = R`\hat{\imath}`, J = R`\hat{\jmath}`, K = R`\hat{k}`;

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
        /* =========================== 2.1 =========================== */
        {
            no: "2.1", title: "Skaler ve Vektörel Nicelikler", page: 17,
            lessons: [
                {
                    id: "skaler-vektor", title: "Skaler mi, Vektör mü?",
                    summary: "Sadece büyüklük mü yeter, yoksa yön de mi gerekir?",
                    blocks: [
                        simple(R`“Oda 22 derece” dediğinde her şey anlaşılır; bir <b>sayı + birim</b> yeter. Ama “5 km yürüdüm” dediğinde nereye vardığını bilemeyiz: <b>hangi yöne</b>? Sadece sayıyla anlatılan niceliklere <b>skaler</b>, yönü de söylemek gereken niceliklere <b>vektörel</b> nicelik denir.`),
                        def("Skaler ve vektörel nicelik", R`<ul>
                            <li><b>Skaler nicelik:</b> sadece büyüklüğü ile tanımlanır. Örnek: sıcaklık, kütle, enerji, zaman, hacim.</li>
                            <li><b>Vektörel nicelik:</b> büyüklüğün yanında <b>yön</b> bilgisi de içerir. Örnek: yer değiştirme, hız, ivme, kuvvet.</li>
                        </ul>`),
                        table(R`<table class="mtable"><thead><tr><th>Skaler</th><th>Vektörel</th></tr></thead><tbody>
                            <tr><td>Kütle ($m$)</td><td>Kuvvet ($\vec F$)</td></tr>
                            <tr><td>Sıcaklık ($T$)</td><td>Yer değiştirme ($\vec d$)</td></tr>
                            <tr><td>Enerji ($E$)</td><td>Hız ($\vec v$)</td></tr>
                            <tr><td>Zaman ($t$)</td><td>İvme ($\vec a$)</td></tr></tbody></table>`),
                        def("Bir vektörün üç elemanı", R`<ul>
                            <li><b>Uygulama (başlangıç) noktası:</b> vektörel büyüklüğün uygulandığı nokta ($O$).</li>
                            <li><b>Yönü:</b> doğru parçasının ucuna konan okun gösterdiği yön.</li>
                            <li><b>Büyüklüğü:</b> vektörün sayısal değeri, okun uzunluğu: $|\vec a| = a$.</li>
                        </ul>`),
                        p(R`Kitaplarda vektörler iki şekilde gösterilir: niceliğin üzerine ok çizilir ($\vec a$) ya da nicelik <b>koyu</b> yazılır ($\mathbf a$). Büyüklük ise $|\vec a|$ ya da kısaca $a$ ile gösterilir.`),
                        tip(R`$A$ noktasından $B$ noktasına giden bir cismin <b>yer değiştirme vektörü</b>, $A$'dan $B$'ye çizilen bir oktur. Okun uzunluğu yer değiştirmenin büyüklüğüyle, okun yönü ise yer değiştirmenin yönüyle ilgilidir. Arada izlenen yol önemli değildir!`),
                        quiz("Aşağıdakilerden hangisi vektörel bir niceliktir?", ["Kuvvet", "Kütle", "Sıcaklık", "Enerji"], 0, R`Kuvvetin bir yönü vardır (itme/çekme yönü). Diğerleri sadece sayı ile anlatılır.`),
                        quiz("Aşağıdakilerden hangisi skaler bir niceliktir?", ["Zaman", "Hız", "İvme", "Yer değiştirme"], 0, R`“3 saniye” demek yeterlidir; zamanın yönü yoktur.`),
                    ],
                },
                {
                    id: "vektor-esitligi", title: "Eşitlik, Taşıma ve Negatif Vektör",
                    summary: "Vektörler kaydırılabilir; negatifi ters yönü gösterir.",
                    blocks: [
                        simple(R`Bir vektör <b>“nerede durduğu”</b> ile değil, <b>boyu ve yönü</b> ile tanımlanır. Bu yüzden bir oku büyüklüğünü ve yönünü bozmadan istediğin yere kaydırabilirsin; hâlâ aynı vektördür.`),
                        def("Vektörlerin eşitliği", R`Büyüklükleri ve yönleri aynı olan iki vektör <b>eşittir</b>. Şekilde $A$'dan $B$'ye, $A'$'den $B'$'ne ve $A''$'nden $B''$'ne çizilen oklar aynı $\vec a$ vektörüdür.`),
                        def("Vektörün taşınması", R`Vektörler, büyüklükleri ve doğrultuları değiştirilmeden istenildiği gibi kaydırılabilir. Toplama yaparken okları <b>uç uca</b> getirmek bu sayede mümkündür.`),
                        def("Bir vektörün negatifi", R`$-\vec b$ vektörü, $\vec b$ ile <b>aynı büyüklükte</b> fakat <b>ters yöndedir</b>:
                            $$|-\vec b| = |\vec b|, \qquad \vec b + (-\vec b) = \vec 0$$`),
                        widget("vecScale", "Negatif vektör", R`Skaleri $s = -1$ yap: pembe ok, mavinin <b>negatifi</b> olur. Boyu aynı, yönü ters.`, { A: [3, 2], s: -1 }),
                        table(R`<table class="mtable"><thead><tr><th>Vektör işlemleri</th><th>Not</th></tr></thead><tbody>
                            <tr><td>Toplama, çıkarma</td><td>Geometrik (uç uca) ya da bileşenlerle</td></tr>
                            <tr><td>Bileşenlere ayırma</td><td>Büyüklük ve eksenle yapılan açı buradan bulunur</td></tr>
                            <tr><td>Skalerle çarpma / bölme</td><td>$s\vec a$, $\vec a / s$</td></tr>
                            <tr><td>Skaler (nokta) çarpım</td><td>Sonuç bir <b>sayı</b>dır</td></tr>
                            <tr><td>Vektörel (çapraz) çarpım</td><td>Sonuç bir <b>vektör</b>dür</td></tr></tbody></table>`),
                        warn(R`<b>Vektör vektöre bölünmez!</b> $\dfrac{\vec a}{\vec b}$ diye bir işlem tanımlı değildir. Ancak bir vektör bir skalere bölünebilir: $\dfrac{\vec a}{s} = \dfrac1s\,\vec a$.`),
                        quiz(R`$-\vec b$ vektörü için hangisi doğrudur?`, [R`Büyüklüğü $\vec b$ ile aynı, yönü terstir`, "Büyüklüğü negatiftir", R`$\vec b$'ye diktir`, "Büyüklüğü sıfırdır"], 0, R`Büyüklük hiçbir zaman negatif olmaz; eksi işareti sadece yönü çevirir.`),
                        quiz("Hangi işlem tanımsızdır?", ["Bir vektörü başka bir vektöre bölmek", "Bir vektörü bir skalere bölmek", "İki vektörü toplamak", "Bir vektörü bir skalerle çarpmak"], 0, "Vektör vektöre bölünmez."),
                    ],
                },
            ],
        },

        /* =========================== 2.2 =========================== */
        {
            no: "2.2", title: "Geometrik Toplama ve Çıkarma", page: 21,
            lessons: [
                {
                    id: "geometrik-toplama", title: "Vektörleri Uç Uca Toplama",
                    summary: "Uç uca ekle, baştan sona çiz; büyüklük için kosinüs teoremi.",
                    blocks: [
                        simple(R`Önce 3 adım doğuya, sonra 4 adım kuzeye yürü. Başladığın yerden bitirdiğin yere çizdiğin ok, iki yürüyüşün <b>toplamıdır</b>. Vektör toplamak = okları <b>uç uca</b> dizip <b>ilk okun başından son okun ucuna</b> bir ok çizmek.`),
                        def("Geometrik toplama (uç uca yöntemi)", R`$\vec b$ vektörünün başlangıç noktası $\vec a$ vektörünün ucuna gelecek şekilde $\vec b$ kaydırılır. $\vec a$'nın başlangıç noktasından $\vec b$'nin uç noktasına çizilen vektör, toplam (bileşke) vektördür:
                            $$\vec s = \vec a + \vec b$$
                            Çok sayıda vektör için de aynısı yapılır: $\vec R = \vec A + \vec B + \vec C + \vec D$ bulmak için hepsini sırayla uç uca diz.`),
                        widget("vecAdd", "Toplama laboratuvarı", R`Uçları sürükle. “Paralelkenar” sekmesinde iki vektörü aynı noktadan başlatınca toplamın paralelkenarın <b>köşegeni</b> olduğunu gör.`, { A: [3, 1], B: [1, 3] }),
                        formula("Bileşkenin büyüklüğü (kosinüs teoremi)", R`İki vektör arasındaki açı $\theta$ olmak üzere (iki vektör <b>aynı noktadan</b> çıkarken ölçülen açı):
                            $$s = |\vec a + \vec b| = \sqrt{a^2 + b^2 + 2ab\cos\theta}$$
                            Yön için sinüs teoremi kullanılabilir: $\dfrac{\sin\beta}{b} = \dfrac{\sin(180^\circ - \theta)}{s}$.`),
                        def("Değişme özelliği", R`Vektörel toplama işleminin <b>değişme özelliği</b> vardır: $$\vec a + \vec b = \vec b + \vec a$$ Paralelkenarın iki yolu da aynı köşeye çıkar.`),
                        tip(R`Özel durumlar: $\theta = 0^\circ$ (aynı yön) ise $s = a + b$ (en büyük); $\theta = 180^\circ$ (zıt yön) ise $s = |a - b|$ (en küçük); $\theta = 90^\circ$ ise $s = \sqrt{a^2 + b^2}$ (Pisagor). Yani her zaman $|a - b| \le s \le a + b$.`),
                        ex(R`Kuzeye doğru yönelmiş 20 km'lik bir vektör ile $60^\circ$ kuzey-batıya doğru yönelmiş 35 km'lik vektörün bileşkesini bulunuz.`, [
                            R`İki vektör arasındaki açı $\theta = 60^\circ$, $a = 20$ km, $b = 35$ km.`,
                            R`Kosinüs teoremi: $s = \sqrt{20^2 + 35^2 + 2(20)(35)\cos 60^\circ} = \sqrt{400 + 1225 + 700} = \sqrt{2325}$.`,
                            R`$s \approx 48{,}2$ km.`,
                            R`Yön, sinüs teoremiyle: $\sin\beta = \dfrac{b}{s}\sin(120^\circ) = \dfrac{35}{48{,}2}\cdot 0{,}866 \approx 0{,}629 \Rightarrow \beta \approx 38{,}9^\circ$.`,
                        ], R`$s \approx 48{,}2$ km, kuzeyden batıya doğru $\beta \approx 38{,}9^\circ$.`),
                        quiz(R`Büyüklükleri 3 ve 4 birim olan iki vektör <b>birbirine dik</b>tir. Toplamlarının büyüklüğü kaçtır?`, ["5", "7", "1", R`$\sqrt7$`], 0, R`$\theta = 90^\circ$: $\sqrt{9 + 16} = 5$.`),
                        quiz(R`Büyüklükleri 5'er birim ve aralarındaki açı $120^\circ$ olan iki vektörün toplamının büyüklüğü kaçtır?`, ["5", "10", "0", R`$5\sqrt3$`], 0, R`$25 + 25 + 2\cdot25\cos120^\circ = 50 - 25 = 25 \Rightarrow 5$.`),
                    ],
                },
                {
                    id: "geometrik-cikarma", title: "Vektörleri Çıkarma",
                    summary: "Çıkarmak = negatifini eklemek: a − b = a + (−b).",
                    blocks: [
                        simple(R`Vektörlerde ayrı bir “çıkarma kuralı” ezberlemene gerek yok: $\vec b$'yi çıkarmak, $\vec b$'nin <b>ters çevrilmiş hâlini</b> eklemektir.`),
                        def("Geometrik çıkarma", R`$\vec d = \vec a - \vec b$ farkını bulmak için önce $-\vec b$ vektörü bulunur ve $\vec a$ ile toplanır:
                            $$\vec d = \vec a - \vec b = \vec a + (-\vec b)$$`),
                        widget("vecAdd", "Çıkarma laboratuvarı", R`Turuncu kesikli ok $-\vec b$'dir; $\vec a$'nın ucuna eklenmiştir. Açık pembe kesikli ok da aynı farkı gösterir: $\vec b$'nin ucundan $\vec a$'nın ucuna giden ok, $\vec a - \vec b$'dir.`, { A: [3, 2], B: [2, -1], mode: "sub" }),
                        formula("Farkın büyüklüğü", R`$\vec a$ ile $-\vec b$ arasındaki açı $180^\circ - \theta$ olduğundan, $\cos(180^\circ - \theta) = -\cos\theta$:
                            $$|\vec a - \vec b| = \sqrt{a^2 + b^2 - 2ab\cos\theta}$$`),
                        p(R`Aynı fikir ikiden fazla vektör için de geçerlidir: $\vec R = \vec A - \vec B + \vec C$ bulmak için $\vec A$, $-\vec B$ ve $\vec C$ uç uca dizilir.`),
                        tip(R`Vektörleri <b>bileşenleri</b> yardımıyla toplamak ve çıkarmak da mümkündür. Uygulamada bu yöntem çok daha kullanışlı ve kolaydır (bkz. 2.4).`, "Not"),
                        ex(R`$a = 6$, $b = 8$ ve aralarındaki açı $60^\circ$ ise $|\vec a + \vec b|$ ve $|\vec a - \vec b|$ kaçtır?`, [
                            R`Toplam: $\sqrt{36 + 64 + 2\cdot 6\cdot 8\cdot\frac12} = \sqrt{148} \approx 12{,}17$.`,
                            R`Fark: $\sqrt{36 + 64 - 48} = \sqrt{52} \approx 7{,}21$.`,
                        ], R`$|\vec a + \vec b| \approx 12{,}17$, $\;|\vec a - \vec b| \approx 7{,}21$`),
                        quiz(R`$\vec a - \vec b$ aşağıdakilerden hangisine eşittir?`, [R`$\vec a + (-\vec b)$`, R`$\vec b - \vec a$`, R`$(-\vec a) + \vec b$`, R`$\vec a + \vec b$`], 0, R`Çıkarma, negatifin eklenmesidir. $\vec b - \vec a$ ise $-(\vec a - \vec b)$'dir, ters yöndedir.`),
                    ],
                },
            ],
        },

        /* =========================== 2.3 =========================== */
        {
            no: "2.3", title: "Bileşenler ve Birim Vektörler", page: 27,
            lessons: [
                {
                    id: "bilesenler", title: "Vektörü Bileşenlerine Ayırma",
                    summary: "Bir vektörün eksenler üzerindeki gölgeleri: ax = a cos θ, ay = a sin θ.",
                    blocks: [
                        simple(R`Güneş tam tepedeyken eğik bir sopanın yere düşen gölgesini düşün: o gölge, sopanın <b>yatay bileşenidir</b>. Bir vektörü x ve y eksenleri üzerindeki “gölgelerine” ayırınca, eğik oklarla uğraşmak yerine sadece <b>sayılarla</b> çalışırız.`),
                        def("Bileşen", R`Bir vektörün bir eksen yönündeki bileşeni, vektörün o eksen üzerindeki <b>izdüşümüdür</b>. Örneğin $a_x$, $\vec a$ vektörünün $x$-ekseni üzerindeki izdüşümüdür: başlangıç ve uç noktalarından $x$-eksenine çizilen dikmeler arası mesafe.`),
                        formula("Bileşenler, büyüklük ve açı", R`$\vec a$ vektörü $+x$ ekseniyle $\theta$ açısı yapıyorsa:
                            $$a_x = a\cos\theta, \qquad a_y = a\sin\theta$$
                            Bileşenler biliniyorsa büyüklük ve eksenlerle yapılan açılar dik üçgenden bulunur:
                            $$a = \sqrt{a_x^2 + a_y^2}, \qquad \tan\theta_x = \frac{a_y}{a_x}, \qquad \tan\theta_y = \frac{a_x}{a_y}$$`),
                        widget("vecComp", "Bileşen ayırıcı", R`Okun ucunu dört bölgede de gezdir. Bileşenlerin <b>işaretlerine</b> ve hesap makinesinin $\arctan$ sonucuna dikkat et.`, { mag: 4, angle: 35 }),
                        warn(R`Bileşenler <b>negatif</b> olabilir! Vektör sola bakıyorsa $a_x < 0$, aşağı bakıyorsa $a_y < 0$. Ayrıca hesap makinesi $\arctan$ için sadece $-90^\circ$ ile $90^\circ$ arası bir sonuç verir; $a_x < 0$ ise bulduğun açıya $180^\circ$ eklemelisin.`, "İşaretlere dikkat"),
                        ex(R`Bir erkek çocuğu bir kıza $240$ N'luk bir kuvvet uygulamaktadır. Kızın kolu (kuvvet) yatayla $28^\circ$ açı yapıyor ve kuvvet sola-yukarı doğrudur. Bu kuvvetin bileşenlerini bulunuz.`, [
                            R`Kuvvet sola baktığından $F_x$ negatif, yukarı baktığından $F_y$ pozitif.`,
                            R`$F_x = -|(240\text{ N})\cos28^\circ| = -240\times0{,}88 \approx -212$ N.`,
                            R`$F_y = +|(240\text{ N})\sin28^\circ| = 240\times0{,}47 \approx +113$ N.`,
                            R`Birim vektörler cinsinden: $\vec F = (-212\text{ N})\,${I} + (113\text{ N})\,${J}$.`,
                        ], R`$F_x \approx -212$ N, $\;F_y \approx +113$ N`),
                        ex(R`$A$ şehri $B$ şehrinin 46 km batısında ve 35 km güneyinde yer almaktadır. Bu iki şehir arasındaki en kısa mesafenin büyüklüğünü ve yönünü bulunuz.`, [
                            R`$B$'den $A$'ya yer değiştirme: $\vec R = -46\,${I} - 35\,${J}$ (km).`,
                            R`Büyüklük: $R = \sqrt{46^2 + 35^2} = \sqrt{3341} \approx 57{,}8$ km.`,
                            R`$\tan\phi = \dfrac{-35}{-46} \Rightarrow \phi \approx 37{,}3^\circ$.`,
                            R`İki bileşen de negatif (III. bölge): yön, batının $37{,}3^\circ$ güneyidir (yani $+x$'ten $180^\circ + 37{,}3^\circ = 217{,}3^\circ$).`,
                        ], R`$R \approx 57{,}8$ km, batının $37{,}3^\circ$ güneyi`),
                        quiz(R`Büyüklüğü 10 birim olan bir vektör $+x$ ekseniyle $30^\circ$ açı yapıyor. $a_x$ kaçtır?`, [R`$5\sqrt3$`, "5", R`$10\sqrt3$`, R`$\frac{10}{\sqrt3}$`], 0, R`$a_x = 10\cos30^\circ = 10\cdot\frac{\sqrt3}{2}$.`),
                        quiz(R`$a_x = -3$, $a_y = -3$ olan vektör $+x$ ekseniyle kaç derecelik açı yapar?`, [R`$225^\circ$`, R`$45^\circ$`, R`$135^\circ$`, R`$315^\circ$`], 0, R`$\arctan(1) = 45^\circ$ ama vektör III. bölgede: $45^\circ + 180^\circ$.`),
                    ],
                },
                {
                    id: "birim-vektorler", title: "Birim Vektörler: î, ĵ, k̂",
                    summary: "Boyu 1 olan yön göstericiler; her vektör a = axî + ayĵ + azk̂.",
                    blocks: [
                        simple(R`Birim vektör bir <b>pusula iğnesi</b> gibidir: boyu her zaman 1'dir ve sadece yön gösterir. $${I}$ “x yönünde 1 adım”, $${J}$ “y yönünde 1 adım”, $${K}$ “z yönünde 1 adım” demektir. $3${I} + 4${J}$ ise “x yönünde 3, y yönünde 4 adım” demektir.`),
                        def("Birim vektör", R`Herhangi bir doğrultuda büyüklüğü <b>1</b> olan vektöre <b>birim vektör</b> denir. Birimsizdir ve sadece yön göstermek amacıyla kullanılır. $x$, $y$ ve $z$ eksenleri yönündeki birim vektörler sırasıyla $${I}$, $${J}$ ve $${K}$ ile gösterilir.`),
                        formula("Birim vektörlerle yazım", R`Tüm vektörler birim vektörler cinsinden yazılabilir:
                            $$\vec a = a_x${I} + a_y${J} + a_z${K}, \qquad a = |\vec a| = \sqrt{a_x^2 + a_y^2 + a_z^2}$$
                            $\vec a$ yönündeki birim vektör: $\hat a = \dfrac{\vec a}{a}$, yani $\vec a = a\,\hat a$ (büyüklük × yön).`),
                        widget("vecComp", "Birim vektörleri gör", R`Mor oklar $${I}$ ve $${J}$; pembe kısa ok $\hat a$. Büyüklüğü değiştir: $\hat a$'nın boyu hep 1 kalır, sadece yönü değişir.`, { mag: 3, angle: 50, unit: true }),
                        ex(R`$\vec A = 2${I} - ${J} + 3${K}$ ve $\vec B = -4${I} + 2${J} - ${K}$ veriliyor. (a) Bileşenleri yazınız. (b) Büyüklükleri bulunuz.`, [
                            R`(a) $A_x = 2,\ A_y = -1,\ A_z = 3$ ve $B_x = -4,\ B_y = 2,\ B_z = -1$.`,
                            R`(b) $|\vec A| = \sqrt{2^2 + (-1)^2 + 3^2} = \sqrt{4 + 1 + 9} = \sqrt{14}$.`,
                            R`$|\vec B| = \sqrt{(-4)^2 + 2^2 + (-1)^2} = \sqrt{16 + 4 + 1} = \sqrt{21}$.`,
                        ], R`$|\vec A| = \sqrt{14} \approx 3{,}74$, $\;|\vec B| = \sqrt{21} \approx 4{,}58$`),
                        ex(R`3 metre doğuya, daha sonra 4 metre kuzeye doğru yürüyoruz. Son konumumuzu başlangıç noktasına göre belirleyen vektör nedir?`, [
                            R`Doğu $= +x$, kuzey $= +y$: $\vec A = 3${I}$ m, $\vec B = 4${J}$ m, $\vec R = \vec A + \vec B = 3${I} + 4${J}$ m.`,
                            R`$|\vec R| = \sqrt{3^2 + 4^2} = 5$ m.`,
                            R`$\tan\theta = \dfrac{4}{3} \approx 1{,}33 \Rightarrow \theta \approx 53^\circ$.`,
                        ], R`$|\vec R| = 5$ m, doğudan kuzeye doğru $\theta \approx 53^\circ$`),
                        quiz(R`$3${I} + 4${J}$ yönündeki birim vektör hangisidir?`, [R`$0{,}6${I} + 0{,}8${J}$`, R`$3${I} + 4${J}$`, R`$${I} + ${J}$`, R`$\frac17(3${I} + 4${J})$`], 0, R`Büyüklük 5; vektörü 5'e böl.`),
                        quiz(R`$|2${I} + ${J} - 2${K}|$ kaçtır?`, ["3", "5", "1", R`$\sqrt5$`], 0, R`$\sqrt{4 + 1 + 4} = 3$.`),
                    ],
                },
            ],
        },

        /* =========================== 2.4 =========================== */
        {
            no: "2.4", title: "Bileşenlerle Toplama ve Çıkarma", page: 29,
            lessons: [
                {
                    id: "bilesenlerle-toplama", title: "Bileşenler Yardımıyla Toplama",
                    summary: "x'leri x'lerle, y'leri y'lerle topla.",
                    blocks: [
                        simple(R`Bileşenlerle toplama, alışverişte <b>meyveleri meyvelerle, sebzeleri sebzelerle</b> toplamak gibidir: $${I}$'ler kendi arasında, $${J}$'ler kendi arasında toplanır. Açı ve kosinüs teoremi derdi kalmaz!`),
                        formula("Toplama ve çıkarma", R`$\vec a = a_x${I} + a_y${J}$ ve $\vec b = b_x${I} + b_y${J}$ ise:
                            $$\vec r = \vec a + \vec b = (a_x + b_x)\,${I} + (a_y + b_y)\,${J}$$
                            $$\vec d = \vec a - \vec b = (a_x - b_x)\,${I} + (a_y - b_y)\,${J}$$
                            Üç boyutta $${K}$ bileşenleri de aynı şekilde eklenir.`),
                        p(R`<b>Yöntem:</b> (1) Her vektörü bileşenlerine ayır. (2) Tüm x-bileşenlerini topla: $R_x$. (3) Tüm y-bileşenlerini topla: $R_y$. (4) $R = \sqrt{R_x^2 + R_y^2}$ ve $\tan\theta = R_y / R_x$ ile büyüklüğü ve yönü bul.`),
                        widget("vecSum", "Kaplumbağanın yolculuğu", R`Bir kaplumbağanın ardışık üç yer değiştirmesi: $A = 5$ m ($0^\circ$), $B = 2{,}1$ m ($20^\circ$), $C = 0{,}5$ m ($90^\circ$). Değerleri değiştir, vektör ekle; tablo ve toplam anında güncellenir.`, { vecs: [[5, 0], [2.1, 20], [0.5, 90]], unit: "m" }),
                        ex(R`Kaplumbağa örneği: $A = 5$ m ($0^\circ$), $B = 2{,}1$ m ($20^\circ$), $C = 0{,}5$ m ($90^\circ$). Toplam yer değiştirme $\vec R$'nin büyüklüğünü ve yönünü bulunuz. ($\cos20^\circ \approx 0{,}94$, $\sin20^\circ \approx 0{,}34$)`, [
                            R`$A_x = 5{,}00$ m, $A_y = 0$.`,
                            R`$B_x = 2{,}1\cos20^\circ \approx 1{,}97$ m, $B_y = 2{,}1\sin20^\circ \approx 0{,}72$ m.`,
                            R`$C_x = 0$, $C_y = 0{,}50$ m.`,
                            R`$\vec R = (5{,}00 + 1{,}97 + 0)\,${I} + (0 + 0{,}72 + 0{,}50)\,${J} = 6{,}97\,${I} + 1{,}22\,${J}$ m.`,
                            R`$R = \sqrt{6{,}97^2 + 1{,}22^2} \approx 7{,}08$ m, $\;\theta = \arctan\dfrac{1{,}22}{6{,}97} \approx 9{,}9^\circ$.`,
                        ], R`$\vec R = 6{,}97\,${I} + 1{,}22\,${J}$ m, $R \approx 7{,}08$ m, $\theta \approx 9{,}9^\circ$`),
                        ex(R`Bir cisim üç ardışık yer değiştirme yapıyor: $\vec d_1 = 15${I} + 30${J} + 12${K}$ cm, $\vec d_2 = 23${I} - 14${J} - 5${K}$ cm ve $\vec d_3 = -13${I} + 15${J}$ cm. Toplam yer değiştirme vektörünün bileşenlerini ve büyüklüğünü bulunuz.`, [
                            R`$\vec R = (15 + 23 - 13)\,${I} + (30 - 14 + 15)\,${J} + (12 - 5)\,${K}$.`,
                            R`$\vec R = 25${I} + 31${J} + 7${K}$ cm: $R_x = 25$, $R_y = 31$, $R_z = 7$ cm.`,
                            R`$R = \sqrt{25^2 + 31^2 + 7^2} = \sqrt{625 + 961 + 49} = \sqrt{1635}$.`,
                        ], R`$R \approx 40{,}4$ cm`),
                        ex(R`$\vec A = 2${I} - ${J} + 3${K}$ ve $\vec B = -4${I} + 2${J} - ${K}$ için $\vec C = \vec A + \vec B$ ve $|\vec C|$'yi bulunuz.`, [
                            R`$\vec C = (2 - 4)\,${I} + (-1 + 2)\,${J} + (3 - 1)\,${K} = -2${I} + ${J} + 2${K}$.`,
                            R`$|\vec C| = \sqrt{(-2)^2 + 1^2 + 2^2} = \sqrt9$.`,
                        ], R`$\vec C = -2${I} + ${J} + 2${K}$, $\;|\vec C| = 3$`),
                        ex(R`$\vec A = 6${I} - 8${J}$, $\vec B = -8${I} + 3${J}$ ve $\vec C = 26${I} + 19${J}$ vektörleri veriliyor. $a\vec A + b\vec B + \vec C = 0$ eşitliğini sağlayan $a$ ve $b$ sayılarını hesaplayınız.`, [
                            R`$(6a - 8b + 26)\,${I} + (-8a + 3b + 19)\,${J} = 0$: her bileşen ayrı ayrı sıfır olmalı.`,
                            R`$6a - 8b = -26$ ve $-8a + 3b = -19$.`,
                            R`İkinci denklemden $b = \frac{8a - 19}{3}$; birinciye koy: $18a - 64a + 152 = -78 \Rightarrow a = 5$, $b = 7$.`,
                            R`Kontrol: $30 - 56 + 26 = 0$ ✓, $\;-40 + 21 + 19 = 0$ ✓.`,
                        ], R`$a = 5$, $b = 7$`),
                        quiz(R`$\vec a = 2${I} + 3${J}$, $\vec b = ${I} - 5${J}$ ise $\vec a - \vec b$ nedir?`, [R`$${I} + 8${J}$`, R`$3${I} - 2${J}$`, R`$${I} - 2${J}$`, R`$-${I} - 8${J}$`], 0, R`$(2 - 1)${I} + (3 - (-5))${J}$.`),
                    ],
                },
            ],
        },

        /* =========================== 2.5 =========================== */
        {
            no: "2.5", title: "Skalerle Çarpma", page: 35,
            lessons: [
                {
                    id: "skalerle-carpma", title: "Bir Vektörü Bir Skalerle Çarpma",
                    summary: "s·a: boyu |s| kat, s < 0 ise yönü ters.",
                    blocks: [
                        simple(R`Bir vektörü 2 ile çarpmak, aynı yönde <b>iki kat uzun</b> bir ok çizmektir. $-1$ ile çarpmak ise oku <b>ters çevirmektir</b>. Her bileşen aynı sayıyla çarpılır: $2(3${I} + ${J}) = 6${I} + 2${J}$.`),
                        def("Skalerle çarpma", R`$s$ bir skaler ve $\vec a$ bir vektör olmak üzere çarpımları $\vec b = s\vec a$ yeni bir vektördür. Büyüklüğü $$b = |s|\,a$$ ile verilir.
                            <ul><li>$s > 0$ ise $\vec b$, $\vec a$ ile <b>aynı yöndedir</b>.</li><li>$s < 0$ ise $\vec b$, $\vec a$ ile <b>ters yöndedir</b>.</li></ul>`),
                        widget("vecScale", "Skalerle çarp", R`$s$'yi $-3$ ile $3$ arasında gezdir. $|s| < 1$ iken ok kısalır, $s < 0$ iken döner.`, { A: [2, 1], s: 2 }),
                        tip(R`Fizikteki en ünlü örnek <b>Newton'un ikinci yasası</b>: $$\vec F = m\vec a$$ Kütle $m$ pozitif bir skaler olduğundan kuvvet ile ivme <b>her zaman aynı yöndedir</b>.`, "Fizikte"),
                        p(R`Bir vektörü bir skalere bölmek de $\dfrac1s$ ile çarpmak demektir: $\dfrac{\vec a}{s} = \dfrac1s\,\vec a$. Örneğin birim vektör $\hat a = \dfrac{\vec a}{a}$ böyle bulunur.`),
                        ex(R`Kütlesi $m = 2$ kg olan bir cismin ivmesi $\vec a = 3${I} - ${J}$ m/s² ise cisme etki eden net kuvvet nedir?`, [
                            R`$\vec F = m\vec a = 2\,(3${I} - ${J})$.`,
                            R`Büyüklük: $F = 2\sqrt{9 + 1} = 2\sqrt{10} \approx 6{,}32$ N.`,
                        ], R`$\vec F = 6${I} - 2${J}$ N`),
                        quiz(R`$|\vec a| = 4$ ise $|-3\vec a|$ kaçtır?`, ["12", "−12", "7", "−7"], 0, R`Büyüklük $|s|\,a = 3\cdot4$; büyüklük negatif olamaz.`),
                        quiz(R`$\vec a = ${I} - 3${J}$ ise $-2\vec a$ nedir?`, [R`$-2${I} + 6${J}$`, R`$-2${I} - 6${J}$`, R`$2${I} - 6${J}$`, R`$-${I} + 3${J}$`], 0, "Her bileşeni −2 ile çarp."),
                    ],
                },
            ],
        },

        /* =========================== 2.6 =========================== */
        {
            no: "2.6", title: "Skaler (Nokta) Çarpım", page: 36,
            lessons: [
                {
                    id: "skaler-carpim", title: "Skaler Çarpım ve Anlamı",
                    summary: "a·b = ab cos φ: sonuç bir sayıdır.",
                    blocks: [
                        simple(R`Skaler çarpım şu soruya cevap verir: <b>“İki vektör ne kadar aynı yöne bakıyor?”</b> Aynı yöne bakıyorlarsa çarpım büyük ve pozitif, dik iseler sıfır, zıt yöne bakıyorlarsa negatiftir. Sonuç bir ok değil, <b>bir sayıdır</b>.`),
                        def("Skaler çarpım", R`İki vektörün skaler çarpımı, <b>“dot” veya “nokta” çarpım</b> olarak da bilinir. $\vec a$ ve $\vec b$ vektörleri arasındaki açı $\phi$ ise:
                            $$\vec a\cdot\vec b = ab\cos\phi$$`),
                        p(R`<b>Geometrik anlamı:</b> $b\cos\phi$, $\vec b$ vektörünün $\vec a$ yönündeki bileşenidir (izdüşümü). Benzer şekilde $a\cos\phi$, $\vec a$'nın $\vec b$ yönündeki bileşenidir. Skaler çarpım = bir vektörün boyu × diğerinin onun üzerindeki izdüşümü.`),
                        widget("vecDot", "Nokta çarpım ve izdüşüm", R`Kalın çizgi, $\vec b$'nin $\vec a$ üzerindeki izdüşümü ($b\cos\phi$). Açıyı $90^\circ$'nin üstüne çıkar: izdüşüm ters tarafa geçer, çarpım negatif olur.`, { A: [4, 1], B: [2, 3] }),
                        table(R`<table class="mtable"><thead><tr><th>Açı $\phi$</th><th>$\cos\phi$</th><th>$\vec a\cdot\vec b$</th></tr></thead><tbody>
                            <tr><td>$0^\circ$ (aynı yön)</td><td>$1$</td><td>$ab$ (en büyük)</td></tr>
                            <tr><td>Dar açı ($< 90^\circ$)</td><td>pozitif</td><td>pozitif</td></tr>
                            <tr><td>$90^\circ$ (dik)</td><td>$0$</td><td>$0$</td></tr>
                            <tr><td>Geniş açı ($> 90^\circ$)</td><td>negatif</td><td>negatif</td></tr>
                            <tr><td>$180^\circ$ (zıt yön)</td><td>$-1$</td><td>$-ab$</td></tr></tbody></table>`),
                        tip(R`Fizikteki örnek: <b>iş</b>. Bir kuvvetin yaptığı iş, kuvvet ile yer değiştirmenin skaler çarpımıdır: $$W = \vec F\cdot\vec x = Fx\cos\phi$$ Kuvvet harekete dikse ($\phi = 90^\circ$) iş sıfırdır; harekete karşıysa (sürtünme gibi) iş negatiftir.`, "Fizikte: İş"),
                        widget("vecDot", "Bir kuvvetin yaptığı iş", R`$\vec F$ kuvvet (N), $\vec d$ yer değiştirme (m). Kuvveti harekete dik yaptığında işin sıfır olduğunu gör.`, { A: [4, 0], B: [2, 2], names: ["d", "F"], work: true }),
                        quiz(R`$|\vec a| = 4$, $|\vec b| = 5$ ve aralarındaki açı $60^\circ$ ise $\vec a\cdot\vec b$ kaçtır?`, ["10", "20", R`$10\sqrt3$`, "0"], 0, R`$4\cdot5\cdot\cos60^\circ = 20\cdot\frac12$.`),
                        quiz(R`$\vec a\cdot\vec b < 0$ ise iki vektör arasındaki açı için ne söylenebilir?`, [R`Geniş açıdır ($90^\circ$ ile $180^\circ$ arası)`, "Dar açıdır", R`Tam $90^\circ$'dir`, R`$0^\circ$'dir`], 0, R`$\cos\phi < 0 \iff 90^\circ < \phi \le 180^\circ$.`),
                    ],
                },
                {
                    id: "skaler-carpim-bilesen", title: "Bileşenlerle Skaler Çarpım ve Açı",
                    summary: "a·b = axbx + ayby + azbz; açı buradan bulunur.",
                    blocks: [
                        simple(R`Bileşenler biliniyorsa açıya hiç gerek yok: <b>aynı harfleri çarp, sonuçları topla</b>. Sonra bu sayıyı $ab\cos\phi$ ile eşitleyince iki vektör arasındaki açıyı da bulursun.`),
                        formula("Birim vektörlerin çarpımı", R`Birim vektörler birbirine dik ve boyları 1 olduğundan:
                            $$${I}\cdot${I} = ${J}\cdot${J} = ${K}\cdot${K} = 1, \qquad ${I}\cdot${J} = ${J}\cdot${K} = ${I}\cdot${K} = 0$$`),
                        formula("Bileşenler cinsinden skaler çarpım", R`$$\vec a\cdot\vec b = (a_x${I} + a_y${J} + a_z${K})\cdot(b_x${I} + b_y${J} + b_z${K}) = a_xb_x + a_yb_y + a_zb_z$$
                            İki yolu birleştirerek açı: $$\cos\phi = \frac{\vec a\cdot\vec b}{ab} = \frac{a_xb_x + a_yb_y + a_zb_z}{ab}$$`),
                        tip(R`İki vektör <b>dik</b> ise $\vec a\cdot\vec b = 0$. Bu, diklik kontrolünün en hızlı yoludur.`),
                        ex(R`$\vec A = 2${I} + 3${J} + ${K}$ ve $\vec B = -4${I} + 2${J} - ${K}$ vektörleri arasındaki açıyı bulunuz.`, [
                            R`<b>I. yol:</b> $\vec A\cdot\vec B = AB\cos\theta = \sqrt{2^2 + 3^2 + 1^2}\,\sqrt{(-4)^2 + 2^2 + (-1)^2}\cos\theta = \sqrt{14}\,\sqrt{21}\cos\theta$.`,
                            R`<b>II. yol:</b> $\vec A\cdot\vec B = A_xB_x + A_yB_y + A_zB_z = (2)(-4) + (3)(2) + (1)(-1) = -3$.`,
                            R`İki sonucu eşitle: $\cos\theta = \dfrac{-3}{\sqrt{14}\sqrt{21}} = \dfrac{-3}{\sqrt{294}} \approx -0{,}175$.`,
                        ], R`$\theta \approx 100^\circ$`),
                        ex(R`$\vec A = 2${I} - ${J} + 2${K}$ ve $\vec B = 3${I} + 4${J} - ${K}$ ise (a) $\vec A\cdot\vec B$ = ? (b) $\cos\theta$ ve $\theta$ = ?`, [
                            R`(a) $\vec A\cdot\vec B = 2\cdot3 + (-1)\cdot4 + 2\cdot(-1) = 6 - 4 - 2 = 0$.`,
                            R`(b) $A = \sqrt{4 + 1 + 4} = 3$, $B = \sqrt{9 + 16 + 1} = \sqrt{26}$.`,
                            R`$\cos\theta = \dfrac{0}{3\sqrt{26}} = 0$.`,
                        ], R`$\vec A\cdot\vec B = 0$, $\theta = 90^\circ$ (vektörler dik)`),
                        ex(R`$\vec A$ ve $\vec B$ vektörlerinin büyüklükleri aynı ve 5 birimdir. $\vec A + \vec B = 6${J}$ olduğuna göre bu iki vektör arasındaki açıyı bulunuz.`, [
                            R`Kosinüs teoremi: $|\vec A + \vec B|^2 = A^2 + B^2 + 2AB\cos\theta$.`,
                            R`$6^2 = 5^2 + 5^2 + 2(5)(5)\cos\theta \Rightarrow 36 = 50 + 50\cos\theta$.`,
                            R`$\cos\theta = \dfrac{36 - 50}{50} = -\dfrac{14}{50} = -0{,}28$.`,
                        ], R`$\theta \approx 106{,}3^\circ$`),
                        quiz(R`$${I}\cdot${J}$ kaçtır?`, ["0", "1", R`$${K}$`, "−1"], 0, R`Dik birim vektörlerin skaler çarpımı 0'dır.`),
                        quiz(R`$(2${I} - ${J} + 3${K})\cdot(${I} + 4${J} + 2${K})$ kaçtır?`, ["4", "12", "0", "−2"], 0, R`$2 - 4 + 6 = 4$.`),
                        quiz(R`$\vec A = m${I} + 2${J} - ${K}$ ile $\vec B = 3${I} - ${J} + 4${K}$ dik ise $m$ kaçtır?`, ["2", "−2", "6", "0"], 0, R`$3m - 2 - 4 = 0 \Rightarrow m = 2$.`),
                    ],
                },
            ],
        },

        /* =========================== 2.7 =========================== */
        {
            no: "2.7", title: "Vektörel (Çapraz) Çarpım", page: 40,
            lessons: [
                {
                    id: "vektorel-carpim", title: "Vektörel Çarpım ve Sağ El Kuralı",
                    summary: "a×b: büyüklüğü ab sin φ, yönü sağ el kuralıyla, ikisine de dik.",
                    blocks: [
                        simple(R`Bir somunu anahtarla sıktığını düşün: anahtarı <b>yatay düzlemde</b> çevirirsin ama somun <b>yukarı-aşağı</b> hareket eder. Vektörel çarpım da böyledir: iki vektör bir düzlemdeyse, çarpımları o düzleme <b>dik</b> çıkan yeni bir vektördür.`),
                        def("Vektörel çarpım", R`$\vec a$ ve $\vec b$ vektörleri arasındaki vektörel çarpma işlemi $\vec c = \vec a\times\vec b$ ile verilen <b>yeni bir vektör</b> oluşturur (“cross” çarpım). Büyüklüğü
                            $$c = ab\sin\phi$$
                            ile verilir ($\phi$: iki vektör arasındaki küçük açı). $\vec c$, $\vec a$ ile $\vec b$'nin oluşturduğu <b>düzleme diktir</b>; yönü <b>sağ el kuralı</b> ile belirlenir.`),
                        def("Sağ el kuralı", R`<ol>
                            <li>$\vec a$ ve $\vec b$ vektörlerinin başlangıç noktalarını birleştir.</li>
                            <li>$\vec a$ vektörünü, parmak uçların onun yönünü gösterecek şekilde sağ avuç içine yatır.</li>
                            <li>Parmaklarını $\vec a$'dan $\vec b$'ye doğru <b>küçük açı yönünde</b> süpür (kıvır).</li>
                            <li>Baş parmağın $\vec c = \vec a\times\vec b$ vektörünün yönünü verir.</li>
                        </ol>`),
                        widget("vecCross", "3B vektörel çarpım", R`$\vec a$ ve $\vec b$ yatay ($xy$) düzlemde. Açıyı değiştir: $\sin\phi$ büyüdükçe pembe ok uzar; $\phi > 180^\circ$ olunca aşağı döner. “b × a” sekmesi yönü ters çevirir. Mor paralelkenarın alanı $|\vec a\times\vec b|$'ye eşittir.`),
                        formula("Vektörel çarpımın özellikleri", R`$\vec c = \vec a\times\vec b$ için:
                            <ol>
                                <li>$c = ab\sin\phi$</li>
                                <li>$\vec a$ ve $\vec b$ birbirine paralel veya antiparalel ise $c = 0$'dır.</li>
                                <li>$\vec c\perp\vec a$</li>
                                <li>$\vec c\perp\vec b$ ($\vec c$, $\vec a$ ve $\vec b$'nin bulunduğu düzleme diktir).</li>
                                <li>$\vec c = -(\vec b\times\vec a)$: vektörel çarpımda <b>değişme özelliği yoktur</b>.</li>
                            </ol>`),
                        tip(R`$|\vec a\times\vec b| = ab\sin\phi$, kenarları $a$ ve $b$ olan <b>paralelkenarın alanıdır</b>. Üçgenin alanı bunun yarısı: $\frac12|\vec a\times\vec b|$.`, "Geometrik anlam"),
                        table(R`<table class="mtable"><thead><tr><th></th><th>Skaler çarpım $\vec a\cdot\vec b$</th><th>Vektörel çarpım $\vec a\times\vec b$</th></tr></thead><tbody>
                            <tr><td>Sonuç</td><td>Sayı (skaler)</td><td>Vektör</td></tr>
                            <tr><td>Büyüklük</td><td>$ab\cos\phi$</td><td>$ab\sin\phi$</td></tr>
                            <tr><td>Paralel vektörler</td><td>En büyük: $ab$</td><td>Sıfır</td></tr>
                            <tr><td>Dik vektörler</td><td>Sıfır</td><td>En büyük: $ab$</td></tr>
                            <tr><td>Sıra değişince</td><td>Aynı kalır</td><td>İşaret değişir</td></tr></tbody></table>`),
                        quiz(R`$|\vec a| = 2$, $|\vec b| = 6$ ve aralarındaki açı $30^\circ$ ise $|\vec a\times\vec b|$ kaçtır?`, ["6", R`$6\sqrt3$`, "12", "3"], 0, R`$2\cdot6\cdot\sin30^\circ = 12\cdot\frac12$.`),
                        quiz(R`$\vec a\times\vec b = \vec c$ ise $\vec b\times\vec a$ nedir?`, [R`$-\vec c$`, R`$\vec c$`, R`$\vec 0$`, R`$|\vec c|$`], 0, "Sıra değişince yön ters döner."),
                        quiz(R`$\vec a$ ile $\vec b$ paralel ise $\vec a\times\vec b$ nedir?`, ["Sıfır vektörü", R`$ab$`, R`$\vec a\cdot\vec b$`, "1"], 0, R`$\sin0^\circ = 0$.`),
                    ],
                },
                {
                    id: "vektorel-carpim-bilesen", title: "Bileşenlerle Vektörel Çarpım",
                    summary: "î×ĵ = k̂ döngüsü ve determinant yöntemi.",
                    blocks: [
                        simple(R`$${I} \to ${J} \to ${K} \to ${I}$ döngüsünü bir saat gibi düşün. <b>Döngü yönünde</b> çarparsan sonraki gelir ($${I}\times${J} = ${K}$), <b>ters yönde</b> çarparsan eksi işaretlisi gelir ($${J}\times${I} = -${K}$). Bir vektörün kendisiyle çarpımı sıfırdır.`),
                        formula("Birim vektörlerin vektörel çarpımı", R`$$${I}\times${I} = ${J}\times${J} = ${K}\times${K} = 0$$
                            $$${I}\times${J} = ${K},\qquad ${J}\times${K} = ${I},\qquad ${K}\times${I} = ${J}$$
                            $$${J}\times${I} = -${K},\qquad ${K}\times${J} = -${I},\qquad ${I}\times${K} = -${J}$$`),
                        formula("Determinant yöntemi", R`$$\vec a\times\vec b = \begin{vmatrix} ${I} & ${J} & ${K} \\ a_x & a_y & a_z \\ b_x & b_y & b_z \end{vmatrix}$$
                            $$= ${I}\,(a_yb_z - a_zb_y) - ${J}\,(a_xb_z - a_zb_x) + ${K}\,(a_xb_y - a_yb_x)$$`),
                        warn(R`Ortadaki ($${J}$) terimin önündeki <b>eksi</b> işaretini unutma! Ayrıca $\vec a\times\vec b = -\vec b\times\vec a$ olduğundan satırların sırası önemlidir.`),
                        ex(R`$\vec A = 2${I} - ${J} + 2${K}$ ve $\vec B = 3${I} + 4${J} - ${K}$ ise (a) $\vec C = \vec A\times\vec B$ = ? (b) $\sin\theta$ ve $\theta$ = ?`, [
                            R`(a) $\vec C = ${I}\,(A_yB_z - A_zB_y) - ${J}\,(A_xB_z - A_zB_x) + ${K}\,(A_xB_y - A_yB_x)$`,
                            R`$= ${I}\,[(-1)(-1) - 2\cdot4] - ${J}\,[2\cdot(-1) - 2\cdot3] + ${K}\,[2\cdot4 - (-1)\cdot3]$`,
                            R`$= ${I}\,[1 - 8] - ${J}\,[-2 - 6] + ${K}\,[8 + 3] = -7${I} + 8${J} + 11${K}$.`,
                            R`(b) $A = 3$, $B = \sqrt{26}$, $C = \sqrt{49 + 64 + 121} = \sqrt{234} = 3\sqrt{26}$.`,
                            R`$\sin\theta = \dfrac{C}{AB} = \dfrac{3\sqrt{26}}{3\sqrt{26}} = 1$.`,
                        ], R`$\vec C = -7${I} + 8${J} + 11${K}$, $\theta = 90^\circ$ ($\cos\theta = 0$, skaler çarpımla da uyumlu)`),
                        ex(R`$\vec A = 2${I} + 3${J} + ${K}$, $\vec B = -4${I} + 2${J} - ${K}$ ve $\vec C = 5${I} - 2${J}$ vektörleri veriliyor. (a) $\vec A\times\vec B$ = ? (b) $\vec C\times(\vec A + \vec B) = \vec C\times\vec A + \vec C\times\vec B$ olduğunu gösteriniz.`, [
                            R`(a) $\vec A\times\vec B = ${I}\,(3\cdot(-1) - 1\cdot2) - ${J}\,(2\cdot(-1) - 1\cdot(-4)) + ${K}\,(2\cdot2 - 3\cdot(-4)) = -5${I} - 2${J} + 16${K}$.`,
                            R`(b) $\vec A + \vec B = -2${I} + 5${J}$; $\;\vec C\times(\vec A + \vec B) = ${K}\,(5\cdot5 - (-2)(-2)) = 21${K}$.`,
                            R`$\vec C\times\vec A = -2${I} - 5${J} + 19${K}$ ve $\vec C\times\vec B = 2${I} + 5${J} + 2${K}$.`,
                            R`Toplam: $(-2 + 2)${I} + (-5 + 5)${J} + (19 + 2)${K} = 21${K}$ ✓`,
                        ], R`$\vec A\times\vec B = -5${I} - 2${J} + 16${K}$; dağılma özelliği sağlanır: $21${K} = 21${K}$`),
                        p(R`Kendi vektörlerinle denemek için <a href="#/vektor"><b>🧭 Vektör Hesap</b></a> sayfasını kullan: toplam, fark, nokta ve çapraz çarpımı adım adım gösterir ve 3B çizer.`),
                        quiz(R`$${J}\times${I}$ nedir?`, [R`$-${K}$`, R`$${K}$`, "0", "1"], 0, "Döngünün tersi: eksi işaretli."),
                        quiz(R`$(${I} + 2${J})\times(3${I} + ${J})$ nedir?`, [R`$-5${K}$`, R`$5${K}$`, R`$7${K}$`, R`$-7${K}$`], 0, R`$${K}\,(1\cdot1 - 2\cdot3) = -5${K}$.`),
                    ],
                },
            ],
        },
    ];

    global.CHAPTERS = global.CHAPTERS || {};
    global.CHAPTERS.vektorler = {
        no: 2, id: "vektorler", title: "Vektörler",
        intro: "Skaler ve vektörel nicelikler, geometrik toplama-çıkarma, bileşenler ve birim vektörler, skalerle çarpma, skaler (nokta) ve vektörel (çapraz) çarpım.",
        sections,
    };

    global.COURSE = {
        title: "Fizik I",
        source: "Genel Fizik I Ders Notları",
        chapters: [
            { no: 1, title: "Ölçme", sub: "3 alt konu · 6 ders", id: "olcme" },
            { no: 2, title: "Vektörler", sub: "7 alt konu · 12 ders", id: "vektorler" },
            { no: 3, title: "Bir Doğru Boyunca Hareket", sub: "8 alt konu · 10 ders", id: "dogrusal-hareket" },
            { no: 4, title: "İki ve Üç Boyutta Hareket", sub: "4 alt konu · 8 ders", id: "iki-boyutta-hareket" },
            { no: 5, title: "Kuvvet ve Hareket I", sub: "4 alt konu · 8 ders", id: "kuvvet-hareket-1" },
            { no: 6, title: "Kuvvet ve Hareket II", sub: "3 alt konu · 6 ders", id: "kuvvet-hareket-2" },
            { no: 7, title: "Kinetik Enerji ve İş", sub: "4 alt konu · 8 ders", id: "is-kinetik-enerji" },
            { no: 8, title: "Potansiyel Enerji ve Enerjinin Korunumu", sub: "5 alt konu · 8 ders", id: "potansiyel-enerji" },
            { no: 9, title: "Kütle Merkezi ve Çizgisel Momentum", sub: "7 alt konu · 9 ders", id: "momentum" },
            { no: 10, title: "Dönme", sub: "7 alt konu · 7 ders", id: "donme" },
            { no: 11, title: "Yuvarlanma, Tork ve Açısal Momentum", sub: "5 alt konu · 7 ders", id: "yuvarlanma-tork" },
            { no: 12, title: "Titreşimler", sub: "Basit harmonik hareket" },
            { no: 13, title: "Vize Sınavına Hazırlık", sub: "5 alt konu · 10 ders · 5 alıştırma", id: "vize-hazirlik" },
        ],
    };
})(window);
