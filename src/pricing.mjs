// Fiyatlar sayfası: /fiyatlar
// "veteriner programı fiyatları / ücreti", "veteriner programı ne kadar" aramalarını ve yapay zekâ asistanlarının
// fiyat sorularını hedefler. Fiyat ve deneme bilgisi src/site.mjs → PRICING, klinik/şehir sayıları → CAMPAIGN.
// (Eski adres /ucretsiz-veteriner-programi bu sayfaya 301 ile yönlenir: scripts/stage.mjs → _redirects.)
import {
  SITE, URLS, WA, CAMPAIGN, PRICING, PRICE_MONTHLY, PRICE_YEARLY, PRICE_YEARLY_PER_MONTH, PRICE_LINE, TRIAL_LINE, ASOF, PRICING_PATH, SOLUTIONS, appLd, esc, icon, arrow, waIcon,
  faqHtml, faqLd, crumbLd, pageHero, finalCta, pricingBand,
} from './site.mjs';

const C = CAMPAIGN;
const P = PRICING;
const UPDATED = '2026-11-28'; // fiyat sayfasının son güncelleme günü (sitemap lastmod, şema dateModified)
export const PRICING_FAQ = [
  ['VetApp’in fiyatı ne kadar?', `Aylık plan ${PRICE_MONTHLY}, yıllık plan ${PRICE_YEARLY}; fiyatlara KDV dahildir. Yıllık plan 12 ay yerine 10 aylık bedeldir: 2 ay hediye, yani ayda ${PRICE_YEARLY_PER_MONTH}.`],
  ['Ücretsiz deneme var mı, kaç gün?', `Evet. Yeni kliniklere ${P.trialDays} gün ücretsiz deneme tanımlanır. Deneme süresince bütün özellikler (stok, cari ve veresiye, aşı, randevu, satış, kasa, mobil uygulama) açıktır; deneme ile abonelik arasında özellik farkı yoktur.`],
  ['Kayıt olurken kart bilgisi istiyor musunuz?', 'Hayır. Kayıt için klinik adı ve iletişim bilgileri yeterlidir. Kredi kartı veya başka bir ödeme bilgisi istenmez.'],
  ['Deneme bitince hesabımdan otomatik ücret çekilir mi?', 'Hayır. Kart bilgisi alınmadığı için hesabınızdan otomatik ücret çekilmez; devam etmek için siz abonelik başlatırsınız. Abonelik başlatmazsanız hesabınızda işlem yapılamaz: yalnız abonelik ekranı açık kalır; verileriniz silinmez.'],
  ['Fiyatlara KDV dahil mi?', `Evet. ${PRICE_MONTHLY} (aylık) ve ${PRICE_YEARLY} (yıllık) fiyatlarına KDV dahildir; ayrıca KDV eklenmez.`],
  ['Yıllık plan ne kadar avantajlı?', `Aylık ödemeyle 12 ay ${(P.monthly * 12).toLocaleString('tr-TR')} ₺ eder; yıllık plan ${PRICE_YEARLY}’dir. Yani 2 aylık bedel (${(P.monthly * 2).toLocaleString('tr-TR')} ₺) hediye edilir.`],
  ['Nasıl ödeme yaparım?', 'Abonelik web panelinden başlatılır ve banka havalesi/EFT ile ödenir: panel size ödeme referans kodunu ve hesap bilgisini gösterir, ödeme onaylanınca abonelik dönemi uzar. Mobil uygulamalarda satın alma yoktur; mobil uygulama yalnız abonelik durumunuzu gösterir.'],
  ['Fiyat değişirse bilgilendirilir miyim?', 'Evet. Fiyat değişiklikleri yürürlüğe girmeden en az 30 gün önce sitede, uygulama içinde ve/veya e-postayla bildirilir.'],
  ['Kaç klinik VetApp kullanıyor?', `${ASOF} itibarıyla ${C.cities} şehirde ${C.clinics} klinik VetApp kullanıyor.`],
];

const TIMELINE = [
  ['Mayıs 2026', 'İlk sürüm ve kapalı beta', '3 ilde anlaşmalı 8 klinikle kapalı beta testi (Mayıs–Haziran 2026).'],
  ['Haziran 2026 →', 'Sahada tanıtım', 'Kliniklerle WhatsApp, telefon ve yüz yüze görüşmelerle tanıtım; geri bildirimlerle sürekli güncelleme.'],
  [ASOF, `${C.cities} şehir, ${C.clinics} klinik`, `Bugün ${C.cities} şehirde ${C.clinics} klinik VetApp kullanıyor.`],
  ['Hedef', 'Türkiye geneli', 'Türkiye’deki bütün veteriner kliniklerinin kullandığı merkezi sistem olmak.'],
];

export const pricingPage = {
  file: PRICING_PATH.slice(1) + '.html', path: PRICING_PATH, changefreq: 'weekly', priority: '0.95', lastmod: UPDATED,
  title: `VetApp Fiyatları: Aylık ${PRICE_MONTHLY}, Yıllık ${PRICE_YEARLY} (KDV Dahil)`,
  ogTitle: `VetApp veteriner programı fiyatları: aylık ${PRICE_MONTHLY}, yıllık ${PRICE_YEARLY}`,
  description: `VetApp veteriner programı fiyatları: aylık ${PRICE_MONTHLY}, yıllık ${PRICE_YEARLY} (KDV dahil; yıllıkta 2 ay hediye). Yeni kliniklere ${P.trialDays} gün ücretsiz deneme, kart bilgisi gerekmez.`,
  ld: [
    crumbLd('Fiyatlar', PRICING_PATH),
    faqLd(PRICING_FAQ),
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': SITE + PRICING_PATH + '#webpage', url: SITE + PRICING_PATH, inLanguage: 'tr-TR',
      name: 'VetApp fiyatları', dateModified: UPDATED, isPartOf: { '@id': SITE + '/#website' },
      about: { '@id': SITE + '/#software' }, mainEntity: { '@type': 'SoftwareApplication', name: 'VetApp', url: SITE + '/', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Android, iOS', offers: appLd.offers } },
  ],
  body: () => `${pageHero('Fiyatlar', `Sade fiyat: <span class="soft">aylık ${PRICE_MONTHLY}, yıllık ${PRICE_YEARLY}.</span>`,
    `VetApp’in bütün özellikleri tek abonelikte. Önce ${P.trialDays} gün ücretsiz deneyin; kart bilgisi yok, gizli ücret yok. Fiyatlara KDV dahildir.`, `
        <div class="actions" data-hero-cta style="margin-top:8px">
          <a class="btn btn--primary" href="${URLS.register}">${P.trialDays} gün ücretsiz dene ${arrow}</a>
          <a class="btn btn--wa" href="${WA}" target="_blank" rel="noopener">${waIcon} WhatsApp’tan sorun</a>
        </div>
        <p class="post-meta">${PRICE_LINE}.</p>`)}
${pricingBand({ heading: false })}
    <section class="sec light" aria-labelledby="how-h">
      <div class="container">
        <div class="sec-head reveal"><span class="tag">Nasıl başlarım?</span><h2 id="how-h">Üç adımda başlayın.</h2></div>
        <ol class="how">
          <li class="reveal"><span class="n">${icon('userplus')}</span><span class="t">1 · 2 DAKİKA</span><h3>Ücretsiz deneun</h3><p><a href="${URLS.register}" style="text-decoration:underline">panel.vetapp.com.tr</a> üzerinden klinik adınız ve e-postanızla. Kart bilgisi istenmez.</p></li>
          <li class="reveal d1"><span class="n">${icon('barcode')}</span><span class="t">2 · İLK GÜN</span><h3>${P.trialDays} gün deneyin</h3><p>Ürünlerinizi barkodla okutun, müşterilerinizi ve ilk randevunuzu girin. Bütün özellikler açık.</p></li>
          <li class="reveal d2"><span class="n">${icon('wallet')}</span><span class="t">3 · SİZ KARAR VERİN</span><h3>Aylık ya da yıllık devam edin</h3><p>Deneme bitince aylık ${PRICE_MONTHLY} ya da yıllık ${PRICE_YEARLY} (KDV dahil) ile devam edersiniz; otomatik ücret çekilmez.</p></li>
        </ol>
      </div>
    </section>
    <section class="sec white">
      <div class="container"><div class="prose">
        <h2 id="fiyata-neler-dahil">Fiyata neler dahil?</h2>
        <p>Plan ayrımı yalnız ödeme dönemidir; VetApp’in bütün modülleri açık:</p>
        <ul>
          ${SOLUTIONS.map((x) => `<li><a href="${x.path}">${esc(x.label)}</a>: ${esc(x.short)}</li>`).join('\n          ')}
          <li>Web paneli, iPhone ve Android uygulaması aynı hesapla</li>
          <li>Birden fazla kullanıcı, Türkçe WhatsApp destek</li>
        </ul>
        <h2 id="planlar">Planlar</h2>
        <div class="table-wrap"><table>
          <thead><tr><th>Plan</th><th>Ücret (KDV dahil)</th><th>Not</th></tr></thead>
          <tbody>
            <tr><td>Ücretsiz deneme</td><td>0 ₺ (${P.trialDays} gün)</td><td>Kart bilgisi istenmez; bütün özellikler açık</td></tr>
            <tr><td>Aylık</td><td>${PRICE_MONTHLY} / ay</td><td>Her ay yenilenir</td></tr>
            <tr><td>Yıllık</td><td>${PRICE_YEARLY} / yıl</td><td>Ayda ${PRICE_YEARLY_PER_MONTH}; 2 ay hediye</td></tr>
          </tbody>
        </table></div>
        <h2 id="uygun-fiyatli-veteriner-programi">Uygun fiyatlı veteriner programı arayanlar için</h2>
        <p>Bir veteriner programına geçmenin en büyük riski, kliniğinize uymayan bir yazılım için baştan ödeme yapmaktır. VetApp’te bu risk yok: ${P.trialDays} gün boyunca kendi stok, veresiye, aşı ve kasa işlerinizi girip programı gerçek işinizde görürsünüz. Deneme sonunda devam etmeye siz karar verirsiniz; kart bilgisi alınmadığı için otomatik ücret çekilmez.</p>
        <p>Program seçerken nelere dikkat etmeniz gerektiğini <a href="/blog/veteriner-programi-secerken-dikkat-edilmesi-gerekenler">veteriner programı seçme rehberimizde</a> anlattık.</p>
        <h2 id="vetapp-hikayesi">VetApp’in hikâyesi</h2>
      </div>
      <ol class="timeline">
        ${TIMELINE.map(([d, h, p], i) => `<li class="reveal${i ? ` d${Math.min(i, 3)}` : ''}"><span class="when">${esc(d)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('\n        ')}
      </ol>
      </div>
    </section>
    <section class="sec light" aria-labelledby="cfaq-h">
      <div class="container" style="max-width:860px">
        <div class="sec-head reveal"><span class="tag">Sık sorulanlar</span><h2 id="cfaq-h">Fiyat ve deneme hakkında.</h2></div>
        <div class="reveal">${faqHtml(PRICING_FAQ)}</div>
      </div>
    </section>
${finalCta()}`,
};
