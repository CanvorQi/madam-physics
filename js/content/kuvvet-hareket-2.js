/*
 * Bölüm 6 - Kuvvet ve Hareket II (Genel Fizik I Ders Notları, s. 124-141)
 * Statik ve kinetik sürtünme, sürtünmeli sistemler, merkezcil kuvvet ve uygulamaları.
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
        /* =========================== 6.1 =========================== */
        {
            no: "6.1", title: "Sürtünme Kuvveti", page: 125,
            lessons: [
                {
                    id: "statik-kinetik-surtunme", title: "Statik ve Kinetik Sürtünme",
                    summary: "0 ≤ fₛ ≤ μₛN; kayarken fₖ = μₖN (fₖ < fₛ,max).",
                    blocks: [
                        simple(R`Ağır bir dolabı itmeye başladığında önce hiç kıpırdamaz; biraz daha bastırınca birden “kopar” ve kaymaya başlar. Kaydıktan sonra onu itmeye devam etmek, ilk anda yerinden oynatmaktan <b>daha kolaydır</b>. Bu, statik sürtünmenin en büyük değerinin kinetik sürtünmeden büyük olmasından kaynaklanır.`),
                        def("Statik ve kinetik sürtünme", R`Yatay zeminde duran bir sandığı artan bir $F$ kuvvetiyle çekelim:
                            <ul>
                                <li>Sandık hareket etmediği sürece temas yüzeyinde $F$'yi dengeleyen bir $f_s$ kuvveti oluşur: <b>statik sürtünme kuvveti</b>. $F$ arttıkça $f_s$ de artar.</li>
                                <li>$F$ belli bir eşik değere ulaştığında hareket başlar ve sandık ivmelenir. Hareket başladıktan sonraki sürtünme kuvveti <b>kinetik sürtünme kuvveti</b> $f_k$'dir ve $f_k < f_{s,max}$'tır.</li>
                                <li>Sandığın sabit hızla gitmesini istiyorsak $F$'yi $f_k$'ya eşit olacak şekilde düşürmeliyiz.</li>
                            </ul>`),
                        formula("Sürtünme kuvvetinin özellikleri", R`<b>Özellik 1:</b> Yüzeyler birbirine göre hareketsizse statik sürtünme, uygulanan $F$'yi dengeler: $f_s = F$.
                            <b>Özellik 2:</b> $f_s$'nin büyüklüğü sabit değildir; $0$'dan $f_{s,max}$'a kadar değişir:
                            $$0 \le f_s \le f_{s,max} = \mu_s N$$
                            $\mu_s$: statik sürtünme katsayısı. $F > f_{s,max}$ olduğu anda cisim harekete başlar.
                            <b>Özellik 3:</b> Cisim hareket ederken sürtünme kinetiktir:
                            $$f_k = \mu_k N$$
                            $\mu_k$: kinetik sürtünme katsayısı.`),
                        tip(R`<ul><li>Statik ve kinetik sürtünme kuvvetleri <b>temas yüzeyine paraleldir</b>.</li>
                            <li>Kinetik sürtünme <b>harekete ters</b> yöndedir; statik sürtünme <b>kayma eğiliminin tersi</b> yönündedir.</li>
                            <li>$\mu_k$, hareket eden cismin <b>hızına bağlı değildir</b>.</li></ul>`, "Notlar"),
                        widget("frictionPull", "Sürtünme grafiği", R`$F$'yi yavaş yavaş artır. Mavi bölgede blok durur ve $f_s = F$'dir. $F$, $f_{s,max}$'ı geçtiği anda blok kayar ve sürtünme birden $f_k$'ya düşer (pembe çizgi).`, { m: 10, mus: 0.5, muk: 0.3, F: 20 }),
                        warn(R`$f_s = \mu_sN$ formülü <b>sadece kaymanın eşiğindeki</b> en büyük değeri verir. Cisim duruyorsa ve kaymanın eşiğinde değilse $f_s$'yi denge denkleminden bulmalısın ($f_s = F$ gibi).`),
                        quiz(R`10 kg'lık sandık için $\mu_s = 0{,}4$. Sandığa 30 N'luk yatay kuvvet uygulanırsa statik sürtünme kuvveti kaç N olur? ($g = 10$ m/s²)`, ["30 N", "40 N", "0", "70 N"], 0, R`$f_{s,max} = 40$ N > 30 N: sandık durur ve $f_s = F = 30$ N.`),
                        quiz(R`Aynı sandık ($\mu_k = 0{,}3$) kayarken sürtünme kuvveti kaç N'dur?`, ["30 N", "40 N", "3 N", "100 N"], 0, R`$f_k = 0{,}3 \times 100$.`),
                    ],
                },
            ],
        },

        /* =========================== 6.2 =========================== */
        {
            no: "6.2", title: "Sürtünmeli Sistemler", page: 128,
            lessons: [
                {
                    id: "surtunme-egik-duzlem", title: "Kritik Açı ve Yavaşlayan Cisimler",
                    summary: "Kayma eşiğinde μₛ = tan θ; yatayda yavaşlama a = −μₖ g.",
                    blocks: [
                        simple(R`Bir kitabı masaya koyup masayı yavaşça eğ. Belli bir açıya kadar kitap durur; o açıyı geçince kaymaya başlar. Bu “kritik açı” sadece yüzeylerin pürüzlülüğüne bağlıdır, kitabın ağırlığına değil!`),
                        ex(R`$m$ kütleli bir blok sürtünmeli eğik bir düzlem üzerindedir. Eğim açısı blok hareket edinceye kadar artırılıyor. Bloğun kaymaya başladığı kritik açı $\theta_k$ olduğuna göre statik sürtünme katsayısı $\mu_s$ nedir?`, [
                            R`Kritik durumda (kayma başlamadan hemen önce) $a = 0$ ve $f_s = f_{s,max}$.`,
                            R`$\sum F_x = mg\sin\theta - f_s = 0$, $\;\sum F_y = N - mg\cos\theta = 0$.`,
                            R`$f_s = mg\sin\theta_k$, $\;N = mg\cos\theta_k$ $\Rightarrow$ $\mu_s = \dfrac{f_{s,max}}{N} = \dfrac{\sin\theta_k}{\cos\theta_k}$.`,
                        ], R`$\mu_s = \tan\theta_k$`),
                        widget("incline", "Sürtünmeli eğik düzlem", R`$F = 0$ iken açıyı artır: blok $\tan\theta = \mu_s$ olana kadar durur. Sonra kayar ve ivmesi $g(\sin\theta - \mu_k\cos\theta)$ olur. $F$ ile bloğu yukarı itmeyi de dene.`, { th: 20, m: 5, F: 0, mus: 0.5, muk: 0.3 }),
                        formula("Sürtünmeli eğik düzlemde kayan blok", R`Blok aşağı kayıyorsa ($x$ eğim boyunca aşağı):
                            $$ma = mg\sin\theta - \mu_kmg\cos\theta \;\Rightarrow\; a = g(\sin\theta - \mu_k\cos\theta)$$`),
                        ex(R`Donmuş bir gölette bir buz hokeyi diskine $20$ m/s'lik bir ilk hız veriliyor. Disk buz üzerinde $115$ m yol aldıktan sonra duruyor. Disk ile buz arasındaki kinetik sürtünme katsayısı $\mu_k$ nedir? ($g = 9{,}8$ m/s²)`, [
                            R`$\sum F_y = N - mg = 0 \Rightarrow N = mg$.`,
                            R`$\sum F_x = -f_k = ma_x \Rightarrow -\mu_kmg = ma_x \Rightarrow a_x = -\mu_kg$.`,
                            R`$v^2 = v_0^2 + 2a_x\Delta x$: $\;0 = 400 + 2a_x(115) \Rightarrow a_x = -\dfrac{400}{230} \approx -1{,}74$ m/s².`,
                            R`$\mu_k = -\dfrac{a_x}{g} = \dfrac{1{,}74}{9{,}8}$.`,
                        ], R`$\mu_k \approx 0{,}177$`),
                        quiz(R`Bir blok $37^\circ$'lik eğik düzlemde kaymanın eşiğindedir. $\mu_s$ kaçtır? ($\tan37^\circ = 0{,}75$)`, ["0,75", "0,6", "0,8", "1,33"], 0, R`$\mu_s = \tan\theta_k$.`),
                        quiz(R`$\mu_k = 0{,}2$ olan yatay yüzeyde 10 m/s ile kaydırılan cisim kaç metre sonra durur? ($g = 10$ m/s²)`, ["25 m", "50 m", "10 m", "5 m"], 0, R`$a = -2$ m/s², $0 = 100 - 4\Delta x$.`),
                    ],
                },
                {
                    id: "surtunmeli-sistemler", title: "Makara, Eğik Kuvvet ve Üst Üste Bloklar",
                    summary: "Eğik çekişte N = mg − F sinθ; bloklar arası sürtünme kalası sürükler.",
                    blocks: [
                        simple(R`Bir valizi sapından yukarı doğru eğik çektiğinde onu biraz da kaldırmış olursun: yere daha az bastırır, yani normal kuvvet ve sürtünme azalır. Sürtünmeli problemlerde normal kuvveti her zaman dikkatle, düşey denge denkleminden bulmalısın.`),
                        ex(R`Pürüzlü yatay yüzeydeki $m_1$ kütleli blok, sürtünmesiz makaradan geçen bir iple asılı $m_2$ kütleli küresel cisme bağlıdır. $m_1$ bloğuna yatayla $\theta$ açısı yapan bir $F$ kuvveti (makaradan uzağa doğru) uygulanıyor. Kinetik sürtünme katsayısı $\mu_k$ ise sistemin ivmesini bulunuz ($m_2$ yukarı çıkıyor).`, [
                            R`$m_1$: $\;\sum F_x = F\cos\theta - T - f_k = m_1a$ (1); $\;\sum F_y = N + F\sin\theta - m_1g = 0 \Rightarrow N = m_1g - F\sin\theta$.`,
                            R`Sürtünme: $f_k = \mu_kN = \mu_k(m_1g - F\sin\theta)$.`,
                            R`$m_2$: $\;\sum F_y = T - m_2g = m_2a \Rightarrow T = m_2(g + a)$.`,
                            R`Bunları (1)'de yerine koy: $F\cos\theta - m_2(g + a) - \mu_k(m_1g - F\sin\theta) = m_1a$.`,
                        ], R`$a = \dfrac{F(\cos\theta + \mu_k\sin\theta) - (m_2 + \mu_km_1)g}{m_1 + m_2}$`),
                        widget("pulley", "Masadaki sürtünmeli blok", R`Eğim açısını $0^\circ$'de bırakırsan masa üzerindeki blok olur. $\mu_k$'yı artır: sürtünme büyüdükçe ivme azalır; yeterince büyükse sistem hiç hareket etmez.`, { mode: "incline", m1: 3, m2: 5, th: 0, muk: 0.2, friction: true }),
                        ex(R`Kütlesi 40 kg olan bir kalas sürtünmesiz yatay düzlemde, üzerinde 10 kg'lık blok ile birlikte hareketsiz durmaktadır. Blok ile kalas arasında $\mu_s = 0{,}6$ ve $\mu_k = 0{,}4$'tür. Bloğa 100 N'luk yatay $F$ kuvveti uygulanıyor. Bloğun ve kalasın ivmelerini bulunuz. ($g = 9{,}8$ m/s²)`, [
                            R`Önce birlikte hareket edip etmeyeceklerine bak: $f_{s,max} = \mu_sm_2g = 0{,}6(10)(9{,}8) = 58{,}8$ N.`,
                            R`$F = 100$ N $> f_{s,max}$ olduğundan blok kalas üzerinde kayar; aradaki sürtünme <b>kinetiktir</b>.`,
                            R`$N = m_2g = 98$ N, $\;f_k = 0{,}4 \times 98 = 39{,}2$ N.`,
                            R`Kalas ($m_1$): ona etkiyen tek yatay kuvvet $f_k$ (bloğun hareket yönünde): $a_1 = \dfrac{39{,}2}{40} = 0{,}98$ m/s².`,
                            R`Blok ($m_2$): $F - f_k = m_2a_2 \Rightarrow a_2 = \dfrac{100 - 39{,}2}{10} = 6{,}08$ m/s².`,
                        ], R`Blok: $6{,}08$ m/s², kalas: $0{,}98$ m/s² (aynı yönde)`),
                        warn(R`Bu tür problemlerde önce “birlikte hareket ederler mi?” diye kontrol et. (Tam olarak doğru test: ortak ivme $a = F/(m_1 + m_2)$ için kalası sürüklemek gereken kuvvet $m_1a$, $f_{s,max}$'ı aşıyor mu? Burada $a = 2$ m/s², $m_1a = 80$ N > $58{,}8$ N: kayma var.)`),
                        quiz(R`10 kg'lık bloğa yatayla $37^\circ$ yukarı 50 N'luk kuvvet uygulanıyor. Normal kuvvet kaçtır? ($g = 10$ m/s², $\sin37^\circ = 0{,}6$)`, ["70 N", "100 N", "130 N", "60 N"], 0, R`$N = 100 - 50 \times 0{,}6$.`),
                        quiz("Üst üste duran iki bloktan alttakini harekete geçiren kuvvet hangisidir (yüzey sürtünmesizse)?", ["İki blok arasındaki sürtünme", "Alttaki bloğun ağırlığı", "Normal kuvvet", "Hiçbiri, hareket etmez"], 0, "Üstteki blok alttakini sürtünmeyle sürükler."),
                    ],
                },
            ],
        },

        /* =========================== 6.3 =========================== */
        {
            no: "6.3", title: "Düzgün Dairesel Hareket ve Merkezcil Kuvvet", page: 133,
            lessons: [
                {
                    id: "merkezcil-kuvvet", title: "Merkezcil Kuvvet, Düz ve Eğimli Viraj",
                    summary: "F = m v² / r; düz virajda sürtünme, eğimli virajda N sağlar.",
                    blocks: [
                        simple(R`Bir arabanın virajı dönebilmesi için birinin onu sürekli virajın merkezine doğru “itmesi” gerekir. Düz bir yolda bu işi lastiklerle yol arasındaki <b>sürtünme</b> yapar. Yol buzluysa sürtünme olmaz ve araba dümdüz kayar. Bu yüzden hızlı virajlarda yol içe doğru <b>eğimli</b> yapılır.`),
                        formula("Merkezcil kuvvet", R`Düzgün dairesel hareket yapan bir cismin ivmesi $a = v^2/r$'dir ve merkeze doğrudur. Newton'un ikinci yasasına göre cisme etkiyen net kuvvet de merkeze doğrudur:
                            $$F = m\frac{v^2}{r}$$
                            Bu kuvvete <b>merkezcil kuvvet</b> denir.`),
                        warn(R`Merkezcil kuvvet <b>yeni bir kuvvet değildir</b>; dönen cisme etkiyen kuvvetlerin merkeze doğru olan <b>net</b> bileşenidir. Duruma göre sürtünme, normal kuvvet, ip gerilmesi ya da yerçekimi olabilir. Serbest cisim diyagramına ayrıca “merkezcil kuvvet” diye bir ok çizme!`),
                        ex(R`Kütlesi $m$ olan bir yarış arabası düz (yatay) bir yolda $R$ yarıçaplı bir virajı $v$ hızıyla dönmek istiyor. Araba ile yol arasındaki sürtünme kuvvetini belirleyiniz.`, [
                            R`Serbest cisim diyagramı: düşeyde $N$ ve $mg$ (birbirini dengeler), yatayda sadece sürtünme.`,
                            R`Merkeze doğru olan net kuvvet <b>statik sürtünme</b> $f_s$'dir (lastik yola göre kaymaz): $F_{net,r} = f_s = \dfrac{mv^2}{R}$.`,
                            R`Savrulmadan dönmek için $f_s \le \mu_smg$ olmalı: $v_{max} = \sqrt{\mu_sgR}$.`,
                        ], R`$f_s = \dfrac{mv^2}{R}$ (statik sürtünme merkezcil kuvvettir)`),
                        ex(R`Tamamen buzla kaplı (sürtünmesiz), 50 m yarıçaplı bir virajı 13,4 m/s hızla geçmek için yolun eğim açısı kaç derece olmalıdır? ($g = 9{,}8$ m/s²)`, [
                            R`Sürtünme yok: merkezcil kuvveti $N$'nin yatay bileşeni sağlar.`,
                            R`$\sum F_r = N\sin\theta = \dfrac{mv^2}{R}$ (1); $\;\sum F_y = N\cos\theta - mg = 0 \Rightarrow N\cos\theta = mg$ (2).`,
                            R`(1)/(2): $\tan\theta = \dfrac{v^2}{gR} = \dfrac{13{,}4^2}{9{,}8 \times 50} \approx 0{,}37$.`,
                        ], R`$\theta \approx 20{,}1^\circ$`),
                        widget("bankedCurve", "Eğimli viraj", R`Örnekteki durum: $R = 50$ m, $\theta = 20^\circ$, sürtünme yok. Hızı değiştir: ideal hızdan saparsan araç kayar. Sonra $\mu_s$'yi artır ve güvenli hız aralığının genişlediğini gör.`, { R: 50, v: 13.4, th: 20, mus: 0 }),
                        quiz(R`1000 kg'lık bir araba 20 m yarıçaplı düz virajı 10 m/s ile dönüyor. Gereken sürtünme kuvveti kaçtır?`, ["5000 N", "500 N", "2000 N", "10 000 N"], 0, R`$F = mv^2/r = 1000 \cdot 100/20$.`),
                        quiz(R`$\mu_s = 0{,}5$ olan düz bir virajda ($R = 80$ m) savrulmadan dönülebilecek en büyük hız kaçtır? ($g = 10$ m/s²)`, ["20 m/s", "40 m/s", "10 m/s", "28 m/s"], 0, R`$v = \sqrt{\mu_sgR} = \sqrt{400}$.`),
                    ],
                },
                {
                    id: "rotor-dikey-cember", title: "Rotor, Düşey Çember ve Konik Sarkaç",
                    summary: "Rotorda N, düşey çemberin tepesinde mg, konik sarkaçta T sinθ merkezcildir.",
                    blocks: [
                        simple(R`Lunaparktaki dönen silindirde (rotor) zemin çekilir ama sen duvara yapışık kalırsın. Lunapark trenindeki çember döngüsünün tepesinde baş aşağı olduğun hâlde düşmezsin. Her iki durumda da sırrın adı aynı: yeterince <b>hızlı</b> dönmek.`),
                        ex(R`Rotor, ekseni etrafında $v$ hızıyla dönen $R$ yarıçaplı içi boş bir silindirdir. Kütlesi $m$ olan bir çocuk sırtını duvara yaslamış durumdadır. Silindir dönmeye başlıyor ve belirli bir hıza ulaşınca tabanı aniden düştüğü hâlde çocuk duvarda tutulu kalıyor. Statik sürtünme katsayısı $\mu_s$ ise rotorun minimum hızı ne olmalıdır?`, [
                            R`Serbest cisim diyagramı: normal kuvvet $N$ yatay ve merkeze doğru, yani merkezcil kuvvettir: $N = \dfrac{mv^2}{R}$ (Eş-1).`,
                            R`Düşeyde: $f_s - mg = 0$; kaymanın eşiğinde $f_s = \mu_sN \Rightarrow mg = \mu_sN$ (Eş-2).`,
                            R`Birleştir: $mg = \mu_s\dfrac{mv^2}{R} \Rightarrow v^2 = \dfrac{Rg}{\mu_s}$.`,
                        ], R`$v_{min} = \sqrt{\dfrac{Rg}{\mu_s}}$ (çocuğun kütlesinden bağımsız!)`),
                        ex(R`Çember şeklindeki bir platformun yarıçapı $R$'dir. Platformun en tepesinde sürücünün düşmemesi için o andaki hızı ne olmalıdır?`, [
                            R`Tepe noktasında $mg$ ve $N$ ikisi de <b>aşağı</b> (merkeze) doğrudur: $N + mg = \dfrac{mv^2}{R}$.`,
                            R`Minimum hızda sürücü platformla temasını kesmek üzeredir: $N = 0$. Tek kuvvet $mg$'dir ve merkezcildir.`,
                            R`$mg = \dfrac{mv_{min}^2}{R}$.`,
                        ], R`$v_{min} = \sqrt{Rg}$`),
                        ex(R`Kütlesi $0{,}5$ kg olan bir taş, $1{,}5$ m uzunluğundaki bir ipin ucuna bağlanmış ve yatay bir düzlemde döndürülmektedir. İp en fazla 50 N'luk kuvvete dayanabildiğine göre, ip kopmadan hemen önceki hız ne olur?`, [
                            R`İpteki gerilme merkezcil kuvvettir: $T = \dfrac{mv^2}{r}$.`,
                            R`$v_{max} = \sqrt{\dfrac{rT_{max}}{m}} = \sqrt{\dfrac{1{,}5 \times 50}{0{,}5}} = \sqrt{150}$.`,
                        ], R`$v_{max} \approx 12{,}2$ m/s`),
                        ex(R`<b>Konik sarkaç:</b> Kütlesi $m$ olan bir cisim $L$ uzunluğundaki bir ipin ucunda, ip düşeyle $\theta$ açısı yapacak şekilde yatayda $r$ yarıçaplı çembersel yörüngede $v$ hızıyla dönmektedir. Cismin hızını bilinen nicelikler cinsinden ifade ediniz.`, [
                            R`Düşey: $T\cos\theta = mg$; $\;$Yatay (merkezcil): $T\sin\theta = \dfrac{mv^2}{r}$.`,
                            R`Taraf tarafa böl: $\tan\theta = \dfrac{v^2}{rg} \Rightarrow v = \sqrt{rg\tan\theta}$.`,
                            R`$r = L\sin\theta$ olduğundan: $v = \sqrt{Lg\sin\theta\tan\theta}$.`,
                        ], R`$v = \sqrt{gL\sin\theta\tan\theta}$`),
                        formula("Düşey çemberde ip gerilmesi", R`$m$ kütleli cisim, $R$ uzunluğundaki ipin ucunda düşey düzlemde dönüyor; ip düşeyle (alt noktadan) $\theta$ açısı yaptığında hız $v$ ise:
                            $$\sum F_t = mg\sin\theta = ma_t \Rightarrow a_t = g\sin\theta\quad(\text{hızdaki değişimin kaynağı})$$
                            $$\sum F_r = T - mg\cos\theta = m\frac{v^2}{R} \Rightarrow T = m\left(\frac{v^2}{R} + g\cos\theta\right)$$
                            Alt noktada ($\theta = 0$): $T_{alt} = m\left(\dfrac{v^2}{R} + g\right)$; üst noktada ($\theta = 180^\circ$): $T_{üst} = m\left(\dfrac{v^2}{R} - g\right)$.`),
                        widget("verticalCircle", "Düşey çemberde gerilme", R`Açıyı ve o andaki hızı değiştir. Üst noktada ($180^\circ$) hızı $\sqrt{gR}$'nin altına düşürürsen $T$ negatif çıkar: ip gevşer.`, { R: 1, m: 0.5, v: 4, th: 0 }),
                        quiz(R`$R = 2{,}5$ m yarıçaplı bir döngünün tepesinden düşmeden geçmek için en küçük hız kaçtır? ($g = 10$ m/s²)`, ["5 m/s", "25 m/s", "2,5 m/s", "10 m/s"], 0, R`$v = \sqrt{gR} = \sqrt{25}$.`),
                        quiz("Düşey çemberde dönen bir taşın ipindeki gerilme nerede en büyüktür?", ["Alt noktada", "Üst noktada", "Yatay konumda", "Her yerde aynıdır"], 0, R`Altta $T = m(v^2/R + g)$: hem hız en büyük hem de $g$ eklenir.`),
                    ],
                },
                {
                    id: "ivmeli-vagon", title: "İvmeli Vagondaki Sarkaç",
                    summary: "Dış gözlemci: a = g tan θ; içerideki gözlemci hayali kuvvet görür.",
                    blocks: [
                        simple(R`Otobüs hızlanırken tavandaki tutamaklar geriye doğru eğilir. Dışarıdan bakan biri için bunun sebebi açıktır: tutamağı ileri ivmelendiren tek şey ipin eğik gerilmesidir. Otobüsün içindeki biri ise sanki tutamakları geriye iten <b>görünmez bir kuvvet</b> varmış gibi hisseder.`),
                        ex(R`Kütlesi $m$ olan bir cisim, sağa doğru $a$ ivmesiyle hareket eden bir yük vagonunun tavanına asılıdır; ip düşeyle $\theta$ açısı yapıyor. (a) Vagonun dışındaki durgun bir gözlemciye göre aracın ivmesi nedir? (b) Vagonun içindeki bir gözlemciye göre durumu inceleyiniz.`, [
                            R`(a) Dış gözlemci (eylemsiz çerçeve): $\sum F_x = T\sin\theta = ma$, $\;\sum F_y = T\cos\theta - mg = 0$.`,
                            R`Taraf tarafa böl: $a = g\tan\theta$. Sarkacın açısını ölçerek vagonun ivmesini bulabiliriz (ivmeölçer!).`,
                            R`(b) İç gözlemci için cisim duruyor. Newton yasasını korumak için sola doğru bir <b>hayali kuvvet</b> $f_{hayali} = ma$ eklemesi gerekir: $\sum F_x = T\sin\theta - f_{hayali} = 0$, $\;T\cos\theta = mg$.`,
                            R`Yine $f_{hayali} = mg\tan\theta = ma$ bulunur.`,
                        ], R`$a = g\tan\theta$`),
                        tip(R`Hayali (sanal) kuvvetler sadece <b>ivmeli</b> (eylemsiz olmayan) çerçevelerde ortaya çıkar ve bir etki-tepki çifti yoktur. Problemleri mümkün olduğunca durgun (eylemsiz) bir gözlemcinin gözünden çözmek daha güvenlidir.`),
                        quiz(R`İvmeli bir vagonda sarkaç düşeyle $45^\circ$ açı yapıyor. Vagonun ivmesi kaçtır? ($g = 10$ m/s²)`, ["10 m/s²", "5 m/s²", "7,1 m/s²", "0"], 0, R`$a = g\tan45^\circ$.`),
                        quiz("Vagon sabit hızla giderken tavandaki sarkaç nasıl durur?", ["Düşey", "İleri eğik", "Geri eğik", "Yatay"], 0, R`$a = 0 \Rightarrow \tan\theta = 0$.`),
                    ],
                },
            ],
        },
    ];

    global.CHAPTERS = global.CHAPTERS || {};
    global.CHAPTERS["kuvvet-hareket-2"] = {
        no: 6, id: "kuvvet-hareket-2", title: "Kuvvet ve Hareket II",
        intro: "Statik ve kinetik sürtünme, sürtünme katsayıları, kritik açı, sürtünmeli sistemler, merkezcil kuvvet, düz ve eğimli viraj, rotor, düşey çember, konik sarkaç ve ivmeli vagon.",
        sections,
    };
})(window);
