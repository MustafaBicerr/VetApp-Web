# vetapp-web: yeni oturumun ilk okuyacağı dosya

**Yanıtları her zaman Türkçe ver.** Sahip: Mustafa Biçer, tek başına çalışıyor. Bu depo VetApp'in **tanıtım sitesi** (https://www.vetapp.com.tr): statik HTML, Cloudflare Worker `vetapp-web` (yalnız statik varlıklar). Ürün (API, panel, mobil) başka depolarda: VetApp-backend, VetApp-frontend.

## Önce oku
1. [`docs/DURUM.md`](docs/DURUM.md): sitenin şu anki durumu, açık işler (güncel tutulur).
2. VetApp-backend deposunda `docs/DURUM.md`: **dört depoyu kapsayan genel durum**, fiyat/kilit kararları, yaklaşan tarihler.
3. [`README.md`](README.md): derleme, yayın, hukuk metni yer tutucu kuralları (bu depoda en önemli belge), [`docs/SEO-PLAN.md`](docs/SEO-PLAN.md).

## Kesin kurallar
- **Çıktı (HTML, sitemap, robots, llms.txt) repoya commit edilir:** kaynak (`src/*.mjs`, `content/blog/*.md`) değişince `node build.mjs` çalıştır ve üretilen dosyaları da commit et. `build:draft` çıktısı (içinde `{{...}}` olan) **asla** main'e girmez.
- **Yer tutucu güvenlik ağı:** `src/legal.mjs`'de doldurulmamış `{{...}}` varsa `npm run build` ve `npm run deploy` durur; baypas yok. Hukuk metinleri taslaktır, sahibin vermediği bilgi (tebligat adresi, vergi dairesi, VKN, mahkeme) uydurulmaz.
- **Fiyat ve deneme tek yerde:** `src/site.mjs` → `PRICING` (aylık 750 ₺, yıllık 7.500 ₺, KDV dahil, `trialDays: 14`). Duyuru çubuğu, ana sayfa, `/fiyatlar`, SSS, Offer şeması, `llms.txt` buradan beslenir. Sunucudaki plan fiyatı ve deneme süresi ayrıca backend'de tutulur (`scripts/billing.js plan`, `TRIAL_DAYS`); ikisi **aynı olmalı**.
- **Ücretsiz kampanya ve "ilk 500 klinik" hediyesi bitti**; sitede hiçbir yerde geçmemeli. Klinik/şehir sayıları (432/55) ve "son güncelleme" tarihi sahibin kararıyla **değişmez** (karar 21).
- **Hukuk sürümü:** `src/legal.mjs` → `surum` ve `guncellemeIso` yayın gününde güncellenir; güncel: sürüm 2.2, 29 Kasım 2026. Kullanım şartlarındaki "fiyat değişikliği en az 30 gün önce bildirilir" sözüne uy.
- Yayın ve main'e birleştirme: **sahip isteyince**. Yayın yöntemi README'de (`npm run deploy`, `CLOUDFLARE_API_TOKEN` gerekir; bulut oturumunda yok görünüyor). Yayından sonra canlıyı `curl` ile doğrula (ör. `/fiyatlar` 200, `/kullanim-sartlari` sürümü). Sırları repoya yazma. Bilmediğini kesinmiş gibi yazma.

## Komutlar
```bash
npm ci
node build.mjs            # kökte *.html, blog/, sitemap, robots, feed, llms*.txt üretir
npm run build             # yer tutucu denetimi + build + dist/ hazırlama
npm run check             # çıktıyı yer tutucu için tarar
```

## Belgeleri güncel tutma (ZORUNLU)
Site değişti/yayınlandı, sayı veya fiyat değişti, hukuk sürümü yükseldi ya da sahip bir şey verdi → **aynı turda** `docs/DURUM.md` satırı + "Son güncelleme" tarihi; fiyat/kilit kararını ilgilendiriyorsa backend deposundaki genel `docs/DURUM.md` satırı da. Oturum biterken ya da bağlam ~250k'yı geçince backend deposunda `docs/devir/AAAA-AA-GG-konu.md` devir notu yaz. Tarih ver, "doğrulandı / doğrulanmadı" ayır, kısa tut, eskiyen satırı sil.
Oturum düzeni: bir iş = bir oturum; ayrıntı backend `docs/CALISMA-DUZENI.md`.
