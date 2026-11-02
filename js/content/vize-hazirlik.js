/*
 * Vize Sınavına Hazırlık (Physics-Exam.docx)
 * Skaler/vektörel, yol ve yer değiştirme, sabit hızlı ve sabit ivmeli hareket, eğik atış bileşenleri,
 * vektör bileşenleri, toplamı ve vektörel çarpım, mikrometre ve hata hesabı.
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

    const I = R`\hat{\imath}`, J = R`\hat{\jmath}`, K = R`\hat{k}`;

    const sections = [
        /* =========================== V.1 =========================== */
        {
            no: "V.1", title: "Temel Kavramlar", page: 1,
            lessons: [
                {
                    id: "vize-skaler-vektorel", title: "Skaler ve Vektörel Büyüklükler",
                    summary: "Skaler: sayı + birim. Vektörel: büyüklük + yön.",
                    blocks: [
                        simple(R`“12 saniye” dediğinde her şey söylenmiştir: bu bir <b>skaler</b>. Ama “12 metre” dediğinde insan sorar: “Hangi yöne?” “12 metre kuzeye” dediğinde büyüklük ve yön birlikte verilmiştir: bu bir <b>vektör</b>.`),
                        def("Skaler ve vektörel büyüklük", R`<ul>
                                <li><b>Skaler büyüklük</b> yalnızca sayısal değer ve birimle ifade edilir. Örnek: kütle, zaman, sıcaklık, enerji.</li>
                                <li><b>Vektörel büyüklükte</b> büyüklük ve yön birlikte önemlidir. Örnek: yer değiştirme, hız, ivme, kuvvet.</li>
                            </ul>`),
                        table(R`<table><thead><tr><th>Skaler</th><th>Vektörel karşılığı</th></tr></thead><tbody>
                            <tr><td>Yol</td><td>Yer değiştirme</td></tr>
                            <tr><td>Sürat</td><td>Hız</td></tr>
                            <tr><td>12 s (zaman)</td><td>12 m kuzeye (yer değiştirme)</td></tr></tbody></table>`),
                        quiz("Aşağıdakilerden hangisi vektörel bir büyüklüktür?", ["İvme", "Enerji", "Sıcaklık", "Kütle"], 0, "İvmenin yönü vardır; diğerleri yalnızca sayı ve birimle verilir."),
                        quiz("Hangisi skaler bir büyüklüktür?", ["Sürat", "Hız", "Kuvvet", "Yer değiştirme"], 0, "Sürat, hızın yönsüz (skaler) karşılığıdır."),
                    ],
                },
                {
                    id: "vize-yol-yer-degistirme", title: "Yol ve Yer Değiştirme",
                    summary: "Yol: gidilen tüm mesafeler. Yer değiştirme: başlangıçtan bitişe ok.",
                    blocks: [
                        simple(R`6 m doğuya, sonra 8 m kuzeye yürüdün. Bacakların toplam 14 m yürüdü (<b>yol</b>), ama başladığın noktaya kuş uçuşu uzaklığın 10 m (<b>yer değiştirme</b>). Dik iki hareket bir dik üçgen kurar; Pisagor işi bitirir.`),
                        formula("Yol ve yer değiştirme", R`$$\text{Toplam yol} = \text{gidilen tüm mesafelerin toplamı}$$
                            $$|\Delta \vec r| = \sqrt{\Delta x^2 + \Delta y^2}\quad(\text{dik doğrultularda})$$`),
                        widget("vecAdd", "İki yürüyüşü topla", R`Önce $\vec A$ doğuya, sonra $\vec B$ kuzeye. Toplam okun boyu yer değiştirmedir; iki okun boyları toplamı ise yoldur.`, { A: [3, 0], B: [0, 4] }),
                        ex("Bir kişi 6 m doğuya, ardından 8 m kuzeye yürüyor. Toplam yolu ve yer değiştirmenin büyüklüğünü bulunuz.", [
                            R`Toplam yol $= 6 + 8 = 14$ m.`,
                            R`Yer değiştirme $= \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10$ m.`,
                        ], R`Yol $= 14$ m, yer değiştirme $= 10$ m`),
                        warn("Yol ile yer değiştirme aynı kavram değildir. Yol skalerdir ve hiç azalmaz; yer değiştirme vektördür ve yalnızca başlangıç ile bitiş noktalarına bakar."),
                        quiz("9 m güneye ve 12 m doğuya yürüyen kişinin yer değiştirmesinin büyüklüğü kaç metredir?", ["15", "21", "3", "108"], 0, R`$\sqrt{9^2 + 12^2} = \sqrt{225} = 15$ m. Yol ise $21$ m'dir.`),
                    ],
                },
            ],
        },

        /* =========================== V.2 =========================== */
        {
            no: "V.2", title: "Hareket", page: 1,
            lessons: [
                {
                    id: "vize-sabit-hiz", title: "Sabit Hızlı Hareket ve Ortalama Hız",
                    summary: "Δx = vt; ortalama hız yer değiştirmeye, ortalama sürat yola bakar.",
                    blocks: [
                        formula("Sabit hız ve ortalamalar", R`$$\Delta x = v\,t$$
                            $$\text{Ortalama hız} = \frac{\text{toplam yer değiştirme}}{\text{toplam zaman}}\qquad \text{Ortalama sürat} = \frac{\text{toplam yol}}{\text{toplam zaman}}$$`),
                        ex("Bir araç düz bir yolda 15 m/s sabit hızla 12 saniye ilerliyor. Alınan yolu, yer değiştirmeyi ve ortalama hızı bulunuz.", [
                            R`Alınan yol $= 15 \times 12 = 180$ m.`,
                            R`Araç yön değiştirmediği için yer değiştirme de $180$ m'dir.`,
                            R`Ortalama hız $= 180 / 12 = 15$ m/s.`,
                        ], R`$180$ m, $180$ m, $15$ m/s`),
                        tip("Yön değişikliği olursa ortalama hız ve ortalama sürat farklı olabilir.", "Not"),
                        quiz("20 m/s sabit hızla 8 s giden aracın yer değiştirmesi kaç metredir?", ["160", "28", "2,5", "80"], 0, R`$\Delta x = vt = 20 \cdot 8$.`),
                    ],
                },
                {
                    id: "vize-sabit-ivme", title: "Sabit İvmeli Hareket",
                    summary: "v = v₀ + at, Δx = v₀t + ½at², v² = v₀² + 2aΔx.",
                    blocks: [
                        formula("Sabit ivme denklemleri", R`$$v = v_0 + a t$$
                            $$\Delta x = v_0 t + \tfrac12 a t^2$$
                            $$v^2 = v_0^2 + 2 a \Delta x$$`),
                        tip(R`Önce verilenleri yaz ($v_0$, $a$, $t$, $\Delta x$, $v$). Hangisi sorulmuyor ve verilmiyorsa, içinde o nicelik <b>olmayan</b> denklemi seç.`, "Hangi denklem?"),
                        widget("kinMotion", "Sabit ivme laboratuvarı", R`Örnekteki değerler hazır: $v_0 = 3$ m/s, $a = 1{,}5$ m/s². Zamanı $t = 4$ s'ye getir ve hızı ile konumu oku.`, { x0: 0, v0: 3, a: 1.5, t: 4, presets: false }),
                        ex(R`Bir bisikletli 3 m/s ilk hızla hareket ederken 1,5 m/s² sabit ivme kazanıyor. 4 saniye sonraki hızı ve bu süredeki yer değiştirmesi nedir?`, [
                            R`Verilenler: $v_0 = 3$ m/s, $a = 1{,}5$ m/s², $t = 4$ s.`,
                            R`Son hız: $v = 3 + 1{,}5 \times 4 = 3 + 6 = 9$ m/s.`,
                            R`Yer değiştirme: $\Delta x = 3 \times 4 + \tfrac12 \times 1{,}5 \times 4^2 = 12 + 12 = 24$ m.`,
                        ], R`$v = 9$ m/s, $\;\Delta x = 24$ m`),
                        quiz(R`$v_0 = 2$ m/s, $a = 3$ m/s², $t = 3$ s ise son hız kaçtır?`, ["11 m/s", "9 m/s", "15 m/s", "6 m/s"], 0, R`$v = 2 + 3 \cdot 3 = 11$ m/s.`),
                        quiz(R`Aynı hareketin ($v_0 = 2$ m/s, $a = 3$ m/s², $t = 3$ s) yer değiştirmesi kaçtır?`, ["19,5 m", "13,5 m", "33 m", "6 m"], 0, R`$\Delta x = 2 \cdot 3 + \tfrac12 \cdot 3 \cdot 9 = 6 + 13{,}5$.`),
                    ],
                },
                {
                    id: "vize-egik-atis", title: "Eğik Atışta İlk Hızın Bileşenleri",
                    summary: "v₀ₓ = v₀ cosθ (yatay), v₀ᵧ = v₀ sinθ (düşey).",
                    blocks: [
                        simple(R`Eğik atılan bir topun ilk hızı çapraz bir oktur. Bu oku yatay ve düşey iki parçaya ayırırız: yatay parça topu ileri taşır, düşey parça yukarı kaldırır.`),
                        formula("İlk hız bileşenleri", R`$$v_{0x} = v_0 \cos\theta \qquad v_{0y} = v_0 \sin\theta$$
                            $\theta$ yatayla yapılan açıdır.`),
                        ex(R`Bir top 25 m/s ilk hızla yatayla 37° açı yapacak şekilde atılıyor ($\cos37^\circ \approx 0{,}8$; $\sin37^\circ \approx 0{,}6$). İlk hızın bileşenlerini bulunuz.`, [
                            R`Yatay bileşen: $v_{0x} = 25 \times 0{,}8 = 20$ m/s.`,
                            R`Düşey bileşen: $v_{0y} = 25 \times 0{,}6 = 15$ m/s.`,
                        ], R`$v_{0x} = 20$ m/s, $\;v_{0y} = 15$ m/s`),
                        quiz(R`$v_0 = 50$ m/s, $\theta = 37^\circ$ ise $v_{0y}$ kaçtır? ($\sin37^\circ \approx 0{,}6$)`, ["30 m/s", "40 m/s", "50 m/s", "25 m/s"], 0, R`$50 \times 0{,}6 = 30$ m/s.`),
                    ],
                },
            ],
        },

        /* =========================== V.3 =========================== */
        {
            no: "V.3", title: "Vektörler", page: 2,
            lessons: [
                {
                    id: "vize-vektor-bilesenleri", title: "Bir Vektörün Bileşenleri",
                    summary: "Açı +x ekseninden ölçülüyorsa: Fₓ = F cosθ, Fᵧ = F sinθ.",
                    blocks: [
                        formula("Bileşenler", R`$$F_x = F\cos\theta \qquad F_y = F\sin\theta$$
                            Açı $+x$ ekseninden ölçülüyorsa $x$ bileşeni kosinüs, $y$ bileşeni sinüs ile bulunur.`),
                        widget("vecComp", "Bileşen ayırıcı", R`Açıyı $60^\circ$'ye getir: $x$ bileşeni büyüklüğün tam yarısı olur ($\cos60^\circ = 0{,}5$).`, { mag: 4, angle: 60, name: "F" }),
                        ex(R`20 N büyüklüğündeki kuvvet $+x$ ekseniyle 60° açı yapıyor. Bileşenlerini bulunuz.`, [
                            R`$F_x = 20\cos60^\circ = 20 \times 0{,}5 = 10$ N.`,
                            R`$F_y = 20\sin60^\circ = 20 \times 0{,}866 = 17{,}32$ N.`,
                        ], R`$\vec F = 10\,${I} + 17{,}32\,${J}$ N`),
                        quiz(R`$F = 16$ N, $\theta = 30^\circ$ ise $F_y$ kaçtır?`, ["8 N", "13,86 N", "16 N", "4 N"], 0, R`$16\sin30^\circ = 16 \times 0{,}5 = 8$ N. ($F_x = 13{,}86$ N)`),
                    ],
                },
                {
                    id: "vize-vektor-toplam", title: "Büyüklük ve Vektör Toplamı",
                    summary: "|A| = √(Aₓ² + Aᵧ² + A_z²); toplamda aynı eksen bileşenleri toplanır.",
                    blocks: [
                        formula("Büyüklük ve toplam", R`$$|\vec A| = \sqrt{A_x^2 + A_y^2 + A_z^2}$$
                            $$\vec A + \vec B = (A_x + B_x)\,${I} + (A_y + B_y)\,${J} + (A_z + B_z)\,${K}$$`),
                        ex(R`$\vec A = 3${I} - 2${J} + 2${K}$ ve $\vec B = -${I} + 4${J} + 2${K}$. (a) Bileşenleri, (b) büyüklükleri, (c) toplamı, (d) toplamın büyüklüğünü bulunuz.`, [
                            R`(a) $A_x = 3,\ A_y = -2,\ A_z = 2$; $\quad B_x = -1,\ B_y = 4,\ B_z = 2$.`,
                            R`(b) $|\vec A| = \sqrt{3^2 + (-2)^2 + 2^2} = \sqrt{17} \approx 4{,}12$; $\quad |\vec B| = \sqrt{(-1)^2 + 4^2 + 2^2} = \sqrt{21} \approx 4{,}58$.`,
                            R`(c) $\vec A + \vec B = (3 - 1)${I} + (-2 + 4)${J} + (2 + 2)${K} = 2${I} + 2${J} + 4${K}$.`,
                            R`(d) $|\vec A + \vec B| = \sqrt{2^2 + 2^2 + 4^2} = \sqrt{24} = 2\sqrt6 \approx 4{,}90$.`,
                        ], R`$\vec A + \vec B = 2${I} + 2${J} + 4${K}$, büyüklüğü $\approx 4{,}90$`),
                        warn(R`Büyüklükler toplanmaz: $|\vec A| + |\vec B| \approx 8{,}70$ ama $|\vec A + \vec B| \approx 4{,}90$. Önce bileşenleri topla, sonra büyüklüğü al.`),
                        widget("vecCalc", "Vektör hesap makinesi", R`Örnekteki vektörleri yaz (ör. <code>3i - 2j + 2k</code>) ve toplamı, büyüklükleri kontrol et.`),
                        quiz(R`$\vec A = 2${I} - ${J} + 2${K}$ vektörünün büyüklüğü kaçtır?`, ["3", "5", "9", "√5"], 0, R`$\sqrt{4 + 1 + 4} = \sqrt9 = 3$.`),
                    ],
                },
                {
                    id: "vize-vektorel-carpim", title: "Vektörel Çarpım (Determinant)",
                    summary: "A × B bir vektördür; determinantla bulunur; A × B = −(B × A).",
                    blocks: [
                        simple(R`Vektörel çarpımın sonucu yine bir <b>vektördür</b>. Bileşenler verildiğinde en güvenli yol, birim vektörleri ilk satıra yazıp $3\times3$ determinantı birinci satıra göre açmaktır.`),
                        formula("Determinant açılımı", R`$$\vec A \times \vec B = \begin{vmatrix} ${I} & ${J} & ${K} \\ A_x & A_y & A_z \\ B_x & B_y & B_z \end{vmatrix} = ${I}(A_yB_z - A_zB_y) - ${J}(A_xB_z - A_zB_x) + ${K}(A_xB_y - A_yB_x)$$`),
                        ex(R`$\vec A = ${I} + 2${J} + 3${K}$ ve $\vec B = 2${I} - ${J} + ${K}$ için $\vec A \times \vec B$'yi bulunuz.`, [
                            R`$\vec A \times \vec B = \begin{vmatrix} ${I} & ${J} & ${K} \\ 1 & 2 & 3 \\ 2 & -1 & 1 \end{vmatrix}$`,
                            R`$= ${I}[2(1) - 3(-1)] - ${J}[1(1) - 3(2)] + ${K}[1(-1) - 2(2)]$`,
                            R`$= 5${I} + 5${J} - 5${K}$`,
                        ], R`$\vec A \times \vec B = 5${I} + 5${J} - 5${K}$`),
                        ex(R`Aynı $\vec A$ ve $\vec B$ ile $\vec C = 2${I} + ${J} - ${K}$ için dağılma özelliğini, $\vec C \times (\vec A + \vec B) = \vec C \times \vec A + \vec C \times \vec B$, gösteriniz.`, [
                            R`$\vec A + \vec B = (1 + 2)${I} + (2 - 1)${J} + (3 + 1)${K} = 3${I} + ${J} + 4${K}$.`,
                            R`$\vec C \times (\vec A + \vec B) = (2, 1, -1) \times (3, 1, 4)$: $${I}$: $1\cdot4 - (-1)\cdot1 = 5$; $${J}$: $(-1)\cdot3 - 2\cdot4 = -11$; $${K}$: $2\cdot1 - 1\cdot3 = -1$. Sonuç: $5${I} - 11${J} - ${K}$.`,
                            R`$\vec C \times \vec A = (2, 1, -1) \times (1, 2, 3) = 5${I} - 7${J} + 3${K}$.`,
                            R`$\vec C \times \vec B = (2, 1, -1) \times (2, -1, 1) = 0${I} - 4${J} - 4${K}$.`,
                            R`Toplam: $(5${I} - 7${J} + 3${K}) + (0${I} - 4${J} - 4${K}) = 5${I} - 11${J} - ${K}$. İki taraf eşittir.`,
                        ], R`$\vec C \times (\vec A + \vec B) = \vec C \times \vec A + \vec C \times \vec B = 5${I} - 11${J} - ${K}$`),
                        warn(R`$\vec A \times \vec B$ ile $\vec B \times \vec A$ aynı değildir: $\vec A \times \vec B = -(\vec B \times \vec A)$. Çarpımın sırası değişirse işaret değişir.`, "Hatırlatma"),
                        widget("vecCalc", "Vektör hesap makinesi", R`$\vec A$ ve $\vec B$'yi yaz; vektörel çarpımı determinant adımlarıyla kontrol et. Sırayı değiştirince işaretin döndüğünü gör.`),
                        quiz(R`$\vec A \times \vec B = 5${I} + 5${J} - 5${K}$ ise $\vec B \times \vec A$ nedir?`, [R`$-5${I} - 5${J} + 5${K}$`, R`$5${I} + 5${J} - 5${K}$`, R`$5${I} - 5${J} + 5${K}$`, "0"], 0, R`$\vec B \times \vec A = -(\vec A \times \vec B)$.`),
                    ],
                },
            ],
        },

        /* =========================== V.4 =========================== */
        {
            no: "V.4", title: "Ölçme ve Hata", page: 3,
            lessons: [
                {
                    id: "vize-mikrometre", title: "Mikrometre ile Ölçüm",
                    summary: "Ölçüm = ana ölçek + tambur bölme sayısı × bölme değeri.",
                    blocks: [
                        formula("Mikrometre okuma", R`$$\text{Ölçüm} = \text{ana ölçek} + (\text{tambur bölme sayısı} \times \text{bir bölmenin değeri})$$`),
                        simple(R`<img src="img/mikrometre.png" alt="Mikrometre: ana ölçekte 4,5 mm, tamburda 27. bölme referans çizgisiyle çakışıyor" loading="lazy" style="display:block;width:100%;height:auto;border-radius:10px;background:#fff">`),
                        ex("Şekildeki mikrometrede ana ölçekte 4,5 mm görülüyor. Tamburda 27. bölme referans çizgisiyle çakışıyor. Her bölme 0,01 mm. Ölçüm nedir?", [
                            R`Tambur okuması $= 27 \times 0{,}01 = 0{,}27$ mm.`,
                            R`Toplam ölçüm $= 4{,}50 + 0{,}27 = 4{,}77$ mm.`,
                        ], R`$4{,}77$ mm`),
                        tip("Mikrometrenin en küçük bölmesi 0,01 mm olduğundan, duyarlılık bu değer olarak belirtilir.", "Duyarlılık"),
                        quiz("Ana ölçek 6,0 mm, tambur 14. bölme, bölme değeri 0,01 mm ise ölçüm nedir?", ["6,14 mm", "6,014 mm", "7,4 mm", "20,0 mm"], 0, R`$6{,}0 + 14 \times 0{,}01 = 6{,}14$ mm.`),
                    ],
                },
                {
                    id: "vize-hata", title: "Mutlak, Bağıl ve Yüzde Hata",
                    summary: "Mutlak hata birim taşır; bağıl ve yüzde hata birimsizdir.",
                    blocks: [
                        formula("Hata türleri", R`$$\text{Mutlak hata} = |\text{ölçülen değer} - \text{gerçek değer}|$$
                            $$\text{Bağıl hata} = \frac{\text{mutlak hata}}{\text{gerçek değer}} \qquad \text{Yüzde hata} = \text{bağıl hata} \times 100$$`),
                        ex("Bir çubuğun gerçek uzunluğu 80,0 cm, ölçülen uzunluğu 78,4 cm'dir. Mutlak, bağıl ve yüzde hatayı bulunuz.", [
                            R`Mutlak hata $= |78{,}4 - 80{,}0| = 1{,}6$ cm.`,
                            R`Bağıl hata $= 1{,}6 / 80{,}0 = 0{,}02$.`,
                            R`Yüzde hata $= 0{,}02 \times 100 = \%2$.`,
                        ], R`$1{,}6$ cm; $\;0{,}02$; $\;\%2$`),
                        warn("Mutlak hata birim taşır (cm, mm…); bağıl ve yüzde hata birimsizdir. Bölerken ölçülen değere değil, gerçek değere böl."),
                        quiz("Gerçek değer 120 cm, ölçülen değer 117 cm ise yüzde hata kaçtır?", ["%2,5", "%3", "%0,025", "%25"], 0, R`Mutlak hata $3$ cm, bağıl hata $3/120 = 0{,}025$, yüzde hata $\%2{,}5$.`),
                    ],
                },
            ],
        },

        /* =========================== V.5 =========================== */
        {
            no: "V.5", title: "Sınav Öncesi Hızlı Tekrar", page: 3,
            lessons: [
                {
                    id: "vize-hizli-tekrar", title: "Hızlı Tekrar Listesi",
                    summary: "Sınavdan önce bir kez göz gezdir.",
                    blocks: [
                        table(R`<table><thead><tr><th>Konu</th><th>Hatırla</th></tr></thead><tbody>
                            <tr><td>Skaler / vektörel</td><td>Skaler: yalnızca büyüklük. Vektörel: büyüklük ve yön.</td></tr>
                            <tr><td>Yol / yer değiştirme</td><td>Yol toplam mesafedir; yer değiştirme başlangıç ve bitiş konumları arasındaki vektördür.</td></tr>
                            <tr><td>Sabit ivme</td><td>$v = v_0 + at$, $\;\Delta x = v_0t + \tfrac12at^2$, $\;v^2 = v_0^2 + 2a\Delta x$</td></tr>
                            <tr><td>Sabit hız</td><td>$\Delta x = vt$</td></tr>
                            <tr><td>Vektör bileşenleri</td><td>$x$ için $\cos$, $y$ için $\sin$ (açı $+x$ ekseninden ölçülüyorsa).</td></tr>
                            <tr><td>Eğik atış</td><td>$v_{0x} = v_0\cos\theta$, $\;v_{0y} = v_0\sin\theta$</td></tr>
                            <tr><td>Vektör büyüklüğü</td><td>$\sqrt{A_x^2 + A_y^2 + A_z^2}$; toplamda aynı eksen bileşenleri toplanır.</td></tr>
                            <tr><td>Vektörel çarpım</td><td>Determinantla bulunur; sıra değişirse işaret değişir.</td></tr>
                            <tr><td>Mikrometre</td><td>Ana ölçek + tambur bölme sayısı × bölme değeri.</td></tr>
                            <tr><td>Hata</td><td>Sırasıyla mutlak, bağıl ve yüzde hata hesaplanır.</td></tr></tbody></table>`),
                        tip(R`Aşağıdaki “Kendini dene” setinde 5 yeni sayısal alıştırma ve adım adım çözümleri var.`, "Şimdi dene"),
                    ],
                },
            ],
        },
    ];

    global.CHAPTERS = global.CHAPTERS || {};
    global.CHAPTERS["vize-hazirlik"] = {
        no: 13, id: "vize-hazirlik", title: "Vize Sınavına Hazırlık",
        intro: "Sınav öncesi özet: skaler/vektörel, yol ve yer değiştirme, sabit hızlı ve sabit ivmeli hareket, eğik atış, vektör bileşenleri ve vektörel çarpım, mikrometre ve hata hesabı.",
        sections,
    };

    const problemSets = [
        {
            id: "problemler-vize", title: "Kendini Dene · Yeni Sayısal Alıştırmalar", src: "Vize hazırlık notu", whole: true,
            sections: ["V.1", "V.2", "V.3", "V.4", "V.5"],
            problems: [
                { no: 1, q: "9 m güneye ve 12 m doğuya yürüyen kişinin toplam yolu ve yer değiştirme büyüklüğü nedir?", a: R`Yol $= 21$ m, yer değiştirme $= 15$ m`, s: [R`Toplam yol $= 9 + 12 = 21$ m.`, R`Yer değiştirme $= \sqrt{9^2 + 12^2} = \sqrt{81 + 144} = \sqrt{225} = 15$ m.`] },
                { no: 2, q: R`$v_0 = 2$ m/s, $a = 3$ m/s², $t = 3$ s ise son hız ve yer değiştirme nedir?`, a: R`$v = 11$ m/s, $\;\Delta x = 19{,}5$ m`, s: [R`$v = v_0 + at = 2 + 3 \times 3 = 11$ m/s.`, R`$\Delta x = v_0t + \tfrac12at^2 = 2 \times 3 + \tfrac12 \times 3 \times 3^2 = 6 + 13{,}5 = 19{,}5$ m.`] },
                { no: 3, q: R`$F = 16$ N, $\theta = 30^\circ$ ise $x$ ve $y$ bileşenleri nedir?`, a: R`$F_x \approx 13{,}86$ N, $\;F_y = 8$ N`, s: [R`$F_x = 16\cos30^\circ = 16 \times 0{,}866 \approx 13{,}86$ N.`, R`$F_y = 16\sin30^\circ = 16 \times 0{,}5 = 8$ N.`] },
                { no: 4, q: "Ana ölçek 6,0 mm, tambur 14. bölme, bölme değeri 0,01 mm ise ölçüm nedir?", a: R`$6{,}14$ mm`, s: [R`Tambur okuması $= 14 \times 0{,}01 = 0{,}14$ mm.`, R`Ölçüm $= 6{,}00 + 0{,}14 = 6{,}14$ mm.`] },
                { no: 5, q: "Gerçek değer 120 cm, ölçülen değer 117 cm ise mutlak, bağıl ve yüzde hata nedir?", a: R`$3$ cm; $\;0{,}025$; $\;\%2{,}5$`, s: [R`Mutlak hata $= |117 - 120| = 3$ cm.`, R`Bağıl hata $= 3 / 120 = 0{,}025$.`, R`Yüzde hata $= 0{,}025 \times 100 = \%2{,}5$.`] },
            ],
        },
    ];

    global.PRACTICE = global.PRACTICE || { tests: [], problemSets: [] };
    problemSets.forEach((s) => (s.chapter = "vize-hazirlik"));
    global.PRACTICE.problemSets.push(...problemSets);
})(window);
