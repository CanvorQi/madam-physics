# Madam Fizik

Genel Fizik I ders notlarını (FIZIK-I-DERS-NOTLARI.pdf) basit anlatım + etkileşimli araçlarla sunan PWA. Saf HTML/CSS/JS, derleme yok.

## Çalıştırma
- `python -m http.server 8000` → http://localhost:8000 (service worker `file://` ile çalışmaz)
- Test/lint yok (node kurulu değil); kontrol için sunucuyu açıp Edge headless ile konsol hatalarına bak.

## Yapı
- `js/content/<bolum>.js`: `CHAPTERS.<id>` (bölümler → dersler → bloklar: simple/def/formula/tip/warn/example/quiz/widget/table)
- `js/content/<bolum>-testler.js`: `PRACTICE.tests` / `PRACTICE.problemSets`
- `js/widgets.js` (genel araçlar + `_helpers`), `js/vektor-araclari.js` (Bölüm 2), `js/kinematik-araclari.js` (Bölüm 3)
- `COURSE.chapters` (bölüm listesi) `js/content/vektorler.js` içinde.
- `js/app.js`: hash yönlendirme, sayfalar, ilerleme (`madamf_*` localStorage).

## Kurallar
- İçerik ve arayüz metinleri Türkçe; matematik KaTeX (`$...$`, `$$...$$`), içerik dizeleri `String.raw` (R``) ile.
- Ondalık virgül: `2{,}5`. Ders id'leri tüm bölümlerde benzersiz olmalı.
- Yeni bölüm: `index.html`'e `<script defer>`, `sw.js` `APP_SHELL`'e yol ekle, `COURSE.chapters`'a `id` ver, `CACHE_NAME` sürümünü artır.
- PDF'i Read ile okuma (poppler yok); metin çıkarmak için geçici klasöre pypdf kur.
