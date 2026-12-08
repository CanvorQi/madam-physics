/*
 * Bölüm 5 - Kuvvet ve Hareket I (Genel Fizik I Ders Notları, s. 104-123)
 * Newton'un hareket yasaları, temel kuvvetler, serbest cisim diyagramı ve uygulamalar.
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
        /* =========================== 5.1 =========================== */
        {
            no: "5.1", title: "Newton'un Birinci ve İkinci Yasası", page: 105,
            lessons: [
                {
                    id: "eylemsizlik-yasasi", title: "Birinci Yasa: Eylemsizlik",
                    summary: "Net kuvvet yoksa cisim durumunu korur.",
                    blocks: [
                        simple(R`Şimdiye kadar cisimlerin <b>nasıl</b> hareket ettiğini tanımladık; şimdi <b>neden</b> öyle hareket ettiğini soruyoruz. Cevap: <b>kuvvet</b>. Ama dikkat: kuvvet hareketi sürdürmek için değil, <b>hareketi değiştirmek</b> için gerekir. Buz üzerinde kaydırdığın bir disk neredeyse hiç durmaz; onu durduran şey sürtünme kuvvetidir.`),
                        def("Newton yasalarının geçerlilik sınırları", R`Newton yasaları klasik mekaniğin temelidir ve yıldız ve gezegenlerin hareketleri gibi geniş bir aralıktaki olguları açıklar. Ancak iki durumda geçersizdir:
                            <ol>
                                <li>Cisimlerin hızları <b>ışık hızına çok yakınsa</b> (%99 veya üzeri): Einstein'ın <b>özel görelilik</b> teorisi (1905) kullanılır.</li>
                                <li>İncelenen cismin boyutları <b>çok küçükse</b> (elektron, proton, nötron, atom): <b>kuantum mekaniği</b> (1926) kullanılır.</li>
                            </ol>`),
                        def("Newton'un birinci yasası (eylemsizlik yasası)", R`Newton'dan önce, bir cismin sabit hızla hareket etmesi için ona sürekli bir kuvvet etkimesi gerektiği düşünülüyordu; durgunluk cismin “doğal durumu” sayılıyordu. Bu hata, <b>sürtünmenin de bir kuvvet</b> olduğu anlaşılmadan önceydi.
                            <ul>
                                <li>Pürüzlü bir yüzeyde $v_0$ ilk hızıyla kaydırılan cisim bir süre sonra durur; daha pürüzsüz bir yüzeyde çok daha geç durur.</li>
                                <li>Uzayda sürtünme olmadığından ay ve gezegenler hareketlerini sürdürür.</li>
                            </ul>
                            <b>Bir cisme net bir kuvvet etkimiyorsa, cisim durumunu korur: durgunsa durmaya, hareketliyse aynı hızla düzgün doğrusal hareketine devam eder.</b>`),
                        tip(R`“Net kuvvet sıfır” ile “hiç kuvvet yok” aynı şey değildir. Masada duran kitaba hem ağırlık hem de masanın tepkisi etki eder; ikisi birbirini dengelediği için net kuvvet sıfırdır ve kitap durgun kalır.`),
                        quiz("Sabit hızla düz bir yolda giden bir araca etkiyen net kuvvet hakkında ne söylenebilir?", ["Sıfırdır", "Hareket yönündedir", "Harekete zıttır", "Ağırlığa eşittir"], 0, "Hız (büyüklük ve yön) sabitse ivme sıfır, dolayısıyla net kuvvet sıfırdır."),
                        quiz("Otobüs aniden fren yaptığında yolcuların öne doğru savrulmasının nedeni nedir?", ["Eylemsizlik", "Sürtünme", "Yerçekimi", "Etki-tepki"], 0, "Yolcunun gövdesi önceki hızını korumaya çalışır."),
                    ],
                },
                {
                    id: "ikinci-yasa", title: "Kuvvet, Kütle ve İkinci Yasa",
                    summary: "F_net = m a; kuvvetler vektörel olarak toplanır.",
                    blocks: [
                        simple(R`Boş bir alışveriş arabasını itmek kolaydır, dolu olanı zordur. Aynı itme kuvveti, kütlesi küçük olan cisme <b>daha büyük</b> ivme kazandırır. Newton'un ikinci yasası tam olarak bunu söyler: ivme kuvvetle doğru, kütleyle ters orantılıdır.`),
                        def("Kuvvet ve newton", R`Bir cisme etkiyen kuvvet, sebep olduğu <b>ivmenin ölçülmesiyle</b> belirlenebilir. Sürtünmesiz bir yüzey üzerindeki $m = 1$ kg'lık cisme uygulanan kuvvet, cismin ivmesi $a = 1$ m/s² olacak şekilde ayarlanırsa bu kuvvet <b>1 newton</b> (N)'dur:
                            $$1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$$`),
                        def("Kütle", R`Kütle cisme özgü bir sabittir ve cisimdeki madde miktarının bir ölçüsüdür; cisme etkiyen kuvvet ile bu kuvvetin sebep olduğu ivmeyi birbirine bağlar. $m_0 = 1$ kg'lık cisme $F = 1$ N uygulandığında $a_0 = 1$ m/s² oluşur. Aynı kuvvet $m_X$ kütleli cisme $a_X$ ivmesi kazandırırsa:
                            $$m_X a_X = m_0 a_0 \;\Rightarrow\; m_X = m_0\frac{a_0}{a_X}$$
                            Böylece $a_X$ ölçülerek herhangi bir cismin kütlesi belirlenebilir.`),
                        formula("Newton'un ikinci yasası", R`<b>Bir cisme etkiyen net kuvvet ile cisme kazandırdığı ivme doğru orantılıdır ve orantı sabiti o cismin kütlesidir:</b>
                            $$\vec F_{net} = m\,\vec a$$
                            Bileşenler cinsinden: $\;F_{net,x} = ma_x,\quad F_{net,y} = ma_y,\quad F_{net,z} = ma_z$
                            Cisme $\vec F_A$, $\vec F_B$, $\vec F_C$ gibi çok sayıda kuvvet etkiyorsa net kuvvet bunların <b>vektörel toplamıdır</b>: $\vec F_{net} = \vec F_A + \vec F_B + \vec F_C$.`),
                        ex(R`Kütlesi $0{,}3$ kg olan bir hokey diski sürtünmesiz bir yüzeyde kayıyor. Diske $F_1 = 5$ N ($+x$ ekseninin $20^\circ$ altında) ve $F_2 = 8$ N ($+x$ ekseninin $60^\circ$ üstünde) kuvvetleri etkiyor. (a) Diskin ivmesinin büyüklüğünü ve yönünü bulunuz. (b) İvmeyi sıfır yapacak üçüncü kuvvet ne olmalıdır?`, [
                            R`(a) $a_x = \dfrac{\sum F_x}{m} = \dfrac{5\cos20^\circ + 8\cos60^\circ}{0{,}3} = \dfrac{4{,}70 + 4}{0{,}3} \approx 29$ m/s².`,
                            R`$a_y = \dfrac{\sum F_y}{m} = \dfrac{-5\sin20^\circ + 8\sin60^\circ}{0{,}3} = \dfrac{-1{,}71 + 6{,}93}{0{,}3} \approx 17{,}4$ m/s².`,
                            R`$a = \sqrt{29^2 + 17{,}4^2} \approx 33{,}8$ m/s², $\;\theta = \tan^{-1}\dfrac{17{,}4}{29} \approx 31^\circ$.`,
                            R`(b) $\vec a = 0$ için $\vec F_1 + \vec F_2 + \vec F_3 = 0$: $\;F_{3x} = -(4{,}70 + 4) \approx -8{,}7$ N, $\;F_{3y} = -(-1{,}71 + 6{,}93) \approx -5{,}2$ N.`,
                        ], R`(a) $a \approx 33{,}8$ m/s², $\theta \approx 31^\circ$; (b) $\vec F_3 = -8{,}7\,\hat i - 5{,}2\,\hat j$ N`),
                        widget("vecSum", "Diske etkiyen kuvvetlerin toplamı", R`Yukarıdaki örneğin kuvvetleri (büyüklük N, açı +x ekseninden). Net kuvveti $m = 0{,}3$ kg'a bölersen ivmeyi bulursun. (b) şıkkı için bir kuvvet ekleyip $R$'yi sıfırlamayı dene: $F_3 \approx 10{,}1$ N, $\approx 211^\circ$.`, { vecs: [[5, -20], [8, 60]], names: ["F₁", "F₂", "F₃", "F₄"], unit: "N" }),
                        quiz(R`2 kg'lık bir cisme 10 N'luk net kuvvet etkiyor. İvmesi kaçtır?`, ["5 m/s²", "20 m/s²", "0,2 m/s²", "12 m/s²"], 0, R`$a = F/m$.`),
                        quiz(R`Aynı kuvvet kütlesi üç katı olan bir cisme uygulanırsa ivme nasıl değişir?`, ["1/3'üne iner", "3 katına çıkar", "Değişmez", "9 katına çıkar"], 0, R`$a \propto 1/m$.`),
                    ],
                },
            ],
        },

        /* =========================== 5.2 =========================== */
        {
            no: "5.2", title: "Sık Karşılaşılan Kuvvetler", page: 109,
            lessons: [
                {
                    id: "yercekimi-agirlik", title: "Yerçekimi Kuvveti ve Ağırlık",
                    summary: "W = mg; kütle değişmez, ağırlık yerçekimine göre değişir.",
                    blocks: [
                        simple(R`Kütlen Ay'da da 60 kg'dır; ama Ay'da tartıya çıksan çok daha az bir sayı görürsün. Çünkü tartı <b>ağırlığı</b>, yani seni çeken kuvveti ölçer ve Ay seni Dünya'dan yaklaşık altı kat daha zayıf çeker.`),
                        def("Yerçekimi kuvveti", R`Bir cisme Dünya tarafından uygulanan kuvvettir; Dünya'nın merkezine doğrudur. Newton'un ikinci yasasına göre ($a = g$, aşağı):
                            $$\vec F_g = m\vec g = -mg\,\hat j \;\Rightarrow\; F_g = mg$$`),
                        formula("Evrensel kütle çekim yasası", R`Bir nokta kütle ($m_1$) diğer bir nokta kütleyi ($m_2$), kütlelerin çarpımıyla doğru, aralarındaki uzaklığın ($r$) karesiyle ters orantılı bir kuvvetle çeker:
                            $$F = G\,\frac{m_1 m_2}{r^2},\qquad G = 6{,}67 \times 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$$
                            Kütlelerden ve uzaklıktan bağımsız olarak $|\vec F_1|$ ve $|\vec F_2|$ kuvvetlerinin büyüklükleri <b>her zaman eşittir</b>.`),
                        def("Ağırlık", R`Bir cismin ağırlığı, cismin serbest düşmesini engelleyecek minimum kuvvetin büyüklüğüdür ve her zaman yerin merkezine doğrudur. Diğer bir deyişle, cisme etkiyen yerçekimi kuvvetidir:
                            $$W = F_g = mg$$`),
                        warn(R`<b>Ağırlık ve kütle farklı niceliklerdir.</b> Kütle (kg) cisme özgüdür ve her yerde aynıdır; ağırlık (N) bir kuvvettir ve yerçekiminin farklı olduğu yerlerde değişir. Örneğin Ay'da $g_{Ay} \approx 1{,}7$ m/s².`),
                        ex(R`Kütlesi 60 kg olan bir astronotun (a) Dünya'daki ($g = 9{,}8$ m/s²) ve (b) Ay'daki ($g_{Ay} = 1{,}7$ m/s²) ağırlığını bulunuz.`, [
                            R`(a) $W = mg = 60 \times 9{,}8 = 588$ N.`,
                            R`(b) $W_{Ay} = 60 \times 1{,}7 = 102$ N. Kütle yine 60 kg'dır.`,
                        ], R`(a) $588$ N, (b) $102$ N`),
                        ex(R`Kütleleri 50 kg ve 70 kg olan iki öğrenci arasındaki uzaklık 1 m'dir. Aralarındaki kütle çekim kuvvetini bulunuz.`, [
                            R`$F = G\dfrac{m_1m_2}{r^2} = 6{,}67 \times 10^{-11} \times \dfrac{50 \times 70}{1^2}$.`,
                            R`$F \approx 2{,}3 \times 10^{-7}$ N: günlük hayatta fark edilemeyecek kadar küçük!`,
                        ], R`$F \approx 2{,}3 \times 10^{-7}$ N`),
                        quiz("İki cisim arasındaki uzaklık iki katına çıkarılırsa kütle çekim kuvveti nasıl değişir?", ["1/4'üne iner", "Yarıya iner", "2 katına çıkar", "Değişmez"], 0, R`$F \propto 1/r^2$.`),
                        quiz("Ay'a giden bir astronot için hangisi doğrudur?", ["Kütlesi aynı, ağırlığı azalır", "Kütlesi ve ağırlığı azalır", "Kütlesi azalır, ağırlığı aynı", "İkisi de değişmez"], 0, "Kütle cisme özgüdür; ağırlık g'ye bağlıdır."),
                    ],
                },
                {
                    id: "normal-surtunme-gerilme", title: "Normal Kuvvet, Sürtünme ve Gerilme",
                    summary: "Değme kuvvetleri: yüzeye dik N, yüzeye paralel f; ipte T.",
                    blocks: [
                        simple(R`Masaya bir kitap koyduğunda masa hafifçe çöker (gözle görülmez) ve kitabı yukarı doğru iter. Kitabı kaydırmaya çalışırsan yüzeyler arasında bir direnç hissedersin. Bir iple çektiğinde de ip boyunca bir çekme kuvveti oluşur. Bunların hepsi <b>temas</b> sayesinde oluşan kuvvetlerdir.`),
                        def("Değme (temas) kuvvetleri", R`Birbiriyle temas hâlindeki yüzeyler arasında oluşur. İki türü vardır:
                            <ul><li>Temas yüzeyine <b>dik</b> olan <b>normal kuvvet</b> ($\vec N$),</li>
                            <li>Temas yüzeyine <b>paralel</b> olan <b>sürtünme kuvveti</b> ($\vec f$).</li></ul>`),
                        formula("Normal kuvvet", R`Bir cisim bulunduğu yüzeye baskı uygularsa yüzey deforme olur ve cisme temas yüzeyine dik yönde normal kuvvet uygular. Masa üzerinde duran $m$ kütleli bir blok için:
                            $$\sum F_y = N - mg = ma_y = 0 \;\Rightarrow\; N = mg$$`),
                        warn(R`$N = mg$ her zaman doğru <b>değildir</b>! Sadece yatay yüzeyde, düşeyde başka kuvvet yokken geçerlidir. Eğik düzlemde $N = mg\cos\theta$, asansörde $N = m(g + a)$ olur. Her seferinde düşey (veya yüzeye dik) yönde Newton'un ikinci yasasını yaz.`),
                        def("Sürtünme kuvveti", R`Bir cismi bulunduğu yüzey üzerinde harekete zorlarsak bir dirençle karşılaşırız. Bu direnç <b>sürtünme</b> olarak bilinir ve <b>kayma eğilimine ters yöndedir</b>. (Ayrıntılar Bölüm 6'da.)`),
                        def("Gerilme kuvveti", R`Bir cisme bağlı olan ipte oluşan kuvvettir ($\vec T$):
                            <ol><li>Her zaman ip boyunca yönelir.</li>
                            <li>Her zaman cismi <b>çekecek</b> yöndedir (ip itemez).</li>
                            <li>İp üzerindeki her noktada aynı büyüklüktedir.</li></ol>
                            <b>Kabuller:</b> (a) ipin kütlesi bağlı olduğu cisimlerinkine göre çok küçüktür, (b) ip uzamasızdır, (c) makara kullanılıyorsa makara sürtünmesiz ve kütlesi ihmal edilebilir.`),
                        quiz(R`5 kg'lık bir kutu yatay masada duruyor ve kutunun üstüne aşağı doğru 20 N'luk bir kuvvetle bastırılıyor. Normal kuvvet kaç N'dur? ($g = 10$ m/s²)`, ["70 N", "50 N", "30 N", "20 N"], 0, R`$N - 50 - 20 = 0$.`),
                        quiz("Gerilme kuvveti için hangisi yanlıştır?", ["İp cismi itebilir", "İp boyunca yönelir", "Kütlesiz ipte her noktada aynıdır", "Cismi çeker"], 0, "İp sadece çekebilir."),
                    ],
                },
            ],
        },

        /* =========================== 5.3 =========================== */
        {
            no: "5.3", title: "Newton'un Üçüncü Yasası", page: 118,
            lessons: [
                {
                    id: "etki-tepki", title: "Etki-Tepki Yasası",
                    summary: "F_BC = −F_CB: kuvvetler hep çift hâlinde, farklı cisimlere etki eder.",
                    blocks: [
                        simple(R`Kaykay üzerindeyken duvarı itersen sen geriye gidersin: duvar da seni itmiştir. Kuvvetler hep <b>çift</b> hâlinde ortaya çıkar. Sen duvara ne kadar kuvvet uygularsan, duvar da sana aynı büyüklükte ama ters yönde kuvvet uygular.`),
                        formula("Newton'un üçüncü yasası", R`<b>İki cisim arasındaki etkileşme kuvvetlerinin büyüklükleri aynı, yönleri terstir.</b> $B$ bloğuna yaslanmış bir $C$ cismi için, $B$'nin $C$'ye uyguladığı kuvvet $\vec F_{CB}$, $C$'nin $B$'ye uyguladığı kuvvet $\vec F_{BC}$ ise:
                            $$\vec F_{BC} = -\vec F_{CB}$$
                            Benzer şekilde Dünya ($E$) ile bir cisim ($C$) arasında: $\vec F_{CE} = -\vec F_{EC}$.`),
                        warn(R`Etki ve tepki kuvvetleri <b>farklı cisimlere</b> etki ettiği için <b>birbirini dengelemez</b>! Masadaki kitapta ağırlık ($mg$) ile normal kuvvet ($N$) bir etki-tepki çifti <b>değildir</b>; ikisi de kitaba etki eder. Ağırlığın tepkisi, kitabın Dünya'yı yukarı çektiği kuvvettir.`),
                        ex(R`Bir at arabayı çekiyor. “Araba da atı aynı kuvvetle geri çekiyorsa sistem nasıl hareket eder?” sorusunu cevaplayınız.`, [
                            R`At–araba kuvvetleri bir etki-tepki çiftidir: biri arabaya, diğeri ata etki eder.`,
                            R`Arabanın hareketine bakarken sadece <b>arabaya</b> etkiyen kuvvetleri topla: atın çekmesi ve yolun sürtünmesi. Çekme daha büyükse araba ivmelenir.`,
                            R`At ileri gider, çünkü at toynaklarıyla yeri geri iter, yer de atı ileri iter (yine bir etki-tepki çifti).`,
                        ], R`Etki-tepki kuvvetleri farklı cisimlere etki ettiğinden birbirini yok etmez.`),
                        quiz("Dünya bir elmayı 1 N'luk kuvvetle çekiyorsa, elma Dünya'yı kaç N'luk kuvvetle çeker?", ["1 N", "0", "Çok daha küçük bir kuvvetle", "Çok daha büyük bir kuvvetle"], 0, "Etki = tepki. Dünya'nın kütlesi çok büyük olduğu için ivmesi ihmal edilecek kadar küçüktür."),
                        quiz("Masada duran bir kitaba etkiyen ağırlık kuvvetinin tepkisi nedir?", ["Kitabın Dünya'yı çekmesi", "Masanın kitabı itmesi (N)", "Kitabın masayı itmesi", "Sürtünme"], 0, "Ağırlık Dünya ile kitap arasındaki etkileşmedir."),
                    ],
                },
            ],
        },

        /* =========================== 5.4 =========================== */
        {
            no: "5.4", title: "Newton Yasalarının Uygulamaları", page: 114,
            lessons: [
                {
                    id: "serbest-cisim-diyagrami", title: "Serbest Cisim Diyagramı ve Denge",
                    summary: "Şekil çiz → eksen seç → kuvvetleri göster → ΣF = ma uygula.",
                    blocks: [
                        simple(R`Mekanik problemlerinin büyük çoğunluğu aynı tarifle çözülür: cismi tek başına çiz, ona etkiyen <b>bütün</b> kuvvetleri ok olarak ekle, eksenleri seç ve her eksen için $\sum F = ma$ yaz. Bu çizime <b>serbest cisim diyagramı</b> denir.`),
                        def("Newton yasalarını uygularken izlenecek yol", R`<ol>
                                <li>İncelenecek sistemin basit bir şeklini çiz.</li>
                                <li>Probleme uygun bir koordinat sistemi seç (eğik düzlemde eksenleri eğime paralel ve dik al).</li>
                                <li>Sistemdeki tüm kuvvetleri belirle ve <b>serbest cisim diyagramı</b> üzerinde göster.</li>
                                <li>Newton yasalarını her eksen için uygula: $\sum F_x = ma_x$, $\sum F_y = ma_y$.</li>
                            </ol>
                            İnceleme sistem bir bütün olarak veya her cisim için ayrı ayrı yapılabilir.`),
                        ex(R`Ağırlığı 125 N olan trafik lambası, ucunda birleşen üç iple asılıdır. Üstteki iplerin yatayla yaptıkları açılar $37^\circ$ (sol, $T_1$) ve $53^\circ$ (sağ, $T_2$)'dir. Üç ipteki gerilme kuvvetlerini bulunuz. ($\sin37^\circ = \cos53^\circ = 0{,}6$, $\cos37^\circ = \sin53^\circ = 0{,}8$)`, [
                            R`Lamba dengede: $T_3 = F_g = 125$ N.`,
                            R`Düğüm noktası için: $\sum F_x = -T_1\cos37^\circ + T_2\cos53^\circ = 0$ (Eş-1), $\;\sum F_y = T_1\sin37^\circ + T_2\sin53^\circ - T_3 = 0$ (Eş-2).`,
                            R`Eş-1'den: $T_1 = \dfrac{\cos53^\circ}{\cos37^\circ}T_2 = \dfrac{0{,}6}{0{,}8}T_2 = 0{,}75\,T_2$.`,
                            R`Eş-2'de yerine koy: $0{,}6(0{,}75\,T_2) + 0{,}8\,T_2 = 125 \Rightarrow 1{,}25\,T_2 = 125 \Rightarrow T_2 = 100$ N, $\;T_1 = 75$ N.`,
                            R`İplerin yatayla yaptığı açılar eşit olsaydı Eş-1'e göre $T_1 = T_2$ olurdu.`,
                        ], R`$T_1 \approx 75$ N, $\;T_2 \approx 100$ N, $\;T_3 = 125$ N`),
                        ex(R`Kütlesi $m$ olan bir sandık, eğim açısı $\theta$ olan sürtünmesiz eğik düzlemden serbest bırakılıyor. (a) Sandığın ivmesini bulunuz. (b) Sandık, $d$ uzunluğundaki eğik düzlemin tabanına ne kadar sürede ulaşır ve hızı ne olur?`, [
                            R`Eksenler: $x$ eğim boyunca aşağı, $y$ eğime dik.`,
                            R`(a) $\sum F_x = mg\sin\theta = ma_x \Rightarrow a_x = g\sin\theta$; $\;\sum F_y = N - mg\cos\theta = 0 \Rightarrow N = mg\cos\theta$.`,
                            R`(b) $d = \tfrac12a_xt^2 \Rightarrow t = \sqrt{\dfrac{2d}{g\sin\theta}}$.`,
                            R`$v^2 = 0 + 2a_xd \Rightarrow v = \sqrt{2gd\sin\theta}$.`,
                        ], R`$a = g\sin\theta$, $\;t = \sqrt{2d/(g\sin\theta)}$, $\;v = \sqrt{2gd\sin\theta}$`),
                        widget("incline", "Sürtünmesiz eğik düzlem", R`Açıyı değiştir: $mg$ (mor) hep düşey kalırken $N$ (mavi) eğime dik döner. Eğim boyunca ivme $g\sin\theta$'dır; kütlenin ivmeyi değiştirmediğini kontrol et. Bloğu tutmak için gereken $F$ kuvvetini bul.`, { th: 30, m: 5, F: 0, friction: false }),
                        quiz(R`Sürtünmesiz $30^\circ$'lik eğik düzlemden kayan bir bloğun ivmesi kaçtır? ($g = 10$ m/s²)`, ["5 m/s²", "10 m/s²", "8,7 m/s²", "0"], 0, R`$a = g\sin30^\circ$.`),
                        quiz("Eğik düzlemde duran bir bloğa etkiyen normal kuvvet nedir?", [R`$mg\cos\theta$`, R`$mg$`, R`$mg\sin\theta$`, R`$mg\tan\theta$`], 0, R`Eğime dik doğrultuda denge: $N = mg\cos\theta$.`),
                    ],
                },
                {
                    id: "temas-asansor", title: "Temas Eden Bloklar ve Asansör",
                    summary: "Önce sistemin ivmesini, sonra tek bir bloğu inceleyerek iç kuvveti bul.",
                    blocks: [
                        simple(R`Birbirine değen iki kutuyu birlikte ittiğinde, ikisi aynı ivmeyle hareket eder. İvmeyi bulmak için iki kutuyu <b>tek bir sistem</b> gibi düşün; aralarındaki itme kuvvetini bulmak içinse sadece birine bak. Sistemi nasıl seçtiğin, hangi kuvvetin “iç” hangisinin “dış” olduğunu belirler.`),
                        def("Sistem seçimi", R`Sürtünmesiz bir yüzeyde $A$ ve $B$ blokları yan yana olsun ve $A$'ya bir $\vec F_{dış}$ kuvveti uygulansın:
                            <ul><li><b>Sistem = $A + B$:</b> tek yatay kuvvet $\vec F_{dış}$'tır (aradaki kuvvetler iç kuvvettir, birbirini götürür).</li>
                            <li><b>Sistem = $A$:</b> iki yatay kuvvet vardır: $\vec F_{dış}$ ve $\vec F_{AB}$ ($B$'nin $A$'ya uyguladığı).</li>
                            <li><b>Sistem = $B$:</b> tek yatay kuvvet $\vec F_{BA}$'dır.</li></ul>`),
                        ex(R`Kütleleri $m_1$ ve $m_2$ olan iki blok sürtünmesiz yatay düzlemde temas hâlindedir. $m_1$ kütlesine sabit bir $F$ kuvveti uygulanıyor. (a) Sistemin ivmesini, (b) bloklar arasındaki temas kuvvetini bulunuz.`, [
                            R`(a) Sistem $= m_1 + m_2$: $\;\sum F_x = F = (m_1 + m_2)a \Rightarrow a = \dfrac{F}{m_1 + m_2}$.`,
                            R`(b) Sadece $m_2$ bloğu: $\;\sum F_x = F_{21} = m_2a = \dfrac{m_2}{m_1 + m_2}F$.`,
                            R`Örneğin $m_1 = 2$ kg, $m_2 = 3$ kg, $F = 10$ N ise $a = 2$ m/s² ve $F_{21} = 6$ N.`,
                        ], R`$a = \dfrac{F}{m_1 + m_2}$, $\;F_{21} = \dfrac{m_2}{m_1 + m_2}F$`),
                        ex(R`Bir kişi $m$ kütleli balığı asansörün tavanına asılı bir yaylı terazi ile tartıyor. Asansör yukarı veya aşağı ivmelenirken terazinin gerçek ağırlıktan farklı bir değer gösterdiğini ispatlayınız.`, [
                            R`Balığa etkiyen kuvvetler: yukarı $T$ (terazi), aşağı $mg$.`,
                            R`Yukarı ivmelenme: $\sum F_y = T - mg = ma \Rightarrow T = m(g + a) > mg$.`,
                            R`Aşağı ivmelenme: $\sum F_y = T - mg = -ma \Rightarrow T = m(g - a) < mg$.`,
                            R`Sabit hız: $T - mg = 0 \Rightarrow T = mg$.`,
                        ], R`İvmeli harekette terazinin okuduğu “ağırlık” ($T$) gerçek ağırlıktan farklıdır.`),
                        widget("elevator", "Asansörde tartı", R`İvmeyi değiştir. Yukarı ivmelenirken tartı fazla, aşağı ivmelenirken az gösterir. İvmeyi $-9{,}8$'e çek: serbest düşmede tartı sıfırı gösterir.`, { m: 5, a: 2 }),
                        quiz(R`60 kg'lık bir kişi 2 m/s² ile yukarı ivmelenen bir asansörde baskülün üzerinde duruyor. Baskül kaç N gösterir? ($g = 10$ m/s²)`, ["720 N", "600 N", "480 N", "120 N"], 0, R`$N = m(g + a) = 60 \times 12$.`),
                        quiz("Sabit hızla aşağı inen bir asansörde tartı ne gösterir?", ["Gerçek ağırlığı", "Daha az", "Daha fazla", "Sıfır"], 0, "Sabit hız → a = 0 → T = mg."),
                    ],
                },
                {
                    id: "makara-duzenekleri", title: "Makara Düzenekleri: Atwood ve Eğik Düzlem",
                    summary: "a = (m₂ − m₁)g / (m₁ + m₂), T = 2m₁m₂g / (m₁ + m₂).",
                    blocks: [
                        simple(R`Bir makaranın iki yanına farklı kütleler asarsan ağır olan aşağı iner, hafif olan yukarı çıkar. İp ikisini birbirine bağladığı için <b>ivmeleri aynı büyüklüktedir</b> ve ipteki gerilme her iki tarafta aynıdır. Her kütle için ayrı denklem yaz, sonra birleştir.`),
                        formula("Atwood düzeneği", R`Kütleleri farklı iki cisim, ağırlığı ihmal edilebilir sürtünmesiz bir makara üzerinden bir iple asılmıştır ($m_2 > m_1$ kabul edelim). Newton'un ikinci yasası:
                            $$m_1:\; T - m_1g = m_1a\quad(\text{Eş-1}),\qquad m_2:\; T - m_2g = -m_2a\quad(\text{Eş-2})$$
                            $T$'yi yok edersek:
                            $$a = \frac{m_2 - m_1}{m_2 + m_1}\,g,\qquad T = \frac{2m_1m_2}{m_1 + m_2}\,g$$`),
                        widget("pulley", "Atwood düzeneği", R`Kütleleri değiştir. Eşit kütlelerde ivme sıfırdır; kütleler arasındaki fark büyüdükçe ivme $g$'ye yaklaşır. Gerilmenin hep iki ağırlığın arasında kaldığına dikkat et.`, { mode: "atwood", m1: 2, m2: 3 }),
                        formula("Eğik düzlem + asılı kütle", R`$m_2$ bloğu sürtünmesiz $\theta$ eğimli düzlemde, $m_1$ bloğu makaradan asılı olsun ve $m_2$ eğik düzlemden aşağı kaysın ($m_1$ yukarı çıkar):
                            $$m_1:\; T - m_1g = m_1a,\qquad m_2:\; m_2g\sin\theta - T = m_2a,\qquad N = m_2g\cos\theta$$
                            $$a = \frac{m_2\sin\theta - m_1}{m_1 + m_2}\,g,\qquad T = \frac{m_1m_2\,g\,(1 + \sin\theta)}{m_1 + m_2}$$`),
                        widget("pulley", "Eğik düzlem ve makara", R`Açıyı ve kütleleri değiştir. $m_2\sin\theta > m_1$ olunca $m_2$ aşağı kayar; tersi durumda $m_1$ aşağı iner. $\theta = 0$ yaparsan masa üzerindeki blok problemine dönüşür.`, { mode: "incline", m1: 2, m2: 6, th: 30 }),
                        ex(R`Atwood düzeneğinde $m_1 = 2$ kg ve $m_2 = 3$ kg'dır ($g = 9{,}8$ m/s²). İvmeyi ve ipteki gerilmeyi bulunuz.`, [
                            R`$a = \dfrac{3 - 2}{3 + 2}(9{,}8) = 1{,}96$ m/s².`,
                            R`$T = \dfrac{2(2)(3)}{5}(9{,}8) = 23{,}5$ N.`,
                            R`Kontrol: $T - m_1g = 23{,}5 - 19{,}6 = 3{,}9 = m_1a$ ✓.`,
                        ], R`$a = 1{,}96$ m/s², $\;T \approx 23{,}5$ N`),
                        quiz(R`Atwood düzeneğinde $m_1 = m_2$ ise ivme kaçtır?`, ["0", "g", "g/2", "2g"], 0, R`$a \propto m_2 - m_1 = 0$.`),
                        quiz(R`$m_1 = 1$ kg, $m_2 = 4$ kg olan Atwood düzeneğinde ivme kaçtır? ($g = 10$ m/s²)`, ["6 m/s²", "7,5 m/s²", "3 m/s²", "10 m/s²"], 0, R`$a = \dfrac{3}{5}\cdot10$.`),
                    ],
                },
            ],
        },
    ];

    global.CHAPTERS = global.CHAPTERS || {};
    global.CHAPTERS["kuvvet-hareket-1"] = {
        no: 5, id: "kuvvet-hareket-1", title: "Kuvvet ve Hareket I",
        intro: "Newton'un birinci, ikinci ve üçüncü yasaları; yerçekimi, ağırlık, normal kuvvet, sürtünme ve gerilme; serbest cisim diyagramı, eğik düzlem, asansör ve makara düzenekleri.",
        sections,
    };
})(window);
