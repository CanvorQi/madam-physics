/*
 * Bölüm 6 - Kuvvet ve Hareket II: çoktan seçmeli testler + alıştırma problemlerinin çözümleri.
 * Problemler ders notlarındaki (s. 124-141) konulara göre hazırlanmıştır.
 */
(function (global) {
    "use strict";

    const R = String.raw;
    const mc = (q, options, correct, why) => ({ q, options, correct, why });

    const tests = [
        {
            id: "test-6-1", title: "Test · Sürtünme", sections: ["6.1", "6.2"],
            desc: "Statik ve kinetik sürtünme, katsayılar, kritik açı, sürtünmeli eğik düzlem ve sistemler.",
            questions: [
                mc("Statik sürtünme kuvveti için hangisi doğrudur?", [R`$0$ ile $\mu_sN$ arasında değişir`, R`Her zaman $\mu_sN$'dir`, "Her zaman sıfırdır", "Hareket yönündedir"], 0, R`$0 \le f_s \le \mu_sN$.`),
                mc("Genellikle hangisi doğrudur?", [R`$\mu_k < \mu_s$`, R`$\mu_k > \mu_s$`, R`$\mu_k = \mu_s$`, R`$\mu_k = 0$`], 0, "Kaydırmaya başlamak, kaydırmayı sürdürmekten zordur."),
                mc(R`20 kg'lık sandık için $\mu_s = 0{,}5$. Sandığı kaydırmaya başlatmak için en az kaç N gerekir? ($g = 10$ m/s²)`, ["100 N", "200 N", "50 N", "10 N"], 0, R`$\mu_smg$.`),
                mc(R`Aynı sandık $\mu_k = 0{,}3$ ile kayarken 80 N'luk yatay kuvvetle itiliyor. İvmesi kaçtır?`, ["1 m/s²", "4 m/s²", "2,5 m/s²", "0"], 0, R`$(80 - 60)/20$.`),
                mc("Kinetik sürtünme katsayısı neye bağlı değildir?", ["Cismin hızına", "Yüzeylerin cinsine", "Yüzeylerin pürüzlülüğüne", "Hiçbirine bağlı değildir"], 0, R`$\mu_k$ hızdan bağımsızdır.`),
                mc(R`Bir blok $30^\circ$'de kaymaya başlıyor. $\mu_s$ kaçtır?`, ["≈ 0,58", "0,5", "0,87", "1,73"], 0, R`$\tan30^\circ$.`),
                mc(R`$\mu_k = 0{,}25$ olan $37^\circ$'lik eğik düzlemde aşağı kayan bloğun ivmesi kaçtır? ($g = 10$, $\sin37^\circ = 0{,}6$)`, ["4 m/s²", "6 m/s²", "2 m/s²", "8 m/s²"], 0, R`$10(0{,}6 - 0{,}25\cdot0{,}8)$.`),
                mc(R`Yatayda 20 m/s ile kaydırılan bir disk 100 m'de duruyor. $\mu_k$ kaçtır? ($g = 10$ m/s²)`, ["0,2", "0,1", "0,4", "0,02"], 0, R`$a = -2$ m/s², $\mu_k = 2/10$.`),
                mc("Bavulu yatayla eğik yukarı doğru çekmek sürtünmeyi neden azaltır?", ["Normal kuvveti azaltır", "Kütleyi azaltır", "Katsayıyı azaltır", "Azaltmaz"], 0, R`$N = mg - F\sin\theta$.`),
                mc(R`Kayan bir cisimde sürtünme kuvvetinin yönü nedir?`, ["Harekete ters", "Hareket yönünde", "Yüzeye dik", "Aşağı"], 0, "Kinetik sürtünme harekete terstir."),
            ],
        },
        {
            id: "test-6-2", title: "Test · Merkezcil Kuvvet", sections: ["6.3"],
            desc: "Merkezcil kuvvet, düz ve eğimli viraj, rotor, düşey çember, konik sarkaç, ivmeli vagon.",
            questions: [
                mc("Merkezcil kuvvet hakkında hangisi doğrudur?", ["Dönen cisme etkiyen net kuvvettir", "Yeni bir kuvvet türüdür", "Merkezden dışarı doğrudur", "Sadece iplerde oluşur"], 0, "Sürtünme, N, T veya mg olabilir."),
                mc(R`2 kg'lık cisim 0,5 m yarıçaplı çemberde 3 m/s ile dönüyor. Merkezcil kuvvet kaçtır?`, ["36 N", "12 N", "18 N", "9 N"], 0, R`$2\cdot9/0{,}5$.`),
                mc("Düz yatay virajda arabaya merkezcil kuvveti ne sağlar?", ["Statik sürtünme", "Kinetik sürtünme", "Ağırlık", "Normal kuvvet"], 0, "Lastikler yola göre kaymaz."),
                mc(R`Sürtünmesiz eğimli virajda ideal hız için hangisi doğrudur?`, [R`$\tan\theta = v^2/(gR)$`, R`$\sin\theta = v^2/(gR)$`, R`$\tan\theta = gR/v^2$`, R`$\cos\theta = v/(gR)$`], 0, R`$N\sin\theta = mv^2/R$, $N\cos\theta = mg$.`),
                mc("Rotorda çocuğa merkezcil kuvveti ne sağlar?", ["Duvarın normal kuvveti", "Sürtünme", "Ağırlık", "Hayali kuvvet"], 0, "N yatay ve merkeze doğrudur."),
                mc(R`Rotor için minimum hız ifadesi hangisidir?`, [R`$\sqrt{Rg/\mu_s}$`, R`$\sqrt{\mu_sRg}$`, R`$\sqrt{Rg}$`, R`$Rg/\mu_s$`], 0, R`$mg = \mu_smv^2/R$.`),
                mc(R`$R = 10$ m'lik dikey döngünün tepesinde minimum hız kaçtır? ($g = 10$ m/s²)`, ["10 m/s", "100 m/s", "√10 m/s", "20 m/s"], 0, R`$\sqrt{gR}$.`),
                mc(R`0,2 kg'lık taş 0,8 m'lik iple düşey çemberde dönüyor; alt noktada hızı 4 m/s. İp gerilmesi kaçtır? ($g = 10$ m/s²)`, ["6 N", "4 N", "2 N", "8 N"], 0, R`$T = 0{,}2(16/0{,}8 + 10)$.`),
                mc("Konik sarkaçta ip gerilmesinin yatay bileşeni neye eşittir?", [R`$mv^2/r$`, R`$mg$`, R`$mg\tan\theta$'nın tersi`, "Sıfır"], 0, R`$T\sin\theta$ merkezcildir.`),
                mc(R`İvmeli vagonda sarkaç düşeyle $\theta$ açısı yapıyorsa vagonun ivmesi nedir?`, [R`$g\tan\theta$`, R`$g\sin\theta$`, R`$g\cos\theta$`, R`$g/\tan\theta$`], 0, R`$T\sin\theta = ma$, $T\cos\theta = mg$.`),
            ],
        },
    ];

    const problemSets = [
        {
            id: "problemler-6", title: "Alıştırma Problemleri · Kuvvet ve Hareket II", src: "Ders notu konularından · s. 124–141", whole: true,
            sections: ["6.1", "6.2", "6.3"],
            problems: [
                { no: 1, q: R`25 kg'lık bir sandığı yatay zeminde harekete geçirmek için en az 75 N, sabit hızla sürüklemek için 60 N yatay kuvvet gerekiyor. $\mu_s$ ve $\mu_k$'yı bulunuz ($g = 10$ m/s²).`, a: R`$\mu_s = 0{,}3$, $\;\mu_k = 0{,}24$`, s: [R`$N = 250$ N.`, R`$\mu_s = 75/250 = 0{,}3$.`, R`Sabit hız: $F = f_k \Rightarrow \mu_k = 60/250 = 0{,}24$.`] },
                { no: 2, q: R`5 kg'lık bir blok, $\mu_k = 0{,}2$ olan yatay zeminde 30 N'luk yatay kuvvetle çekiliyor. İvmeyi ve 4 s sonundaki hızı bulunuz (durgun başlıyor, $g = 10$ m/s²).`, a: R`$a = 4$ m/s², $\;v = 16$ m/s`, s: [R`$f_k = 0{,}2 \times 50 = 10$ N.`, R`$a = (30 - 10)/5 = 4$ m/s².`, R`$v = at = 16$ m/s.`] },
                { no: 3, q: R`Bir blok $\mu_k = 0{,}3$ olan $37^\circ$'lik eğik düzlemde, eğim boyunca yukarı doğru 12 m/s ilk hızla fırlatılıyor ($g = 10$ m/s², $\sin37^\circ = 0{,}6$). Durana kadar kaç metre çıkar?`, a: R`$\approx 8{,}57$ m`, s: [R`Çıkarken sürtünme de aşağı: $a = -g(\sin\theta + \mu_k\cos\theta) = -10(0{,}6 + 0{,}24) = -8{,}4$ m/s².`, R`$0 = 144 - 2(8{,}4)d \Rightarrow d \approx 8{,}57$ m.`] },
                { no: 4, q: R`Aynı blok tepede durduktan sonra geri kayar mı? Kayarsa ivmesi nedir? ($\mu_s = 0{,}5$)`, a: R`Kayar; $a = 3{,}6$ m/s² (aşağı)`, s: [R`Kayma koşulu: $\tan37^\circ = 0{,}75 > \mu_s = 0{,}5$: kayar.`, R`$a = g(\sin\theta - \mu_k\cos\theta) = 10(0{,}6 - 0{,}24) = 3{,}6$ m/s².`] },
                { no: 5, q: R`Yatay masadaki 4 kg'lık blok ($\mu_k = 0{,}25$), makaradan geçen iple asılı 2 kg'lık kütleye bağlıdır ($g = 10$ m/s²). İvmeyi ve gerilmeyi bulunuz.`, a: R`$a = 1{,}67$ m/s², $\;T \approx 16{,}7$ N`, s: [R`$f_k = 0{,}25 \times 40 = 10$ N.`, R`$a = \dfrac{m_1g - f_k}{m_1 + m_2} = \dfrac{20 - 10}{6} \approx 1{,}67$ m/s².`, R`$T = m_1(g - a) = 2(10 - 1{,}67) \approx 16{,}7$ N.`] },
                { no: 6, q: R`Sürtünmesiz zemindeki 6 kg'lık kalasın üstünde 2 kg'lık blok var ($\mu_s = 0{,}3$). Kalasa yatay $F$ kuvveti uygulanıyor. Bloğun kaymadan kalasla birlikte hareket edebileceği en büyük $F$ nedir? ($g = 10$ m/s²)`, a: R`$F_{max} = 24$ N`, s: [R`Bloğu ivmelendiren tek kuvvet statik sürtünmedir: $a_{max} = \mu_sg = 3$ m/s².`, R`Birlikte: $F_{max} = (6 + 2) \times 3 = 24$ N.`] },
                { no: 7, q: R`1200 kg'lık bir araba 60 m yarıçaplı düz virajı 15 m/s ile dönüyor. Gereken sürtünme kuvvetini ve en küçük $\mu_s$'yi bulunuz ($g = 10$ m/s²).`, a: R`$f_s = 4500$ N, $\;\mu_s \ge 0{,}375$`, s: [R`$f_s = mv^2/R = 1200 \times 225/60 = 4500$ N.`, R`$\mu_s \ge \dfrac{f_s}{mg} = \dfrac{4500}{12\,000} = 0{,}375$.`] },
                { no: 8, q: R`100 m yarıçaplı bir viraj sürtünmesiz durumda 72 km/sa için tasarlanacaktır. Eğim açısı ne olmalıdır? ($g = 10$ m/s²)`, a: R`$\theta \approx 21{,}8^\circ$`, s: [R`$v = 20$ m/s.`, R`$\tan\theta = \dfrac{v^2}{gR} = \dfrac{400}{1000} = 0{,}4 \Rightarrow \theta \approx 21{,}8^\circ$.`] },
                { no: 9, q: R`Bir lunapark rotorunun yarıçapı 2,5 m ve duvar ile kişi arasındaki $\mu_s = 0{,}4$'tür. Zemin çekildiğinde kişinin kaymaması için en küçük hız ve dakikadaki devir sayısı nedir? ($g = 10$ m/s²)`, a: R`$v_{min} = 7{,}9$ m/s, $\;\approx 30$ dev/dk`, s: [R`$v = \sqrt{Rg/\mu_s} = \sqrt{25/0{,}4} = \sqrt{62{,}5} \approx 7{,}9$ m/s.`, R`$T = 2\pi R/v = 15{,}7/7{,}9 \approx 1{,}99$ s $\Rightarrow$ $60/1{,}99 \approx 30$ dev/dk.`] },
                { no: 10, q: R`0,5 kg'lık bir top 1 m'lik ipin ucunda düşey çemberde dönüyor. Üst noktada hızı 5 m/s ise ip gerilmesi nedir? Topun üst noktadan geçebilmesi için en küçük hız nedir? ($g = 10$ m/s²)`, a: R`$T_{üst} = 7{,}5$ N, $\;v_{min} = \sqrt{10} \approx 3{,}16$ m/s`, s: [R`Üst nokta: $T + mg = mv^2/R \Rightarrow T = 0{,}5(25 - 10) = 7{,}5$ N.`, R`$T = 0$ için $v_{min} = \sqrt{gR} = \sqrt{10}$ m/s.`] },
            ],
        },
    ];

    global.PRACTICE = global.PRACTICE || { tests: [], problemSets: [] };
    tests.forEach((t) => (t.chapter = "kuvvet-hareket-2"));
    problemSets.forEach((s) => (s.chapter = "kuvvet-hareket-2"));
    global.PRACTICE.tests.push(...tests);
    global.PRACTICE.problemSets.push(...problemSets);
})(window);
