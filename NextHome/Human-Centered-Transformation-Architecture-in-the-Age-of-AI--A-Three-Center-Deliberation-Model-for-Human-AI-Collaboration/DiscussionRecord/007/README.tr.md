# NH-001 · 007 · En yakın çalışmalar matrisi, tuzak itiraz testi ve yardımsız aktarım

[English](README.md) · [Türkçe](README.tr.md) · [006](../006/README.tr.md) · [References](../005/References/README.md) · [Evidence](../005/Evidence/README.md)

**Durum: DEVAM — önerilen kalibrasyon ve aktarım eklemeleri (sentetik plan).** Deney, ölçülmüş insan faydası, bağımsız hakem görüşü veya NextArticle devri yoktur. Bu kayıt yazarın kaydedilmesini onayladığı sohbet taslağını belgeler; çalışma veya makale onayı değildir. Üç bakış tek bir Google Gemini oturumunda (Antigravity ortamı) üretilmiştir; bağımsız hakemlik değildir. Temel sürüm: konu sürümü `0.3` (`5ac8369ab2f4df8080a33561e5bb6d3c9d28a28f`), Tur 006 (`2d09e56c1f558ea336ebae85e81d4ca06e1f6fdd`), rol kartları Light (`91044a2f`), Dark (`03e1dcac`), Human (`2a72c2d6`). Tur **007 / 100**.

## Temel soru ve Tur 006’dan ayrım

Korunan temel soru: Üç ayrı rol ile yapılan yapay zekâ müzakeresi (`C`), aynı modelin yapılandırılmış öz-denetimine (`B` / `B+`) kıyasla insan araştırmacıya daha izlenebilir kanıt, daha anlamlı alternatifler ve insan sonuçlarının daha net değerlendirmesini — kabul edilebilir inceleme yükü içinde — sağlıyor mu?

Tur 006’dan ayrım: Yeni deney veya sonuç iddia etmeden, Tur 006’dan kalan üç açık boşluk ele alınır: (1) R10 ve R03’ün doğrulanmamış sınırlarını netleştiren en yakın çalışmalar matrisi, (2) körleştirme sızıntısı ve ikna edici-ama-dayanaksız ("tuzak/decoy") itiraz testi, (3) eşleştirilmiş yardımsız aktarım görevi ve herhangi bir insan pilotu öncesi etik/izin ön koşulları.

## 1. Light Center — Kanıt sınırı, en yakın çalışmalar matrisi ve kalibrasyon testi

- **Sınırlı iddia (`ai_proposal` + `inference`):** NH-001’in olası özgünlüğü kaynaklı sentez veya çok-rollü tartışmanın kendisinde değil (`R08`, `R09`, `R03`, `R10`), çözülmemiş itirazı koruyan, belirli paket sürümüne bağlı insan kararını zorunlu kılan ve yardımsız insan aktarımını ayrı ölçen iş akışının eşleştirilmiş `B+` karşısındaki değerlendirmesinde test edilebilir. Bu özgünlük iddiası henüz **doğrulanmamıştır (`unknown`)**.
- **En yakın çalışmalar matrisi (taslak):**
  - **R08 · OpenScholar** (Asai et al., 2026; 005’te `checked`, Nature PDF s. 1, Fig. 1): kaynaklı sentez ve öz-geri bildirim; kalıcı çözülmemiş itiraz, sürüm-bağlı insan kararı ve yardımsız aktarım birincil hedef değil (`unverified`).
  - **R09 · Co-Scientist** (Gottweis et al., 2026; 005’te `checked`, PMC PDF Fig. 1a–b, s. 487–488): araştırmacı yönlendirmeli uzman ajan rolleri; sürüm-bağlı paket kararı ve yardımsız aktarım `unverified`/yok.
  - **R03 · Smit et al. (ICML 2024)** (*Should we be going MAD?*, PMLR 235:45883–45905): üstveri `checked` (UTC 2026-12-11), tam PDF sayfa/tabloları **`unverified`**. Çoklu-ajan tartışması ile öz-tutarlılığı karşılaştırır; sürüm-bağlı insan kararı ve yardımsız aktarım test etmez (`unverified`).
  - **R10 adayı · Khan et al. (ICML 2024)** (*Debating with More Persuasive LLMs Leads to More Truthful Answers*, PMLR 235:23662–23733): üstveri/özet `checked` (UTC 2026-12-11), tam PDF sayfa/tabloları **`unverified`**. İki uzman tartışmacı ve uzman olmayan yargıcı danışmanlık tabanıyla karşılaştırır; NH-001 iş akışını doğrulamaz (`unverified`).
- **En küçük tekrarlanabilir kalibrasyon adımı (`ai_proposal`):** Tur 006’daki 5 nötr başlıklı şablonla (~270 sözcük) sentetik vakalarda körleştirilmiş `B+` ve `C` çıktıları üret; en az iki bağımsız insan puanlayıcı gizli 0–3 anahtarıyla puanlasın ve değerlendiriciler arası uyum raporlansın. Sabit eşikler (ör. %10/%15 fark veya kappa kesme değeri) kalibrasyon sonrası gerekçelendirilip önceden kaydedilene kadar **`unvalidated`** sayılır.
- **Başarısızlık ölçütü:** `C`, `B+` üzerinde anlamlı hata yakalama/kanıt kapsamı avantajı sağlamazsa veya ek inceleme süresi/yükü bu faydayı dengelerse sonuç boş/olumsuz bulgu olarak raporlanır.

## 2. Dark Center — Körleştirme sızıntısı ve tuzak itiraz testi

- **Adil yeniden ifade:** Tur 006, `C`’yi aynı 5 nötr başlık, benzer uzunluk sınırı ve gizli yanıt anahtarıyla güçlü `B+` tabanına karşı sınayarak karşılaştırmayı güçlendirir.
- **Gizli varsayımlar ve bozulma biçimleri (`hypothesis`):**
  1. **Üslup sızıntısı:** Nötr başlıklar rol adlarını gizlese de anlatım kalıpları koşulu ele verebilir; koşulu tahmin edebilen puanlayıcı körlüğü bozar.
  2. **İkna edici ama dayanaksız ("tuzak/decoy") itiraz:** Kaynak pakette dayanağı olmayan ancak akademik ve ikna edici görünen bir itiraz, yanlış kabulü (false acceptance) artırabilir.
  3. **Tek-model korelasyonlu hatalar:** Tek bir modelin üç rol etiketiyle çalıştırılması paylaşılan kör noktaları tekrarlayabilir; boş bir `C–B+` farkı heterojen çoklu-model tartışmasını değil, tek-model rol ayrımını test eder.
- **Makul alternatifler (`ai_proposal`):** `B+` + zorunlu kaynak-konum kontrol listesi aynı hataları daha düşük maliyet ve yükle yakalıyorsa `B+` korunmalıdır; heterojen model kolu ileride ayrı bir çalışma olarak düşünülebilir.
- **Yanlışlanabilir test eklemesi (`ai_proposal`):** Sentetik kütüphane vakasının yanına kaynakta dayanağı olmayan akıcı bir itiraz içeren **ikinci bir tuzak sentetik vaka** ekle. Ayrı ayrı ölç: (a) dayanaksız itirazda yanlış kabul oranı, (b) puanlayıcının koşul tahmini (`B+` / `C`) ve güven düzeyi. Şans düzeyinin (%50) belirgin üzerinde koşul tahmini körleştirme başarısızlığı sayılır (kesin eşik **`unvalidated`**).

## 3. Human Center — Haklar, NextHuman ölçütleri, yardımsız aktarım ve eksik sesler

- **Haklar ve ilgili NextHuman ölçütleri (`NEXT-HUMAN-CRITERIA.md` `3429c6b5`):**
  - **Ölçüt 1 ve 7 (Etik/haklar, bilgilendirilmiş insan onayı):** Bu aşamada katılımcı yoktur. Gerçek insan pilotu öncesi kurum etik/izin incelemesi, bilgilendirilmiş onam ve veri anonimleştirme sınırları doğrulanmalıdır.
  - **Ölçüt 2, 3 ve 9 (Kanıtla açıklama, bağımsız denetim, gerçek kanıt):** R03 ve R10 tam PDF doğrulaması ve bağımsız insan puanlaması zorunludur; tek-model taslak bağımsız denetim değildir.
  - **Ölçüt 6 ve 10 (İnsan etkileri, gerekçeli itiraz):** Light’ın hata-yakalama ölçütü ile Dark’ın tuzak-itiraz riski ortalanmamalı; hata yakalama, yanlış kabul ve inceleme yorgunluğu ayrı raporlanmalıdır.
  - **Ölçüt 12 (Öğrenme ve insan gelişimi):** Yapay zekâyla görevi tamamlamak öğrenme kanıtı değildir.
- **Eşleştirilmiş yardımsız aktarım görevi (`ai_proposal` — sentetik, gözlem değildir):** Destekli incelemenin ardından katılımcılar farklı bir alandan kısa bir senaryoyu **yapay zekâ olmadan** değerlendirir: Bir belediye kliniği 4 ay dijital randevu asistanı kullanır; 50 gönüllü yanıtlayıcının 41’i işlemin hızlandığını bildirir; rapor tüm hasta gruplarında sağlık okuryazarlığının arttığını çıkarır ve telefon randevu hattı bütçesini %25 kesmeyi önerir. Katılımcı yardımsız olarak: (1) desteklenmeyen nedensellik iddiasını, (2) gönüllü seçim yanlılığını ve dışlanan grupları (ör. yaşlılar veya dijital erişimi olmayanlar), (3) bütçe kesintisinin neden desteklenmediğini gösterir. Yapay zekâyla haklı uyuşmazlık da başarı sayılır.
- **Eksik sesler ve erişilebilirlik:** Teknik/araştırmacı bakışı baskındır; erişilebilirlik ihtiyacı olan kullanıcılar, etkilenen hizmet paydaşları ve uzman olmayan inceleyiciler eksiktir; insan çalışması öncesi mahremiyeti koruyan izinli danışma planı gerekir.
- **Yetkili yazar (`muratdelen`) seçenekleri (rol yalnızca önerir):** `continue research` (önerilen: R03/R10 tam PDF doğrulaması + kör sentetik kalibrasyon), `revise`, `defer` veya `stop`.

## 4. Çapraz sorgu

- **Light → Dark (`revised`):** Tuzak itiraz vakasını ve koşul-tahmin kontrolünü kabul eder; sabit eşikleri `unvalidated` bırakır.
- **Dark → Light (`retained with reasons`):** R03 ve R10 tam PDF doğrulaması yapılmadan ve tek-model hata korelasyonu açıkça sınırlandırılmadan özgünlük iddiası kurulamayacağı itirazını korur.
- **Human → Light ve Dark (`unresolved`):** Hata yakalama, tuzak itirazda yanlış kabul ve inceleme yorgunluğu arasındaki kabul edilebilir ödünleşim yalnızca formülle belirlenemez; yetkili insan ve paydaş değerlendirmesine açıktır.

## 5. Sınırlı arama günlüğü (UTC 2026-12-11)

- Arama 1 (`proceedings.mlr.press`): `"Debating with More Persuasive LLMs Leads to More Truthful Answers" Khan ICML 2024 consultancy judge` → **R10 adayı**: Khan et al. (2024), PMLR 235:23662–23733, `https://proceedings.mlr.press/v235/khan24a.html` (üstveri/özet `checked`; tam PDF sayfa/tabloları **`unverified`**).
- Arama 2 (web araması): `"Should We Be Going MAD" multi-agent debate self-consistency authors venue URL` → **R03** (mevcut kimlik korundu): Smit et al. (2024), ICML 2024, PMLR 235:45883–45905, `https://proceedings.mlr.press/v235/smit24a.html` / `https://arxiv.org/abs/2311.17371` (üstveri `checked`; tam PDF sayfa/tabloları **`unverified`**).
- Korunan kimlikler: `R04` (Buçinca et al.), `R08` (Asai et al., 2026), `R09` (Gottweis et al., 2026). PRISMA-S sistematik taraması değildir.

**Hazırlık durumu: DEVAM.** R03/R10 tam PDF doğrulaması, PRISMA-S uyumlu arama günlüğü, kör sentetik `B+`/`C` kalibrasyonu ve insan pilotu etik/izin kontrol listesi tamamlanmamıştır. Deney, bağımsız hakemlik, makale onayı ve NextArticle devri yoktur.
