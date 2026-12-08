/*
 * Bölüm 1 - Ölçme (Genel Fizik I Ders Notları, s. 2-16)
 * Fiziksel niceliğin ölçülmesi, birimler ve birim sistemleri, temel birimler, birim dönüşümleri, duyarlılık.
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
        /* =========================== 1.1 =========================== */
        {
            no: "1.1", title: "Ölçme, Birimler ve SI", page: 3,
            lessons: [
                {
                    id: "olcme-nedir", title: "Ölçme Nedir? Temel Büyüklükler",
                    summary: "Ölçme = miktar belirleme; SI'da 7 temel büyüklük vardır.",
                    blocks: [
                        simple(R`Bir masanın boyunu “3 karış” diye söylersen, karışı senden büyük olan biri başka bir sayı bulur. Herkesin aynı sonucu bulması için <b>ortak bir ölçü</b> (birim) ve bu ölçünün nasıl kullanılacağına dair bir <b>kural</b> gerekir. Fizik, nicelikleri bu şekilde ölçer ve aralarındaki ilişkiyi matematikle yazar.`),
                        def("Ölçme", R`<b>Ölçme</b>, miktar belirleme işlemidir. Fizikte nicelikleri ölçmek için deneyler yapar ve ölçülen nicelikler arasında bir bağ kurmaya çalışırız. Bu bağlar genellikle <b>matematiksel eşitlikler</b> yoluyla ifade edilir.`),
                        formula("Örnek: Ohm Yasası", R`Bir iletkenin iki ucu arasına uygulanan potansiyel fark $V$ ile iletkenden geçen akım $I$ ölçülürse, aralarındaki ilişkinin çizgisel olduğu görülür:
                            $$\frac{V}{I} = R = \text{sabit}$$
                            Buradaki $R$, iletkenin <b>direnci</b>dir. Bu eşitlik ölçümlerden elde edilmiş bir yasadır.`),
                        def("Birim ve temel büyüklük", R`<ul>
                                <li><b>Birim:</b> Fiziksel bir büyüklüğü tam tanımlamak için onun nasıl ölçüleceğini bir kurala bağlamak ve bir birimle ifade etmek gerekir. Böylece büyüklükler bir <b>standarda</b> bağlanır.</li>
                                <li><b>Temel büyüklük:</b> Büyüklüklerin hepsi birbirinden bağımsız değildir. Bazıları <b>temel</b>, diğerleri ise bunlardan <b>türetilmiş</b> büyüklüklerdir (örneğin hız = uzunluk / zaman).</li>
                            </ul>
                            1875'te kurulan ve Paris'te bulunan Uluslararası Ağırlık ve Ölçüler Bürosu, 1971'deki toplantısında 7 büyüklüğü temel büyüklük olarak seçmiştir. Bu 7 büyüklük <b>Uluslararası Birim Sistemi</b>ni (SI) oluşturur.`),
                        table(R`<table class="mtable"><thead><tr><th>Büyüklük</th><th>Birim</th><th>Sembol</th></tr></thead><tbody>
                            <tr><td>Uzunluk</td><td>metre</td><td>m</td></tr>
                            <tr><td>Kütle</td><td>kilogram</td><td>kg</td></tr>
                            <tr><td>Zaman</td><td>saniye</td><td>s</td></tr>
                            <tr><td>Elektrik akımı</td><td>amper</td><td>A</td></tr>
                            <tr><td>Sıcaklık</td><td>kelvin</td><td>K</td></tr>
                            <tr><td>Madde miktarı</td><td>mol</td><td>mol</td></tr>
                            <tr><td>Işık şiddeti</td><td>kandela</td><td>cd</td></tr></tbody></table>`),
                        tip(R`Mekanikte sadece <b>üç</b> temel niceliğe ihtiyaç duyulur: <b>uzunluk</b> (m), <b>zaman</b> (s) ve <b>kütle</b> (kg). Hız (m/s), ivme (m/s²), kuvvet (kg·m/s² = N), enerji (kg·m²/s² = J) hep bunlardan türetilir.`, "Mekanikte üç temel birim"),
                        quiz("Aşağıdakilerden hangisi SI temel büyüklüklerinden biri <b>değildir</b>?", ["Hız", "Kütle", "Sıcaklık", "Elektrik akımı"], 0, "Hız, uzunluk ve zamandan türetilmiş bir büyüklüktür (m/s)."),
                        quiz("Mekanik problemlerinde hangi üç temel nicelik yeterlidir?", ["Uzunluk, kütle, zaman", "Uzunluk, hız, kuvvet", "Kütle, kuvvet, enerji", "Zaman, sıcaklık, akım"], 0, "Mekanikteki diğer tüm birimler m, kg ve s'den türetilir."),
                    ],
                },
                {
                    id: "temel-birimler", title: "Metre, Saniye ve Kilogram",
                    summary: "Standartlar zamanla değişmeyen doğa sabitlerine bağlandı.",
                    blocks: [
                        simple(R`Bir birimin işe yaraması için <b>herkesin, her yerde, her zaman</b> aynı şeyi anlaması gerekir. Bu yüzden standartlar önce Dünya'ya ya da bir metal çubuğa bağlanmış, sonra daha kararlı olan <b>ışık hızı</b>, <b>atom titreşimleri</b> ve <b>Planck sabiti</b> gibi doğa sabitlerine taşınmıştır.`),
                        def("Metre", R`<ul>
                                <li><b>1792:</b> Kuzey kutbu ile ekvator arasındaki mesafenin on milyonda biri ($R_{Dünya} \approx 6370$ km).</li>
                                <li>Daha sonra: platin-iridyumdan yapılmış standart bir çubuk üzerindeki iki çizgi arasındaki mesafe.</li>
                                <li><b>1983'ten beri:</b> ışığın boşlukta $\dfrac{1}{299\,792\,458}$ saniyede aldığı yol. Sebebi, ışık hızının çok hassas ölçülebilmesidir.</li>
                            </ul>`),
                        def("Saniye", R`<ul>
                                <li>Başlangıçta: Dünya'nın kendi ekseni etrafındaki bir tam dönüş süresinin $\dfrac{1}{24 \times 60 \times 60}$'ta biri. Sorun: bir günün süresi <b>sabit değildir</b>.</li>
                                <li><b>1967'den beri:</b> Sezyum-133 atomunun yaydığı belirli dalga boyundaki ışığın $9\,192\,631\,770$ titreşimi için geçen süre.</li>
                            </ul>`),
                        def("Kilogram", R`<ul>
                                <li>Paris'teki Uluslararası Ölçüler Bürosu'nda saklanan, boyu ve çapı $H = d = 39{,}2$ mm olan platin-iridyum silindirin ($\rho = 21{,}53$ g/cm³) kütlesi 1 kg kabul edilmiştir; hassas kopyaları başka ülkelere gönderilmiştir.</li>
                                <li><b>Günümüzde:</b> kilogram, Planck sabitinin değeri sabitlenerek tanımlanır: $h = 6{,}626 \times 10^{-34}$ kg·m²·s⁻¹ (J·s).</li>
                            </ul>`),
                        ex(R`Kütle standardı silindirin boyu ve çapı $H = d = 39{,}2$ mm, yoğunluğu $\rho = 21{,}53$ g/cm³'tür. Silindirin kütlesinin gerçekten yaklaşık 1 kg olduğunu gösteriniz.`, [
                            R`Silindirin hacmi: $V = \pi \left(\dfrac{d}{2}\right)^2 H = \pi\,(1{,}96\text{ cm})^2(3{,}92\text{ cm})$.`,
                            R`$V \approx 3{,}1416 \times 3{,}842 \times 3{,}92 \approx 47{,}3$ cm³.`,
                            R`$m = \rho V = 21{,}53 \times 47{,}3 \approx 1018$ g $\approx 1$ kg. (Küçük fark, $d$'nin yuvarlanmasından gelir.)`,
                        ], R`$m = \rho\,\pi \dfrac{d^2}{4}H \approx 1$ kg`),
                        quiz("1983'ten beri metre neye göre tanımlanmaktadır?", ["Işığın boşlukta belirli bir sürede aldığı yola", "Dünya'nın çevresine", "Platin-iridyum çubuğa", "Sezyum atomunun titreşimine"], 0, R`1 m: ışığın boşlukta $1/299\,792\,458$ s'de aldığı yol.`),
                        quiz("Saniyenin Dünya'nın dönüşüne göre tanımlanmasının sorunu neydi?", ["Bir günün süresi sabit değildir", "Dünya çok yavaş döner", "Ölçmek için ışık gerekir", "Gece ölçüm yapılamaz"], 0, "Günün uzunluğu zamanla az da olsa değişir; atomik saatler çok daha kararlıdır."),
                    ],
                },
            ],
        },

        /* =========================== 1.2 =========================== */
        {
            no: "1.2", title: "Birim Dönüşümleri ve Ön Ekler", page: 9,
            lessons: [
                {
                    id: "birim-donusumu", title: "Birim Dönüştürme",
                    summary: "Dönüşüm faktörü = 1: payı ve paydası eşit olan kesirle çarp.",
                    blocks: [
                        simple(R`1 saat = 3600 s ise $\dfrac{3600\text{ s}}{1\text{ sa}}$ kesri aslında <b>1</b>'e eşittir. Bir sayıyı 1 ile çarpmak değerini değiştirmez; sadece <b>birimini</b> değiştirir. Birim dönüştürmenin bütün sırrı, istenmeyen birimi sadeleştirecek şekilde bu “1”lerle çarpmaktır.`),
                        formula("Dönüşüm faktörü", R`İki birim arasındaki dönüşüm faktörü bilinirse, nicelik bu faktörle çarpılır ve birimler cebirsel sayılar gibi sadeleştirilir:
                            $$65\ \frac{\text{mil}}{\text{sa}} = 65\ \frac{\text{mil}}{\text{sa}} \times \frac{1609\ \text{m}}{1\ \text{mil}} \times \frac{1\ \text{sa}}{3600\ \text{s}} \approx 29\ \frac{\text{m}}{\text{s}}$$`),
                        ex(R`Bir karayolu hız limiti olan 65 mil/sa'i (a) m/s, (b) km/sa cinsinden ifade ediniz. (1 mil = 1609 m, 1 saat = 3600 s)`, [
                            R`(a) $65\,\dfrac{\text{mil}}{\text{sa}} \times \dfrac{1609\text{ m}}{1\text{ mil}} \times \dfrac{1\text{ sa}}{3600\text{ s}} = \dfrac{104\,585}{3600} \approx 29{,}1$ m/s.`,
                            R`(b) 1 mil $= 1{,}609$ km olduğundan: $65 \times 1{,}609 \approx 104{,}6$ km/sa.`,
                        ], R`(a) $\approx 29$ m/s, $\;$(b) $\approx 105$ km/sa`),
                        tip(R`km/sa → m/s için <b>3,6'ya böl</b>; m/s → km/sa için <b>3,6 ile çarp</b>. Çünkü $1\ \dfrac{\text{km}}{\text{sa}} = \dfrac{1000\text{ m}}{3600\text{ s}} = \dfrac{1}{3{,}6}\ \dfrac{\text{m}}{\text{s}}$. Örnek: 72 km/sa = 20 m/s.`, "Kısa yol"),
                        widget("unitConv", "Birim dönüştürücü", R`Kategoriyi seç, değeri yaz ve birimleri değiştir. Alttaki zincir, önce SI birimine sonra hedef birime nasıl geçildiğini gösterir.`, { cat: "Hız", value: 65, from: 2, to: 0 }),
                        warn(R`Alan ve hacimde dönüşüm faktörünün de <b>karesi / küpü</b> alınır: $1\text{ m} = 100\text{ cm}$ ise $1\text{ m}^2 = 10^4\text{ cm}^2$ ve $1\text{ m}^3 = 10^6\text{ cm}^3$'tür.`),
                        quiz("108 km/sa kaç m/s'dir?", ["30", "108", "38,9", "388,8"], 0, R`$108 / 3{,}6 = 30$ m/s.`),
                        quiz(R`$2{,}5$ m³ kaç litredir? (1 L = 1 dm³)`, ["2500", "25", "250", "25 000"], 0, R`$1\text{ m}^3 = 1000\text{ dm}^3 = 1000$ L.`),
                    ],
                },
                {
                    id: "on-ekler", title: "Birimlerin Alt ve Üst Katları",
                    summary: "kilo = 10³, mili = 10⁻³, mikro = 10⁻⁶, nano = 10⁻⁹ ...",
                    blocks: [
                        simple(R`Bir atomun yarıçapı da Dünya'nın yarıçapı da metreyle ölçülür, ama biri $10^{-10}$ m diğeri $6{,}4 \times 10^{6}$ m kadardır. Bu kadar farklı sayıları rahat yazmak için birimin önüne <b>ön ek</b> koyarız: $6370$ km, $0{,}1$ nm gibi.`),
                        table(R`<table class="mtable"><thead><tr><th>Çarpan</th><th>Ön ek</th><th>Sembol</th><th>Çarpan</th><th>Ön ek</th><th>Sembol</th></tr></thead><tbody>
                            <tr><td>$10^{24}$</td><td>yotta</td><td>Y</td><td>$10^{-1}$</td><td>desi</td><td>d</td></tr>
                            <tr><td>$10^{21}$</td><td>zetta</td><td>Z</td><td>$10^{-2}$</td><td>santi</td><td>c</td></tr>
                            <tr><td>$10^{18}$</td><td>eksa</td><td>E</td><td>$10^{-3}$</td><td>mili</td><td>m</td></tr>
                            <tr><td>$10^{15}$</td><td>peta</td><td>P</td><td>$10^{-6}$</td><td>mikro</td><td>µ</td></tr>
                            <tr><td>$10^{12}$</td><td>tera</td><td>T</td><td>$10^{-9}$</td><td>nano</td><td>n</td></tr>
                            <tr><td>$10^{9}$</td><td>giga</td><td>G</td><td>$10^{-12}$</td><td>piko</td><td>p</td></tr>
                            <tr><td>$10^{6}$</td><td>mega</td><td>M</td><td>$10^{-15}$</td><td>femto</td><td>f</td></tr>
                            <tr><td>$10^{3}$</td><td>kilo</td><td>k</td><td>$10^{-18}$</td><td>atto</td><td>a</td></tr>
                            <tr><td>$10^{2}$</td><td>hekto</td><td>h</td><td>$10^{-21}$</td><td>zepto</td><td>z</td></tr>
                            <tr><td>$10^{1}$</td><td>deka</td><td>da</td><td>$10^{-24}$</td><td>yokto</td><td>y</td></tr></tbody></table>`),
                        ex(R`(a) $4{,}7$ µs kaç saniyedir? (b) $3$ GHz kaç Hz'dir? (c) $0{,}25$ mm kaç nm'dir?`, [
                            R`(a) $4{,}7\ \mu\text{s} = 4{,}7 \times 10^{-6}$ s.`,
                            R`(b) $3\ \text{GHz} = 3 \times 10^{9}$ Hz.`,
                            R`(c) $0{,}25\ \text{mm} = 0{,}25 \times 10^{-3}$ m $= 2{,}5 \times 10^{-4}$ m; $1$ nm $= 10^{-9}$ m olduğundan $\dfrac{2{,}5 \times 10^{-4}}{10^{-9}} = 2{,}5 \times 10^{5}$ nm.`,
                        ], R`(a) $4{,}7 \times 10^{-6}$ s, (b) $3 \times 10^9$ Hz, (c) $2{,}5 \times 10^5$ nm`),
                        widget("unitConv", "Ön ekleri dene", R`Uzunluk kategorisinde km, cm, mm, µm ve nm arasında dönüşüm yap; üslerin nasıl toplanıp çıkarıldığına dikkat et.`, { cat: "Uzunluk", value: 0.25, from: 3, to: 5 }),
                        quiz("“mikro” ön ekinin çarpanı nedir?", [R`$10^{-6}$`, R`$10^{-3}$`, R`$10^{-9}$`, R`$10^{6}$`], 0, "µ (mikro) milyonda bir demektir."),
                        quiz("5 km kaç cm'dir?", [R`$5 \times 10^{5}$`, R`$5 \times 10^{3}$`, R`$5 \times 10^{4}$`, R`$5 \times 10^{6}$`], 0, R`$5 \times 10^3$ m $\times 10^2$ cm/m.`),
                    ],
                },
            ],
        },

        /* =========================== 1.3 =========================== */
        {
            no: "1.3", title: "Ölçümlerde Duyarlılık", page: 10,
            lessons: [
                {
                    id: "anlamli-sayilar", title: "Duyarlılık ve Anlamlı Sayılar",
                    summary: "Sonuç, en az anlamlı sayıya sahip veriden daha fazla basamak taşıyamaz.",
                    blocks: [
                        simple(R`Milimetrik bir cetvelle ölçüm yapan biri “kalemin boyu 12,3456 cm” diyemez; çünkü cetveli 0,01 mm'yi göremez. Bir ölçümde yazdığın her rakam bir iddiadır: “<b>bu basamaktan eminim</b>”. Ölçüm aletinin göremediği basamakları yazmak anlamsızdır.`),
                        def("Duyarlılık", R`Bir nicelik, örneğin bir cismin uzunluğu $L$, değişik duyarlılıklarda belirlenebilir. <b>Duyarlılık ölçüm yöntemine ve ölçüm aletine bağlıdır.</b>
                            <ul>
                                <li>En küçük ölçeği 1 mm olan bir cetvelle: $L = 1{,}234$ m (dört anlamlı sayı).</li>
                                <li>Duyarlılığı 0,1 mm olan verniyeli kumpasla: $L = 1{,}2346$ m (beş anlamlı sayı).</li>
                                <li>Cetvelle ölçüp $L = 1{,}2346$ m yazmak <b>anlamsızdır</b>; cetvel 0,1 mm'yi ayırt edemez.</li>
                            </ul>`),
                        formula("Hesaplamalarda anlamlı sayı kuralı", R`<b>Hesaplanan nicelikteki anlamlı sayı, hesaplamada kullanılan niceliklerin anlamlı sayılarından fazla olamaz.</b> Çarpma ve bölmede sonuç, en az anlamlı sayıya sahip veri kadar anlamlı sayıyla yazılır.`),
                        ex(R`Sabit $v$ hızıyla hareket eden bir araç $d = 123$ m'lik yolu $t = 7{,}89$ s'de alıyor. Aracın hızını bulunuz.`, [
                            R`Hesap makinesi: $v = \dfrac{d}{t} = \dfrac{123\text{ m}}{7{,}89\text{ s}} = 15{,}5893536\ldots$ m/s.`,
                            R`$v$'yi dokuz rakamla yazmak anlamlı değildir; çünkü $d$ ve $t$ sadece <b>üç</b> anlamlı sayıyla verilmiştir.`,
                            R`Sonuç üç anlamlı sayıya yuvarlanır.`,
                        ], R`$v = 15{,}6$ m/s`),
                        widget("sigFig", "Anlamlı sayı hesaplayıcı", R`Yol ve süreyi, ve her birinin kaç anlamlı sayıyla ölçüldüğünü değiştir. Sonucun kaç basamakla yazılması gerektiğini gör.`, { d: 123, t: 7.89, nd: 3, nt: 3 }),
                        tip(R`Sıfırların anlamlılığı: <b>baştaki sıfırlar anlamlı değildir</b> ($0{,}0042$ → 2 anlamlı sayı); <b>rakamlar arasındaki sıfırlar anlamlıdır</b> ($1{,}05$ → 3); ondalık kısmın <b>sonundaki sıfırlar anlamlıdır</b> ($2{,}50$ → 3). Şüpheyi önlemek için bilimsel gösterim kullan: $2{,}50 \times 10^{3}$.`, "Hangi rakam anlamlı?"),
                        quiz(R`$0{,}00340$ sayısında kaç anlamlı rakam vardır?`, ["3", "6", "2", "5"], 0, R`Baştaki sıfırlar sayılmaz; $3$, $4$ ve sondaki $0$ anlamlıdır.`),
                        quiz(R`$4{,}2$ cm $\times$ $1{,}234$ cm işleminin sonucu nasıl yazılmalıdır?`, ["5,2 cm²", "5,1828 cm²", "5,18 cm²", "5 cm²"], 0, R`$4{,}2$ iki anlamlı sayılı: $5{,}1828 \to 5{,}2$.`),
                    ],
                },
                {
                    id: "olcme-aletleri", title: "Bazı Ölçme Aletleri",
                    summary: "Cetvel 1 mm, verniyeli kumpas 0,1 mm, mikrometre 0,01 mm.",
                    blocks: [
                        simple(R`Ölçülecek şey küçüldükçe daha “keskin gözlü” bir alete ihtiyaç duyarız. Cetvel milimetreyi, verniyeli kumpas milimetrenin onda birini, mikrometre ise yüzde birini görebilir.`),
                        table(R`<table class="mtable"><thead><tr><th>Alet</th><th>Duyarlılık (en küçük ölçek)</th><th>Tipik kullanım</th></tr></thead><tbody>
                            <tr><td>Cetvel</td><td>1 mm</td><td>Defter, masa, kalem boyu</td></tr>
                            <tr><td>Verniyeli kumpas</td><td>0,1 mm (bazıları 0,05 / 0,02 mm)</td><td>Boru iç/dış çapı, derinlik</td></tr>
                            <tr><td>Mikrometre</td><td>0,01 mm</td><td>Tel çapı, kâğıt kalınlığı</td></tr></tbody></table>`),
                        def("Verniyeli kumpas", R`Ana cetvelin yanında kayan küçük bir <b>verniye</b> ölçeği vardır. Okuma: verniyenin sıfır çizgisinin solundaki ana ölçek değeri + ana ölçekteki bir çizgiyle <b>tam çakışan</b> verniye çizgisinin numarası $\times$ duyarlılık.
                            $$\text{Ölçüm} = \text{ana ölçek} + n \times 0{,}1\ \text{mm}$$`),
                        def("Mikrometre", R`Vidalı bir mil ve döner bir tambur vardır. Tamburun bir tam turu mili genellikle $0{,}5$ mm ilerletir ve tambur 50 eşit bölmeye ayrılmıştır; böylece her bölme $0{,}01$ mm'dir.
                            $$\text{Ölçüm} = \text{ana ölçek (kovan)} + n \times 0{,}01\ \text{mm}$$`),
                        simple(R`<img src="img/mikrometre.png" alt="Mikrometre: ana ölçekte 4,5 mm, tamburda 27. bölme referans çizgisiyle çakışıyor" loading="lazy" style="display:block;width:100%;height:auto;border-radius:10px;background:#fff">`),
                        ex(R`Yukarıdaki mikrometrede kovan (ana ölçek) üzerinde görülen son çizgi $4{,}5$ mm'dir ve tamburun $27$. bölmesi referans çizgisiyle çakışmaktadır. Ölçümü bulunuz.`, [
                            R`Ana ölçek: $4{,}5$ mm.`,
                            R`Tambur: $27 \times 0{,}01 = 0{,}27$ mm.`,
                            R`Toplam: $4{,}5 + 0{,}27 = 4{,}77$ mm.`,
                        ], R`$4{,}77$ mm`),
                        ex(R`Bir verniyeli kumpasta (duyarlılık $0{,}1$ mm) verniyenin sıfırı ana ölçekte $23$ mm ile $24$ mm arasında kalıyor ve verniyenin $6$. çizgisi ana ölçekteki bir çizgiyle tam çakışıyor. Ölçüm nedir?`, [
                            R`Ana ölçek: sıfırın solundaki değer $23$ mm.`,
                            R`Verniye: $6 \times 0{,}1 = 0{,}6$ mm.`,
                        ], R`$23{,}6$ mm`),
                        quiz("Duyarlılığı en yüksek (en küçük ölçeği en küçük) olan alet hangisidir?", ["Mikrometre", "Verniyeli kumpas", "Cetvel", "Şerit metre"], 0, "Mikrometre 0,01 mm'yi ayırt edebilir."),
                        quiz(R`Duyarlılığı $0{,}1$ mm olan kumpasla ölçülen bir değer en doğru biçimde hangisiyle yazılır?`, ["12,3 mm", "12 mm", "12,34 mm", "12,345 mm"], 0, "Aletin ayırt edebildiği son basamak 0,1 mm'dir."),
                    ],
                },
            ],
        },
    ];

    global.CHAPTERS = global.CHAPTERS || {};
    global.CHAPTERS.olcme = {
        no: 1, id: "olcme", title: "Ölçme",
        intro: "Fiziksel niceliklerin ölçülmesi, birimler ve SI birim sistemi, metre-saniye-kilogram standartları, birim dönüşümleri, ön ekler, duyarlılık ve anlamlı sayılar, ölçme aletleri.",
        sections,
    };
})(window);
