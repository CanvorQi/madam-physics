/*
 * Bölüm 1 - Ölçme: çoktan seçmeli test + alıştırma problemlerinin çözümleri.
 * Problemler ders notlarındaki (s. 2-16) konulara göre hazırlanmıştır.
 */
(function (global) {
    "use strict";

    const R = String.raw;
    const mc = (q, options, correct, why) => ({ q, options, correct, why });

    const tests = [
        {
            id: "test-1-1", title: "Test · Ölçme ve Birimler", sections: ["1.1", "1.2", "1.3"],
            desc: "SI temel büyüklükleri, standartlar, birim dönüşümleri, ön ekler, anlamlı sayılar, ölçme aletleri.",
            questions: [
                mc("SI birim sisteminde kaç temel büyüklük vardır?", ["7", "3", "5", "10"], 0, "Uzunluk, kütle, zaman, akım, sıcaklık, madde miktarı, ışık şiddeti."),
                mc("Hangisi türetilmiş bir büyüklüktür?", ["Kuvvet", "Kütle", "Zaman", "Sıcaklık"], 0, R`Kuvvet: kg·m/s² = N.`),
                mc("Sıcaklığın SI birimi nedir?", ["Kelvin", "Santigrat derece", "Fahrenhayt", "Joule"], 0, "SI temel birimi kelvindir (K)."),
                mc("Günümüzde kilogram hangi doğa sabitine bağlanarak tanımlanır?", ["Planck sabiti", "Işık hızı", "Yerçekimi ivmesi", "Avogadro sayısı"], 0, R`$h = 6{,}626 \times 10^{-34}$ J·s.`),
                mc("54 km/sa kaç m/s'dir?", ["15", "54", "194,4", "5,4"], 0, R`$54 / 3{,}6 = 15$.`),
                mc("20 m/s kaç km/sa'tir?", ["72", "5,6", "20", "7,2"], 0, R`$20 \times 3{,}6 = 72$.`),
                mc(R`$1$ cm² kaç m²'dir?`, [R`$10^{-4}$`, R`$10^{-2}$`, R`$10^{-6}$`, R`$10^{2}$`], 0, R`$(10^{-2}\text{ m})^2 = 10^{-4}$ m².`),
                mc("“nano” ön ekinin çarpanı nedir?", [R`$10^{-9}$`, R`$10^{-6}$`, R`$10^{-12}$`, R`$10^{9}$`], 0, "Nano = milyarda bir."),
                mc(R`$3{,}0$ m'lik yolu $1{,}25$ s'de alan cismin hızı kaç anlamlı sayıyla yazılmalıdır?`, ["2", "3", "4", "1"], 0, R`$3{,}0$ iki anlamlı sayılı: $v = 2{,}4$ m/s.`),
                mc("Duyarlılığı 0,01 mm olan ölçme aleti hangisidir?", ["Mikrometre", "Cetvel", "Verniyeli kumpas (0,1 mm)", "Şerit metre"], 0, "Mikrometrenin tambur bölmesi 0,01 mm'dir."),
            ],
        },
    ];

    const problemSets = [
        {
            id: "problemler-1", title: "Alıştırma Problemleri · Ölçme", src: "Ders notu konularından · s. 2–16", whole: true,
            sections: ["1.1", "1.2", "1.3"],
            problems: [
                { no: 1, q: R`Işık boşlukta $c = 3{,}00 \times 10^{8}$ m/s hızla gider. Işığın 1 ns'de aldığı yolu cm cinsinden bulunuz.`, a: R`$30{,}0$ cm`, s: [R`$1$ ns $= 10^{-9}$ s.`, R`$d = ct = 3{,}00 \times 10^{8} \times 10^{-9} = 0{,}300$ m.`, R`$0{,}300$ m $= 30{,}0$ cm.`] },
                { no: 2, q: R`Bir futbol sahası $105$ m $\times$ $68$ m boyutlarındadır. Alanını (a) m², (b) km², (c) cm² cinsinden bulunuz.`, a: R`$7140$ m² $= 7{,}14 \times 10^{-3}$ km² $= 7{,}14 \times 10^{7}$ cm²`, s: [R`(a) $A = 105 \times 68 = 7140$ m².`, R`(b) $1$ km² $= 10^6$ m² $\Rightarrow 7140 / 10^6 = 7{,}14 \times 10^{-3}$ km².`, R`(c) $1$ m² $= 10^4$ cm² $\Rightarrow 7140 \times 10^4 = 7{,}14 \times 10^{7}$ cm².`] },
                { no: 3, q: R`Bir yılda kaç saniye vardır? (1 yıl = 365 gün)`, a: R`$\approx 3{,}15 \times 10^{7}$ s`, s: [R`$365 \times 24 \times 3600$.`, R`$= 31\,536\,000 \approx 3{,}15 \times 10^{7}$ s.`] },
                { no: 4, q: R`Bir musluktan dakikada $12$ L su akıyor. Akış hızını m³/s cinsinden bulunuz.`, a: R`$2{,}0 \times 10^{-4}$ m³/s`, s: [R`$12\ \dfrac{\text{L}}{\text{dk}} \times \dfrac{10^{-3}\text{ m}^3}{1\text{ L}} \times \dfrac{1\text{ dk}}{60\text{ s}}$.`, R`$= \dfrac{12 \times 10^{-3}}{60} = 2{,}0 \times 10^{-4}$ m³/s.`] },
                { no: 5, q: R`Suyun yoğunluğu $1{,}00$ g/cm³'tür. Bunu kg/m³ cinsinden ifade ediniz.`, a: R`$1{,}00 \times 10^{3}$ kg/m³`, s: [R`$1\ \dfrac{\text{g}}{\text{cm}^3} \times \dfrac{10^{-3}\text{ kg}}{1\text{ g}} \times \dfrac{10^{6}\text{ cm}^3}{1\text{ m}^3}$.`, R`$= 10^{3}$ kg/m³.`] },
                { no: 6, q: R`Dünya'nın yarıçapı $R = 6370$ km'dir. Dünya'yı küre kabul ederek hacmini m³ cinsinden bulunuz.`, a: R`$\approx 1{,}08 \times 10^{21}$ m³`, s: [R`$R = 6{,}37 \times 10^{6}$ m.`, R`$V = \tfrac43\pi R^3 = \tfrac43\pi\,(6{,}37 \times 10^{6})^3$.`, R`$(6{,}37)^3 \approx 258{,}5 \Rightarrow V \approx 4{,}189 \times 258{,}5 \times 10^{18} \approx 1{,}08 \times 10^{21}$ m³.`] },
                { no: 7, q: R`Bir dikdörtgenin kenarları $12{,}5$ cm ve $3{,}2$ cm ölçülmüştür. Alanını doğru sayıda anlamlı sayıyla yazınız.`, a: R`$40$ cm² ($4{,}0 \times 10^{1}$ cm²)`, s: [R`$12{,}5 \times 3{,}2 = 40{,}0$ cm².`, R`$3{,}2$ iki anlamlı sayılıdır; sonuç iki anlamlı sayıyla: $4{,}0 \times 10^{1}$ cm².`] },
                { no: 8, q: R`Ana ölçeği $7{,}0$ mm gösteren bir mikrometrede tamburun $38$. bölmesi referans çizgisiyle çakışıyor (bölme değeri $0{,}01$ mm). Ölçüm kaç mm'dir?`, a: R`$7{,}38$ mm`, s: [R`Tambur: $38 \times 0{,}01 = 0{,}38$ mm.`, R`Toplam: $7{,}0 + 0{,}38 = 7{,}38$ mm.`] },
            ],
        },
    ];

    global.PRACTICE = global.PRACTICE || { tests: [], problemSets: [] };
    tests.forEach((t) => (t.chapter = "olcme"));
    problemSets.forEach((s) => (s.chapter = "olcme"));
    global.PRACTICE.tests.push(...tests);
    global.PRACTICE.problemSets.push(...problemSets);
})(window);
