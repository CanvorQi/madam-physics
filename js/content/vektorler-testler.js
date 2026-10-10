/*
 * Bölüm 2 - Vektörler: çoktan seçmeli testler + alıştırma problemlerinin çözümleri.
 * Problemler ders notlarındaki (s. 17-48) konulara göre hazırlanmıştır.
 */
(function (global) {
    "use strict";

    const R = String.raw;
    const I = R`\hat{\imath}`, J = R`\hat{\jmath}`, K = R`\hat{k}`;
    const mc = (q, options, correct, why) => ({ q, options, correct, why });

    const tests = [
        {
            id: "test-2-1", title: "Test · Vektör Kavramı, Toplama, Bileşenler", sections: ["2.1", "2.2", "2.3"],
            desc: "Skaler-vektör ayrımı, negatif vektör, kosinüs teoremi, bileşenler ve açılar.",
            questions: [
                mc("Aşağıdakilerden hangisi vektörel bir niceliktir?", ["İvme", "Kütle", "Enerji", "Sıcaklık"], 0, "İvmenin yönü vardır."),
                mc("Aşağıdakilerden hangisi skaler bir niceliktir?", ["Enerji", "Hız", "Kuvvet", "Yer değiştirme"], 0, "Enerji sadece büyüklükle anlatılır."),
                mc(R`Büyüklükleri 3 ve 4 birim olan <b>aynı yönlü</b> iki vektörün toplamının büyüklüğü kaçtır?`, ["7", "5", "1", "12"], 0, R`$\theta = 0^\circ$: büyüklükler doğrudan toplanır.`),
                mc(R`Büyüklükleri 3 ve 4 birim olan <b>zıt yönlü</b> iki vektörün toplamının büyüklüğü kaçtır?`, ["1", "7", "5", "0"], 0, R`$\theta = 180^\circ$: $|3 - 4| = 1$.`),
                mc(R`Büyüklükleri 10'ar N olan iki kuvvetin bileşkesi de 10 N ise aralarındaki açı kaçtır?`, [R`$120^\circ$`, R`$60^\circ$`, R`$90^\circ$`, R`$0^\circ$`], 0, R`$100 = 100 + 100 + 200\cos\theta \Rightarrow \cos\theta = -\frac12$.`),
                mc(R`$a = 6$, $b = 8$, aralarındaki açı $90^\circ$ ise $|\vec a - \vec b|$ kaçtır?`, ["10", "2", "14", R`$2\sqrt7$`], 0, R`$\sqrt{36 + 64 - 0} = 10$ (dik iken toplam ve farkın büyüklüğü eşittir).`),
                mc(R`Büyüklüğü 20 N olan bir kuvvet $+x$ ekseniyle $60^\circ$ açı yapıyor. $F_y$ kaçtır?`, [R`$10\sqrt3$ N`, "10 N", "20 N", R`$20\sqrt3$ N`], 0, R`$F_y = 20\sin60^\circ = 20\cdot\frac{\sqrt3}{2}$.`),
                mc(R`$a_x = -6$, $a_y = 8$ olan vektör hangi bölgededir ve büyüklüğü kaçtır?`, ["II. bölge, 10", "I. bölge, 10", "IV. bölge, 14", "III. bölge, 2"], 0, R`$a_x < 0$, $a_y > 0$: II. bölge; $\sqrt{36 + 64} = 10$.`),
                mc(R`$\vec a = 5${I}$ ve $\vec b = 12${J}$ ise $|\vec a + \vec b|$ kaçtır?`, ["13", "17", "7", R`$\sqrt{17}$`], 0, R`Dik bileşenler: $\sqrt{25 + 144}$.`),
                mc(R`Bir vektörün negatifi ile ilgili hangisi <b>yanlıştır</b>?`, ["Büyüklüğü negatif bir sayıdır", "Yönü terstir", R`$\vec a + (-\vec a) = \vec 0$`, "Boyu aynıdır"], 0, "Büyüklük hiçbir zaman negatif olmaz."),
            ],
        },
        {
            id: "test-2-2", title: "Test · Bileşenlerle İşlemler, Skalerle Çarpma", sections: ["2.4", "2.5"],
            desc: "Birim vektörlerle toplama-çıkarma, büyüklük, birim vektör, skalerle çarpma.",
            questions: [
                mc(R`$\vec a = 2${I} + 3${J}$, $\vec b = ${I} - 5${J}$ ise $\vec a + \vec b$ nedir?`, [R`$3${I} - 2${J}$`, R`$3${I} + 8${J}$`, R`$${I} + 8${J}$`, R`$2${I} - 15${J}$`], 0, R`$(2 + 1)${I} + (3 - 5)${J}$.`),
                mc(R`$|3${I} - 4${J}|$ kaçtır?`, ["5", "−1", "7", "1"], 0, R`$\sqrt{9 + 16}$.`),
                mc(R`$|2${I} + ${J} - 2${K}|$ kaçtır?`, ["3", "1", "5", "9"], 0, R`$\sqrt{4 + 1 + 4}$.`),
                mc(R`$\vec v = 3${I} + 4${J}$ yönündeki birim vektör hangisidir?`, [R`$0{,}6${I} + 0{,}8${J}$`, R`$${I} + ${J}$`, R`$3${I} + 4${J}$`, R`$0{,}3${I} + 0{,}4${J}$`], 0, R`$\hat v = \vec v / 5$.`),
                mc(R`$\vec d_1 = 2${I} + ${J}$, $\vec d_2 = -${I} + 3${J}$, $\vec d_3 = 4${I} - 2${J}$ ise toplam yer değiştirme nedir?`, [R`$5${I} + 2${J}$`, R`$7${I} + 6${J}$`, R`$5${I} + 6${J}$`, R`$-3${I} + 2${J}$`], 0, R`$(2 - 1 + 4)${I} + (1 + 3 - 2)${J}$.`),
                mc(R`$\vec A = 2${I} + ${J}$ ve $\vec B = -${I} + 3${J}$ için $\vec A + \vec B + \vec C = 0$ ise $\vec C$ nedir?`, [R`$-${I} - 4${J}$`, R`$${I} + 4${J}$`, R`$3${I} - 2${J}$`, R`$-3${I} + 2${J}$`], 0, R`$\vec C = -(\vec A + \vec B) = -(${I} + 4${J})$.`),
                mc(R`$\vec a = ${I} - 3${J}$ ise $-2\vec a$ nedir?`, [R`$-2${I} + 6${J}$`, R`$-2${I} - 6${J}$`, R`$2${I} - 6${J}$`, R`$-${I} + 3${J}$`], 0, "Her bileşen −2 ile çarpılır."),
                mc(R`$|\vec a| = 4$ ise $|-3\vec a|$ kaçtır?`, ["12", "−12", "7", R`$\frac43$`], 0, R`$|s|\,a = 3\cdot4$.`),
                mc(R`$m = 2$ kg, $\vec a = 3${I} - ${J}$ m/s² ise $\vec F = m\vec a$ nedir?`, [R`$6${I} - 2${J}$ N`, R`$5${I} + ${J}$ N`, R`$6${I} - ${J}$ N`, R`$1{,}5${I} - 0{,}5${J}$ N`], 0, "Kütle her bileşeni çarpar."),
                mc("Hangi işlem tanımlı <b>değildir</b>?", ["Vektörü vektöre bölmek", "Vektörü skalere bölmek", "Vektörü skalerle çarpmak", "İki vektörü çıkarmak"], 0, "Vektör vektöre bölünmez!"),
            ],
        },
        {
            id: "test-2-3", title: "Test · Skaler ve Vektörel Çarpım", sections: ["2.6", "2.7"],
            desc: "Nokta çarpım, açı bulma, iş, çapraz çarpım, sağ el kuralı, determinant.",
            questions: [
                mc(R`$${I}\cdot${J}$ kaçtır?`, ["0", "1", R`$${K}$`, "−1"], 0, "Dik birim vektörler."),
                mc(R`$${I}\times${J}$ nedir?`, [R`$${K}$`, R`$-${K}$`, "0", "1"], 0, R`Döngü yönünde: $${I} \to ${J} \to ${K}$.`),
                mc(R`$${K}\times${J}$ nedir?`, [R`$-${I}$`, R`$${I}$`, R`$${J}$`, "0"], 0, R`$${J}\times${K} = ${I}$; sıra ters olduğundan $-${I}$.`),
                mc(R`$(2${I} - ${J} + 3${K})\cdot(${I} + 4${J} + 2${K})$ kaçtır?`, ["4", "12", "0", "−2"], 0, R`$2 - 4 + 6$.`),
                mc(R`$|\vec a| = 4$, $|\vec b| = 5$, aralarındaki açı $60^\circ$ ise $\vec a\cdot\vec b$ kaçtır?`, ["10", "20", R`$10\sqrt3$`, "0"], 0, R`$20\cos60^\circ$.`),
                mc(R`$|\vec A| = 3$, $|\vec B| = 4$ ve $\vec A\cdot\vec B = 6$ ise aralarındaki açı kaçtır?`, [R`$60^\circ$`, R`$30^\circ$`, R`$90^\circ$`, R`$45^\circ$`], 0, R`$\cos\theta = \frac{6}{12} = \frac12$.`),
                mc(R`$\vec F = 4${I} + 3${J}$ N kuvvet, cismi $\vec d = 5${I} - 2${J}$ m yer değiştiriyor. Yapılan iş kaçtır?`, ["14 J", "26 J", "20 J", "−6 J"], 0, R`$W = \vec F\cdot\vec d = 20 - 6$.`),
                mc(R`$|\vec a| = 2$, $|\vec b| = 6$, aralarındaki açı $30^\circ$ ise $|\vec a\times\vec b|$ kaçtır?`, ["6", R`$6\sqrt3$`, "12", "3"], 0, R`$12\sin30^\circ$.`),
                mc(R`$(${I} + 2${J})\times(3${I} + ${J})$ nedir?`, [R`$-5${K}$`, R`$5${K}$`, R`$7${K}$`, R`$-7${K}$`], 0, R`$${K}\,(1\cdot1 - 2\cdot3)$.`),
                mc(R`$|\vec A\times\vec B| = \vec A\cdot\vec B$ ise iki vektör arasındaki açı kaçtır?`, [R`$45^\circ$`, R`$0^\circ$`, R`$90^\circ$`, R`$60^\circ$`], 0, R`$AB\sin\theta = AB\cos\theta \Rightarrow \tan\theta = 1$.`),
            ],
        },
    ];

    const problemSets = [
        {
            id: "problemler-2", title: "Alıştırma Problemleri · Vektörler", src: "Ders notu konularından · s. 17–48", whole: true,
            sections: ["2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7"],
            problems: [
                { no: 1, q: R`$\vec A = 3${I} + 4${J}$ ve $\vec B = -2${I} + 5${J}$ veriliyor. $|\vec A|$, $\vec A + \vec B$, $\vec A - \vec B$ ve $|\vec A - \vec B|$'yi bulunuz.`, a: R`$|\vec A| = 5$, $\vec A + \vec B = ${I} + 9${J}$, $\vec A - \vec B = 5${I} - ${J}$, $|\vec A - \vec B| = \sqrt{26}$`, s: [R`$|\vec A| = \sqrt{9 + 16} = 5$.`, R`Toplam: $(3 - 2)${I} + (4 + 5)${J}$. Fark: $(3 + 2)${I} + (4 - 5)${J}$.`, R`$|\vec A - \vec B| = \sqrt{25 + 1}$.`] },
                { no: 2, q: "Bir uçak önce 300 km kuzeye, sonra 400 km doğuya uçuyor. Toplam yer değiştirmesinin büyüklüğünü ve yönünü bulunuz.", a: "500 km, doğunun 36,9° kuzeyi (kuzeyden 53,1° doğuya)", s: [R`Doğu $= +x$, kuzey $= +y$: $\vec R = 400${I} + 300${J}$ km.`, R`$R = \sqrt{400^2 + 300^2} = 500$ km.`, R`$\tan\theta = \frac{300}{400} = 0{,}75 \Rightarrow \theta \approx 36{,}9^\circ$ ($+x$'ten).`] },
                { no: 3, q: R`50 N'luk bir kuvvet yatayla $37^\circ$ açı yapacak şekilde sağa-yukarı uygulanıyor. Kuvvetin bileşenlerini bulunuz. ($\cos37^\circ \approx 0{,}8$, $\sin37^\circ \approx 0{,}6$)`, a: R`$\vec F = 40${I} + 30${J}$ N`, s: [R`$F_x = 50\cos37^\circ = 40$ N, $\;F_y = 50\sin37^\circ = 30$ N.`] },
                { no: 4, q: R`$|\vec a| = 6$, $|\vec b| = 8$ ve aralarındaki açı $60^\circ$'dir. $|\vec a + \vec b|$ ve $|\vec a - \vec b|$'yi bulunuz.`, a: R`$|\vec a + \vec b| = \sqrt{148} \approx 12{,}2$, $\;|\vec a - \vec b| = \sqrt{52} \approx 7{,}2$`, s: [R`$|\vec a \pm \vec b|^2 = a^2 + b^2 \pm 2ab\cos\theta = 36 + 64 \pm 48$.`] },
                { no: 5, q: R`Büyüklükleri 10'ar N olan iki kuvvetin bileşkesi de 10 N'dur. İki kuvvet arasındaki açı kaç derecedir?`, a: R`$120^\circ$`, s: [R`$100 = 100 + 100 + 200\cos\theta$.`, R`$\cos\theta = -\frac12 \Rightarrow \theta = 120^\circ$.`] },
                { no: 6, q: R`Bir yürüyüşçü önce 4 km doğuya, sonra 3 km kuzeybatıya (doğu ile $135^\circ$) yürüyor. Bileşke yer değiştirmenin büyüklüğünü ve yönünü bulunuz.`, a: R`$R \approx 2{,}83$ km, $+x$'ten $\approx 48{,}5^\circ$`, s: [R`$\vec d_1 = 4${I}$; $\;\vec d_2 = 3\cos135^\circ${I} + 3\sin135^\circ${J} \approx -2{,}12${I} + 2{,}12${J}$.`, R`$\vec R \approx 1{,}88${I} + 2{,}12${J}$ km.`, R`$R = \sqrt{1{,}88^2 + 2{,}12^2} \approx 2{,}83$ km. (Kosinüs teoremiyle: $\sqrt{16 + 9 + 24\cos135^\circ}$ ✓)`, R`$\theta = \arctan\frac{2{,}12}{1{,}88} \approx 48{,}5^\circ$.`] },
                { no: 7, q: R`$\vec A = 6${I} - 2${J} + 3${K}$ yönündeki birim vektörü bulunuz.`, a: R`$\hat A = \frac67${I} - \frac27${J} + \frac37${K}$`, s: [R`$A = \sqrt{36 + 4 + 9} = 7$.`, R`$\hat A = \vec A / 7$. Kontrol: $\frac{36 + 4 + 9}{49} = 1$ ✓`] },
                { no: 8, q: R`$\vec A = 2${I} + ${J}$ ve $\vec B = -${I} + 3${J}$ için $\vec A + \vec B + \vec C = 0$ olacak şekilde $\vec C$ vektörünü bulunuz.`, a: R`$\vec C = -${I} - 4${J}$`, s: [R`$\vec C = -(\vec A + \vec B) = -(${I} + 4${J})$. Üç vektör uç uca dizilince kapalı bir üçgen oluşturur.`] },
                { no: 9, q: R`$\vec A = 2${I} - 3${J} + ${K}$ ve $\vec B = ${I} + ${J} + 4${K}$ vektörleri arasındaki açıyı bulunuz.`, a: R`$\theta \approx 79{,}1^\circ$`, s: [R`$\vec A\cdot\vec B = 2 - 3 + 4 = 3$.`, R`$A = \sqrt{14}$, $B = \sqrt{18}$.`, R`$\cos\theta = \frac{3}{\sqrt{252}} \approx 0{,}189$.`] },
                { no: 10, q: R`$\vec A = m${I} + 2${J} - ${K}$ ve $\vec B = 3${I} - ${J} + 4${K}$ vektörlerinin dik olması için $m$ kaç olmalıdır?`, a: R`$m = 2$`, s: [R`Diklik: $\vec A\cdot\vec B = 0 \Rightarrow 3m - 2 - 4 = 0$.`] },
                { no: 11, q: R`$\vec F = (4${I} + 3${J})$ N'luk sabit bir kuvvet, cismi $\vec d = (5${I} - 2${J})$ m yer değiştiriyor. Kuvvetin yaptığı işi bulunuz.`, a: "W = 14 J", s: [R`$W = \vec F\cdot\vec d = 4\cdot5 + 3\cdot(-2) = 20 - 6$.`] },
                { no: 12, q: R`$|\vec A| = 3$, $|\vec B| = 4$ ve $\vec A\cdot\vec B = 6$ ise aralarındaki açıyı ve $|\vec A\times\vec B|$'yi bulunuz.`, a: R`$\theta = 60^\circ$, $|\vec A\times\vec B| = 6\sqrt3 \approx 10{,}4$`, s: [R`$\cos\theta = \frac{6}{3\cdot4} = \frac12$.`, R`$|\vec A\times\vec B| = 12\sin60^\circ$.`] },
                { no: 13, q: R`$\vec A = 3${I} - ${J} + 2${K}$ ve $\vec B = ${I} + 2${J} - ${K}$ için $\vec A\times\vec B$'yi bulunuz ve sonucun iki vektöre de dik olduğunu gösteriniz.`, a: R`$\vec A\times\vec B = -3${I} + 5${J} + 7${K}$`, s: [R`$${I}\,[(-1)(-1) - 2\cdot2] - ${J}\,[3\cdot(-1) - 2\cdot1] + ${K}\,[3\cdot2 - (-1)\cdot1]$.`, R`$= -3${I} + 5${J} + 7${K}$.`, R`Kontrol: $\vec A\cdot\vec C = -9 - 5 + 14 = 0$ ✓, $\;\vec B\cdot\vec C = -3 + 10 - 7 = 0$ ✓`] },
                { no: 14, q: R`Kenarları $\vec a = ${I} + 2${J}$ ve $\vec b = 3${I} - ${J}$ olan paralelkenarın ve üçgenin alanını bulunuz.`, a: "Paralelkenar 7 br², üçgen 3,5 br²", s: [R`$\vec a\times\vec b = ${K}\,(1\cdot(-1) - 2\cdot3) = -7${K}$.`, R`Alan $= |\vec a\times\vec b| = 7$; üçgen bunun yarısı.`] },
                { no: 15, q: R`$|\vec A\times\vec B| = \vec A\cdot\vec B$ ise iki vektör arasındaki açı kaç derecedir?`, a: R`$45^\circ$`, s: [R`$AB\sin\theta = AB\cos\theta \Rightarrow \tan\theta = 1$.`] },
            ],
        },
    ];

    global.PRACTICE = global.PRACTICE || { tests: [], problemSets: [] };
    tests.forEach((t) => (t.chapter = "vektorler"));
    problemSets.forEach((s) => (s.chapter = "vektorler"));
    global.PRACTICE.tests.push(...tests);
    global.PRACTICE.problemSets.push(...problemSets);
})(window);
