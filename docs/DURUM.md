# vetapp-web durumu (www.vetapp.com.tr)

**Son güncelleme: 1 Aralık 2026.** Genel (dört depo) durum: VetApp-backend `docs/DURUM.md`. Bu dosya yalnız sitenin durumunu tutar; iş bitince aynı turda güncellenir.

## Canlı durum (1 Aralık 2026, canlıdan doğrulandı)
| Konu | Durum |
|---|---|
| Fiyat | `/fiyatlar` 200; aylık 750 ₺, yıllık 7.500 ₺ (KDV dahil), "14 gün ücretsiz deneme" sayfada görünüyor |
| Eski kampanya adresi | `/ucretsiz-veteriner-programi` 301 → `/fiyatlar` (`scripts/stage.mjs` `_redirects`; 28 Kasım'da doğrulandı) |
| Hukuk | Kullanım şartları **sürüm 2.2, son güncelleme 29 Kasım 2026** canlıda (süre sonu tam kilit anlatımı); gizlilik metninde haftalık özet e-postası |
| Sayılar | 432 klinik, 55 şehir, `asOf` 2026-11-10: sahip kararıyla değişmez |
| Kosul bayrakları (`src/legal.mjs`) | Varsayılan durum belgelerdeki 17-19 Kasım gerçeğine göre; sahibin vermediği kimlik alanları boş (metinde yok). Avukat gözden geçirmesi gelince `surum` yükseltilir |
| Yayın yöntemi | README: `npm run deploy` (Cloudflare token gerekir). 28-29 Kasım değişiklikleri canlıda görülüyor; hangi yoldan (elle deploy / Cloudflare git bağlantısı) yayınlandığı belgelenmedi, **doğrulanmadı**. Depoda GitHub Actions yok |

## Son işler
- **29 Kasım:** süre sonu = tam kilit anlatımı, kullanım şartları 2.2 (PR #5, `67a4a5f`).
- **28 Kasım:** kampanya kaldırıldı; `/fiyatlar` sayfası, duyuru çubuğu, SSS, Offer şeması, `llms.txt`, kullanım şartları md. 3 (PR #4, `aa1e537`). mbicer.com.tr de aynı gün 7 dilde güncellendi (ayrı depo).
- Daha eskisi: `git log`.

## Açık işler
- Sahibin vereceği hukuk alanları: tebligat adresi, vergi dairesi, VKN/TCKN, yetkili mahkeme, (varsa) KEP; avukat gözden geçirmesi (backend `KARAR-UYGULAMA-DURUMU.md` satır 1-7).
- **Sunucu taşıma (≈ 15 Aralık):** site Cloudflare'de olduğu için etkilenmez; yalnız `panel`, `api`, `mail`, `ftp` kayıtları etkilenir (backend `docs/SUNUCU-TASIMA.md`).
- 31 Aralık / 4 Ocak kilit takvimi kullanım şartlarındaki anlatımla uyumlu mu kontrol: kilit 5 klinik için **4 Ocak 2027**'de başlıyor (3 günlük ek süre). Ek süre kaldırılırsa şartlar ve SSS metinleri gözden geçirilir.
- SEO yol haritası: `docs/SEO-PLAN.md`; haftalık blog sürecinin ayrı oturumu var ("SEO ve haftalık blog stratejisi", başka depo).
