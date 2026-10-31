# Madam Fizik

Fiziği en basit hâliyle anlatan, etkileşimli araçlı web uygulaması (PWA). Madam Matematik ile aynı kabuğu kullanır.
Şu an **Genel Fizik I Ders Notları**'ndan **Bölüm 2: Vektörler** (2.1–2.7, 12 ders) ve **Bölüm 3: Bir Doğru Boyunca Hareket** (3.1–3.8, 10 ders) hazır; her bölümde 3 test ve alıştırma problemlerinin çözümü dahil.

Kurulum veya derleme adımı yoktur; saf HTML/CSS/JS'dir.

## Yerelde çalıştırma

```bash
python -m http.server 8000
# tarayıcıda: http://localhost:8000
```

(Service worker `file://` üzerinden çalışmaz; bir sunucuyla aç.)

## GitHub Pages'te yayınlama

1. Bu klasörü bir GitHub deposuna yükle (`index.html` depo kökünde olmalı). PDF'i yüklemek zorunlu değil.
2. Depo → **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch: `main`, klasör: `/ (root)`.
3. Birkaç dakika sonra `https://<kullanıcı-adı>.github.io/<depo-adı>/` adresinde açılır.

İlerleme `madamf_*` anahtarlarıyla, önbellek `madam-fizik-*` adıyla saklanır; aynı adreste yayınlanan Madam Matematik ile karışmaz.

## Dosya yapısı

| Dosya | Görevi |
|---|---|
| `index.html` | Uygulama kabuğu (sol menü, mobil üst/alt menü) |
| `css/style.css` | Tasarım (açık/koyu tema) |
| `js/parser.js`, `js/plot.js` | İfade ayrıştırıcı ve canvas grafik motoru (`poly` öğesi, `grid: false` seçeneği) |
| `js/widgets.js` | Genel etkileşimli araçlar (Madam Matematik'ten) |
| `js/vektor-araclari.js` | Vektör araçları: `vecAdd`, `vecComp`, `vecScale`, `vecDot`, `vecCross` (3B), `vecSum`, `vecCalc` |
| `js/content/vektorler.js` | Bölüm 2 dersleri + `COURSE` (bölüm listesi) |
| `js/content/vektorler-testler.js` | Bölüm 2 testleri ve alıştırma problemleri |
| `js/kinematik-araclari.js` | Kinematik araçları: `kinLine`, `kinXt`, `kinMotion`, `kinFall`, `kinAccPiece` |
| `js/content/dogrusal-hareket.js`, `-testler.js` | Bölüm 3 dersleri, testleri ve alıştırma problemleri |
| `js/app.js` | Yönlendirme, sayfalar (`#/vektor` = Vektör Hesap), ilerleme, grafik çizici |
| `sw.js`, `manifest.json`, `icons/` | PWA |

## Yeni bölüm eklemek

1. `js/content/` altına `vektorler.js` ile aynı yapıda yeni bir dosya ekle (`CHAPTERS.<id>`), testleri `PRACTICE`'e ekle.
2. `index.html`'e `<script defer>` satırını, `sw.js` içindeki `APP_SHELL` listesine dosya yolunu ekle.
3. `COURSE.chapters` içinde ilgili bölüme `id` ver.
4. Dosyaları değiştirdikten sonra `sw.js` içindeki `CACHE_NAME` sürümünü artır.

Matematik gösterimi için [KaTeX](https://katex.org) (CDN) kullanılır.
