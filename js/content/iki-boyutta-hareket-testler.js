/*
 * Bölüm 4 - İki ve Üç Boyutta Hareket: çoktan seçmeli testler + alıştırma problemlerinin çözümleri.
 * Problemler ders notlarındaki (s. 77-103) konulara göre hazırlanmıştır.
 */
(function (global) {
    "use strict";

    const R = String.raw;
    const mc = (q, options, correct, why) => ({ q, options, correct, why });

    const tests = [
        {
            id: "test-4-1", title: "Test · Vektörel Kinematik ve Eğik Atış", sections: ["4.1", "4.2"],
            desc: "Konum, hız ve ivme vektörleri, eğik atış denklemleri, menzil ve maksimum yükseklik.",
            questions: [
                mc(R`$\vec r(t) = (2t^2 - 1)\,\hat i + 3t\,\hat j$ (m) ise $\vec v(t)$ nedir?`, [R`$4t\,\hat i + 3\,\hat j$`, R`$2t\,\hat i + 3\,\hat j$`, R`$4t\,\hat i$`, R`$4\,\hat i + 3\,\hat j$`], 0, R`Her bileşenin türevi ayrı alınır.`),
                mc(R`Aynı cismin ivmesi nedir?`, [R`$4\,\hat i$ m/s²`, R`$4t\,\hat i$ m/s²`, R`$4\,\hat i + 3\,\hat j$ m/s²`, "0"], 0, R`$a_x = 4$, $a_y = 0$.`),
                mc("Eğik atışta yatay hız bileşeni için hangisi doğrudur?", ["Hareket boyunca sabittir", "Tepe noktasında sıfırdır", "Her saniye g kadar azalır", "Sürekli artar"], 0, R`$a_x = 0$.`),
                mc(R`$v_0 = 30$ m/s ve $\theta_0 = 30^\circ$ ile yerden atılan cismin uçuş süresi kaçtır? ($g = 10$ m/s²)`, ["3 s", "6 s", "1,5 s", "5,2 s"], 0, R`$t = 2v_0\sin\theta_0/g = 2\cdot15/10$.`),
                mc(R`Aynı cismin maksimum yüksekliği kaçtır? ($g = 10$ m/s²)`, ["11,25 m", "22,5 m", "45 m", "15 m"], 0, R`$H = (15)^2/(2\cdot10)$.`),
                mc(R`$v_0 = 20$ m/s ile atılan bir cismin ulaşabileceği en büyük menzil kaçtır? ($g = 10$ m/s²)`, ["40 m", "20 m", "80 m", "400 m"], 0, R`$R_{max} = v_0^2/g$ ($\theta_0 = 45^\circ$).`),
                mc("Menzili en büyük yapan atış açısı (aynı seviyeye düşüş) kaçtır?", ["45°", "30°", "60°", "90°"], 0, R`$\sin2\theta_0 = 1$.`),
                mc("Eğik atışın yörüngesi hangi eğridir?", ["Parabol", "Doğru", "Çember", "Hiperbol"], 0, R`$y = ax + bx^2$.`),
                mc(R`20 m yükseklikten yatay atılan bir taş kaç saniyede yere düşer? ($g = 10$ m/s²)`, ["2 s", "4 s", "1 s", "√2 s"], 0, R`$20 = 5t^2$.`),
                mc(R`Aynı taş 12 m/s ile yatay atılmışsa kaç metre ileride yere düşer?`, ["24 m", "12 m", "48 m", "20 m"], 0, R`$x = 12 \cdot 2$.`),
            ],
        },
        {
            id: "test-4-2", title: "Test · Dairesel ve Bağıl Hareket", sections: ["4.3", "4.4"],
            desc: "Düzgün dairesel hareket, merkezcil ivme, periyot, bağıl hız, nehir problemleri.",
            questions: [
                mc("Düzgün dairesel harekette ivmenin yönü nedir?", ["Merkeze doğru", "Teğet", "Merkezden dışarı", "Hız yönünde"], 0, "Merkezcil ivme."),
                mc(R`$r = 2$ m, $v = 4$ m/s ise merkezcil ivme kaçtır?`, ["8 m/s²", "2 m/s²", "16 m/s²", "0,5 m/s²"], 0, R`$a = v^2/r = 16/2$.`),
                mc(R`Yarıçap sabitken sürat 3 katına çıkarsa merkezcil ivme kaç katına çıkar?`, ["9", "3", "1/3", "6"], 0, R`$a \propto v^2$.`),
                mc(R`Yarıçapı $r = 5$ m olan çembersel yolda $v = \pi$ m/s ile dönen cismin periyodu kaçtır?`, ["10 s", "5 s", "2π s", "π s"], 0, R`$T = 2\pi r/v = 10\pi/\pi$.`),
                mc("Salınan bir sarkaçta ivmenin teğetsel bileşeni neyi değiştirir?", ["Süratin büyüklüğünü", "Hızın yönünü", "Yarıçapı", "Hiçbir şeyi"], 0, R`$a_t$ sürati, $a_r$ yönü değiştirir.`),
                mc("Zıt yönlerde 50 km/sa ve 70 km/sa ile giden iki aracın birbirine göre hızlarının büyüklüğü kaçtır?", ["120 km/sa", "20 km/sa", "60 km/sa", "70 km/sa"], 0, "Zıt yönlerde hızlar toplanır."),
                mc(R`Bağıl hız formülü hangisidir?`, [R`$\vec v_{bağıl} = \vec v_{bakılan} - \vec v_{bakan}$`, R`$\vec v_{bağıl} = \vec v_{bakan} - \vec v_{bakılan}$`, R`$\vec v_{bağıl} = \vec v_{bakan} + \vec v_{bakılan}$`, R`$\vec v_{bağıl} = |\vec v_{bakan}|$`], 0, "Bakandan bakılana çizilen vektör."),
                mc(R`Suya göre hızı 6 m/s olan kayık, akıntı hızı 2 m/s olan nehirde akıntı yönünde gidiyor. Yere göre hızı kaçtır?`, ["8 m/s", "4 m/s", "6 m/s", "√40 m/s"], 0, "Aynı yön: toplanır."),
                mc(R`60 m genişliğindeki nehirde suya göre 3 m/s hızla, burnunu karşıya tutarak geçen kayığın geçiş süresi kaçtır? (akıntı 4 m/s)`, ["20 s", "12 s", "15 s", "60 s"], 0, R`$t = 60/3$; akıntı süreyi değiştirmez.`),
                mc(R`Aynı kayık karşı kıyıda başlangıç noktasının tam karşısından ne kadar uzağa çıkar?`, ["80 m", "60 m", "100 m", "20 m"], 0, R`$LM = v_{su}t = 4\cdot20$.`),
            ],
        },
    ];

    const problemSets = [
        {
            id: "problemler-4", title: "Alıştırma Problemleri · İki ve Üç Boyutta Hareket", src: "Ders notu konularından · s. 77–103", whole: true,
            sections: ["4.1", "4.2", "4.3", "4.4"],
            problems: [
                { no: 1, q: R`Bir parçacığın konumu $\vec r(t) = (t^3 - 2t)\,\hat i + (4 - t^2)\,\hat j$ (m) ile veriliyor. $t = 2$ s'de hız ve ivme vektörlerini bulunuz.`, a: R`$\vec v = 10\,\hat i - 4\,\hat j$ m/s, $\;\vec a = 12\,\hat i - 2\,\hat j$ m/s²`, s: [R`$\vec v = (3t^2 - 2)\,\hat i - 2t\,\hat j \Rightarrow \vec v(2) = 10\,\hat i - 4\,\hat j$ m/s.`, R`$\vec a = 6t\,\hat i - 2\,\hat j \Rightarrow \vec a(2) = 12\,\hat i - 2\,\hat j$ m/s².`] },
                { no: 2, q: R`Orijinden $\vec v_0 = 3\,\hat i + 4\,\hat j$ m/s ilk hızıyla harekete başlayan cismin ivmesi $\vec a = 2\,\hat i - \hat j$ m/s²'dir. $t = 4$ s'de konumunu ve hızını bulunuz.`, a: R`$\vec r = 28\,\hat i + 8\,\hat j$ m, $\;\vec v = 11\,\hat i$ m/s`, s: [R`$x = 3\cdot4 + \tfrac12\cdot2\cdot16 = 28$ m; $\;y = 4\cdot4 - \tfrac12\cdot1\cdot16 = 8$ m.`, R`$v_x = 3 + 2\cdot4 = 11$; $\;v_y = 4 - 4 = 0$.`] },
                { no: 3, q: R`Bir futbolcu topu yatayla $37^\circ$ açıyla $25$ m/s hızla vuruyor ($g = 10$ m/s², $\sin37^\circ = 0{,}6$, $\cos37^\circ = 0{,}8$). Topun havada kalma süresini, menzilini ve maksimum yüksekliğini bulunuz.`, a: R`$t = 3$ s, $\;R = 60$ m, $\;H = 11{,}25$ m`, s: [R`$v_{0x} = 20$ m/s, $\;v_{0y} = 15$ m/s.`, R`$t = 2\cdot15/10 = 3$ s; $\;R = 20\cdot3 = 60$ m.`, R`$H = 15^2/(2\cdot10) = 11{,}25$ m.`] },
                { no: 4, q: R`Bir okçu oku yatay olarak 50 m/s hızla atıyor ve ok 25 m ötedeki hedefe çarpıyor. Ok, nişan alınan noktanın ne kadar altına çarpar? ($g = 9{,}8$ m/s²)`, a: R`$\approx 1{,}23$ m`, s: [R`$t = 25/50 = 0{,}5$ s.`, R`$\Delta y = \tfrac12gt^2 = 4{,}9\cdot0{,}25 \approx 1{,}23$ m.`] },
                { no: 5, q: R`Bir top 60 m yüksekliğindeki bir uçurumun kenarından yatayla $53^\circ$ yukarı doğru 25 m/s ile atılıyor ($g = 10$ m/s², $\sin53^\circ = 0{,}8$). Top kaç saniyede yere düşer ve uçurumun dibinden ne kadar uzağa düşer?`, a: R`$t = 6$ s, $\;x = 90$ m`, s: [R`$v_{0x} = 15$, $v_{0y} = 20$ m/s.`, R`$-60 = 20t - 5t^2 \Rightarrow t^2 - 4t - 12 = 0 \Rightarrow (t - 6)(t + 2) = 0 \Rightarrow t = 6$ s.`, R`$x = 15\cdot6 = 90$ m.`] },
                { no: 6, q: R`Dünya, Güneş etrafında yarıçapı $1{,}5 \times 10^{11}$ m olan bir yörüngede bir yılda ($3{,}16 \times 10^{7}$ s) bir tur atar. Dünya'nın yörünge süratini ve merkezcil ivmesini bulunuz.`, a: R`$v \approx 2{,}98 \times 10^{4}$ m/s, $\;a \approx 5{,}9 \times 10^{-3}$ m/s²`, s: [R`$v = \dfrac{2\pi r}{T} = \dfrac{2\pi(1{,}5 \times 10^{11})}{3{,}16 \times 10^{7}} \approx 2{,}98 \times 10^{4}$ m/s.`, R`$a = \dfrac{v^2}{r} = \dfrac{(2{,}98 \times 10^4)^2}{1{,}5 \times 10^{11}} \approx 5{,}9 \times 10^{-3}$ m/s².`] },
                { no: 7, q: R`Bir çamaşır makinesinin kazanı (yarıçap 0,25 m) dakikada 1200 devirle dönüyor. Kazan çeperindeki bir noktanın merkezcil ivmesi $g$'nin kaç katıdır? ($g = 9{,}8$ m/s²)`, a: R`$a \approx 3950$ m/s² $\approx 403\,g$`, s: [R`$f = 1200/60 = 20$ dev/s, $\;T = 0{,}05$ s.`, R`$v = 2\pi r/T = 2\pi(0{,}25)/0{,}05 \approx 31{,}4$ m/s.`, R`$a = v^2/r = 31{,}4^2/0{,}25 \approx 3950$ m/s² $\approx 403\,g$.`] },
                { no: 8, q: R`Bir uçak havaya göre 200 km/sa hızla kuzeye yönelmiştir. Batıdan doğuya 50 km/sa hızla rüzgâr esiyor. Uçağın yere göre hızını ve yönünü bulunuz.`, a: R`$\approx 206$ km/sa, kuzeyden $\approx 14^\circ$ doğuya`, s: [R`$\vec v_{UY} = \vec v_{UH} + \vec v_{HY} = 50\,\hat i + 200\,\hat j$ km/sa.`, R`$|\vec v_{UY}| = \sqrt{50^2 + 200^2} \approx 206$ km/sa.`, R`$\theta = \tan^{-1}(50/200) \approx 14^\circ$ (kuzeyden doğuya).`] },
                { no: 9, q: R`Genişliği 120 m olan bir nehirde akıntı hızı 3 m/s'dir. Suya göre hızı 5 m/s olan bir yüzücü tam karşıya varmak istiyor. Hangi açıyla yüzmeli ve geçiş ne kadar sürer?`, a: R`Akıntıya karşı, karşı doğrultudan $\approx 36{,}9^\circ$; $t = 30$ s`, s: [R`Akıntıyı sıfırlamak için: $5\sin\alpha = 3 \Rightarrow \alpha \approx 36{,}9^\circ$.`, R`Yere göre hız: $\sqrt{5^2 - 3^2} = 4$ m/s (tam karşıya).`, R`$t = 120/4 = 30$ s.`] },
                { no: 10, q: R`Yürüyen bir merdiven duran birini 1. kattan 2. kata 30 s'de çıkarıyor. Merdiven dururken bir kişi yürüyerek 60 s'de çıkıyor. Kişi hareket eden merdivende yürürse kaç saniyede çıkar?`, a: R`$20$ s`, s: [R`Merdiven uzunluğu $L$: $v_m = L/30$, $\;v_k = L/60$.`, R`Yere göre hız: $v_m + v_k = L\left(\dfrac{1}{30} + \dfrac{1}{60}\right) = \dfrac{L}{20}$.`, R`$t = L / (L/20) = 20$ s.`] },
            ],
        },
    ];

    global.PRACTICE = global.PRACTICE || { tests: [], problemSets: [] };
    tests.forEach((t) => (t.chapter = "iki-boyutta-hareket"));
    problemSets.forEach((s) => (s.chapter = "iki-boyutta-hareket"));
    global.PRACTICE.tests.push(...tests);
    global.PRACTICE.problemSets.push(...problemSets);
})(window);
