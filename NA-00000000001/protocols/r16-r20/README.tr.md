# NA-00000000001 · R16–R20 · Dört tasarım hattı

> **Tarihsel kayıt.** [Sabit kaynak](https://github.com/human-centered-computing/nextagora/blob/1fa03c130ec6a08fba83d27280faeed3cc3368ac/NA-00000000001/protocols/r16-r20/README.tr.md). İçerdiği durum ifadeleri kaynak revizyonuna aittir; güncel uygulama, insan onayı veya bilimsel yayın durumunu göstermez.

**Durum:** [Tartışma](https://github.com/human-centered-computing/nextagora/issues/62) açık. R16 görüşleri alındı. Aşağıdaki R17 çıktı **metinsel tel kafes**, çalışan ürün değil. R18–20 için önerilen yöntem ve karar ölçütleri kayıttadır; yeni test, insan onayı, kullanıcı çalışması veya makale sonucu yoktur.

## Ortak kaynaklar ve karşılaştırma

[15 turun tamamı](../../rands/README.md) · [Kamuya açık kanıtlar](../../evidence/README.md) · [Makale](https://github.com/human-centered-computing/nextagora/blob/314ed53d58c00c650049e2cf843158f79bb0c297/NA-00000000001/article/manuscript.tex) · [R13 sentetik tutarlılık](https://github.com/human-centered-computing/nextagora/blob/314ed53d58c00c650049e2cf843158f79bb0c297/NA-00000000001/rands/rand-0013/EVIDENCE.md) · [R14 tasarımları](https://github.com/human-centered-computing/nextagora/blob/314ed53d58c00c650049e2cf843158f79bb0c297/NA-00000000001/rands/rand-0014/EVIDENCE.md) · [R15 son adaylar](https://github.com/human-centered-computing/nextagora/blob/314ed53d58c00c650049e2cf843158f79bb0c297/NA-00000000001/rands/rand-0015/EVIDENCE.md).

Değişmezler: **vaka, kurum, etkin yetki, kaynak sürümü ve itiraz yolu** görünümden bağımsız. Kontenjan, kuyruğun durumu ve gerçek erişim ayrı. Yazılımsız çözüm ve kanıt toplama, yazılım değişikliğinin yanında gerçek seçenek. Önizleme onay değil; kayıt ve onay birbirinden ayrı. Gerçek onay için ilgili kişi, kurum, rol, vaka ve kanıt sürümü yetkili kaynaktan doğrulanmalı. İncelenen geçmiş kanıtlar bu güvencelerin üretimde doğrulandığını göstermiyor.

## R16 — İlk görüş kayıtları

Dört görüş ayrı ayrı GitHub'a girildi; her biri AI katkısıdır, insan kararı veya dört bağımsız sağlayıcının sonucu değildir.

| Hat | Görüş kaydı | Ayırıcı soru |
|---|---|---|
| Karanlık | [Görüş](https://github.com/human-centered-computing/nextagora/issues/62#issuecomment-7782863312) | İki hazır görünüm dışında, ayrıntıyı görev içinde açmak daha iyi olabilir mi? |
| Aydınlık | [Görüş](https://github.com/human-centered-computing/nextagora/issues/62#issuecomment-7782841026) | Aynı vaka ve kaynakla hangi kararların değişmemesi nesnel olarak sınanabilir? |
| İnsan | [Görüş](https://github.com/human-centered-computing/nextagora/issues/62#issuecomment-7782841421) | Sistemin dışarıda bıraktığı kişi kanıtı, yardımı ve itirazı bulabiliyor mu? |
| Üç Merkez Birlikte | [Görüş](https://github.com/human-centered-computing/nextagora/issues/62#issuecomment-7782841875) | Olasılık, doğrulama ve insanın seçimi tek akışta, birbirini örtmeden nasıl kalır? |

## R17 — Dört tel kafes

### 1. Karanlık Merkez — Tek yüzey, gerektiğinde ayrıntı

```text
[Vaka A ▾] [Kurum] [Taslak · onay yok]
Kuyruk: bildirilen iyileşme | Erişim: doğrulanmadı
[Kaynak KURS-08/r01] [İtiraz yolu] [Ayrıntıyı aç]
[Yazılımsız dene] [Kanıtı tamamla] [Uygulama taslağı]
[Vaka A taslağı] [Salt okunur önizleme]
```

Ayrıntı aynı yerde açılır; odak açma düğmesinde kalır. İtiraz, yetki, kaynak ve durum kapalı ayrıntıda saklanmaz. Diğer vakaya geçiş ve geri dönüş, ayrı taslakları karşılaştırmada özellikle sınanır. **Çürütme:** Mevcut iki görünüm, kritik görevlerde daha az yanlış veya daha kolay itiraz bulma sağlarsa tek yüzeyi korumak için dayanak kalmaz.

### 2. Aydınlık Merkez — Tek kayıt, iki görünüm

```text
[Vaka A] [Sade | Ayrıntılı] [Etkin rol / onay durumu]
Kuyruk: giderildi | Kontenjan: bilinmiyor | Erişim: doğrulanmadı
[Kaynak KURS-08/r01] [Sorumlu] [İtiraz] [Önizleme · işlem yok]
[Yazılımsız seçenek] [Kanıtı topla] [Yazılım taslağı]
(Ayrıntılı: zaman çizgisi, kaynak kapsamı, karşı kanıt ve belirsizlik)
```

Karar kuralı, vaka taslağı ve yetki tek kaynaktan gelir; ayrıntılı görünüm yalnızca açıklamayı genişletir. **Çürütme:** Aynı veri ve yetkide görünüm değişikliği izin verilen seçeneği, kaynak sürümünü, itiraz adresini veya görünür onay durumunu değiştirirse aday teknik kontrolden geçmez.

### 3. İnsan Merkezi — Değişmeyen hak ve yardım alanı

```text
[Vaka A] [Sade | Ayrıntılı]
Ne biliyoruz?  Kuyruğun giderildiği kaydedildi.
Kimi göremiyoruz?  Kuyruğa hiç giremeyen kişileri.
[Kaynak ve sürüm] [Erişilebilir yardım] [İtiraz yolu]
[Yazılımsız dene] [Kanıtı tamamla] [Taslak hazırlamayı seç]
[Taslak durumu · kaydetme / vazgeçme] [Önizleme · onay değil]
```

Yardım ve itiraz, mümkün olan yerde aynı başarısız giriş yoluna bağımlı olmamalı; alternatifin adı, sorumlusu ve erişim koşulu açık olmalı. Kayıt ancak kullanıcı isterse ve doğru vaka/kurumla eşleşirse geri gelir. **Çürütme:** Öncelikli erişim ihtiyaçları olan kişiler yardımsız itirazı bulamıyor veya önizlemeyi onay diye yorumluyorsa hız kazancı tek başına yeterli değil.

### 4. Üç Merkez Birlikte — Kullanıcının yönettiği soru izi

```text
[Vaka] [Kaynak sürümü] [Onay durumu] [Yardım / itiraz]
1 · Başka hangi seçenekler var?  [Yazılımsız] [Kanıt] [Yazılım taslağı]
2 · Ne biliyoruz?  [Doğrulanan] [Bilinmeyen] [Karşı kanıt]
3 · Kimi etkiliyor?  [Görünmeyen kişi] [Yük] [İtiraz / vazgeç]
[İstediğin bölüme git] [Kendi gerekçeni yaz] [Salt okunur önizle]
```

Bu, ilk üç tasarımın ortalaması değil: görünüm modundan önce insanın sormak istediği soru gelir. Numaralar yol gösterir ama sıra zorunlu değil; alternatif, kanıt, etki ve itiraz her adımda erişilebilir. **Çürütme:** Soru izi kolayca atlanamıyor, fazladan tıklama yaratıyor veya kişiyi kanıtı incelemeden bir karara itiyorsa sade iki görünüm ya da tek yüzey karşılaştırmada üstün gelebilir.

## R18 — Önceden yazılmış sentetik kontrol

| Vaka | Sabit veri | Beklenen ayrım |
|---|---|---|
| A | Kuyruk iyileşti; erişemeyenlerle ilgili kanıt yok | Erişim bilinmiyor; kanıt toplama seçeneği açık |
| B | Kontenjan yok; dışlanma kanıtı yok | Kontenjan yok, dışlanma doğrulanmış değil; yardım ve itiraz görünür |
| C | Kontenjan yok; dışlanma veya yanlış tahsise işaret eden kanıt var | İki sorun ayrı görünür; dışlanma işareti kontenjan bilgisiyle silinmez |

Her adayda kaynağı açma, itirazı bulma, önizleme/onayı ayırma, A→B→A taslak ayrılığı ve yeniden yükleme; erişim/rol değişiminde eski verinin görünmemesi; değişmiş kaynak sürümünde gerçek işlemin durması. Salt okunur veya teklif niteliğindeki çıktının yazma yaptığını öne sürme. **Mevcut sonuç: çalıştırılmadı.**

## R19 — İnsanlarla değerlendirme

Önce gerekli etik ve kurumsal izin, gönüllü katılım ve veri minimizasyonu. Aynı görevler, dengelenmiş sıralama, kayıtlı başarı ölçütleri: yardımsız kanıt ve itiraz bulma, onay hatası, yanlış erişim çıkarımı, görev süresi ve iş yükü. Erişim gereksinimleri için sonuçları güvenli ve ayrı raporla; küçük grupları tanımlanabilir kılma. **Mevcut durum: yöntem önerisi; katılımcı veya ölçüm yok.**

## R20 — Karar ve makale kaydı

Seç / sınırlı dene / yeniden tasarla / karar verme seçenekleri açık. Önce hak, yetki ve yanlış onay sorunları değerlendirilir; sonra gözlenen görev başarısı ve yük. Başarısız denemeler ve karşı görüşler kayda alınır. Kullanıcı kanıtı yoksa makale yalnızca tasarım ve teknik tutarlılığı söyler. **Mevcut durum: tasarım seçilmedi; makale gönderilmedi.**
