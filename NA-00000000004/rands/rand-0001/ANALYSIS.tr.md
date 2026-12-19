# NextLife tasarım analizi · Murat Delen’in ilk katkısı

> **Paradoks:** Bir yapay zekâ kişiyi tanımadan o kişiye göre nasıl uyarlanabilir? Yararlı bağlamı artırmak ile kişinin verisini kendi denetiminde tutmak arasındaki gerilimi, eğitim ve sağlıkta aynı mimariyle fakat farklı yetkilerle ele alıyoruz.

Bu kayıt Murat Delen’in açılış yaklaşımının yapay zekâ desteğiyle düzenlenmiş özetidir; doğrudan alıntı değildir. **Bu bir NextLife tasarım önerisi ve eleştirel değerlendirmedir.** Tam bütünleşme, dış sağlayıcıya çıkış ve gerçek kayıtlarla güvenlik henüz doğrulanmış değildir.

## 1. NextLife’ta önerdiğimiz çözüm

- **Etkin kişi:** Birden fazla profil olabilir. Kimliği doğrulanan kullanıcı yalnız yetkili olduğu profillerden birini seçer. NextTeach ve NextHealthy aynı etkin profil bağlamını kullanır; eğitim ve sağlık depoları ile yetkileri ayrı kalır. Ham kayıt kişinin cihazında veya kendi yönettiği sunucuda kalır. Profil değişimi eski yetkiyi ve açık istekleri geçersiz kılar.
- **Katalog:** Model, kayıtların kendisini değil, alan türlerinin açıklamalarını ve izinli işlemleri görür. Örnek: “öğrenme hedefi”, “ders ilerlemesi”, “randevuya hazırlık”. Katalogda gerçek değerler, kimlikler veya bir alanın belirli bir kişide dolu olup olmadığı bulunmaz. Alan bazında modül, amaç, hassasiyet, izinli model türü ve yazma yetkisi tanımlanır.
- **Okuma:** Model yalnız mevcut iş için hangi alanlara ihtiyacı olduğunu bildirir. NextShield kullanıcı yetkisi, etkin profil, modül, amaç, model ve alan politikasını sunucu tarafında denetler. Onaylanmış alanlar yerelde daraltılır veya genelleştirilir. Oturuma özgü “A kişisi” eşlemesi yalnız güvenilen yerel tarafta tutulur; modüller arası ilişkilendirilebilir kimlik modele verilmez. Kapsam doğrulanamaz veya NextShield kullanılamazsa istek durur; doğrudan sağlayıcıya geçilmez.
- **Model seçimi:** Yerel ve dış sağlayıcılar aynı denetim kapısını kullanır, fakat aynı veriyi alamaz. Kişiye özgü sağlık ve eğitim değerleri yalnız güvenilen yerel modelde işlenir. Dış model katalog ve kişisel olmayan genel soru alabilir; yerel katman genel yanıtı kişinin ihtiyacına uyarlayabilir. Sağlayıcı değiştirmek izin kapsamını genişletmez.
- **Yazma:** Model bir değişiklik önerisi döndürür, depoya yazmaz. Yetkili modül kaynağı, etkin profili, izinli alanı ve beklenen kayıt sürümünü doğrular; farkı kullanıcıya gösterir. Açık onaydan sonra yalnız ilgili modül işler. Profil değişmişse, kayıt bu arada güncellenmişse veya onay geri çekilmişse değişiklik uygulanmaz. Takip kaydı işlem türü ve sonucu ile sınırlı kalır; ham sağlık/öğrenme içeriği loglara düşmez.

## 2. Örnekler (tamamen sentetik)

| Alan | Yerelde kullanılan bağlam | Dış modele gidebilecek içerik | Öneri ve kayıt |
| --- | --- | --- | --- |
| NextTeach | Örnek A’nın tamamladığı alıştırmalar ve bir sonraki hedefi | “Başlangıç düzeyi için kısa tekrar alıştırması tasarla.” Ne tamamladığı, nerede okuduğu veya kim olduğu aktarılmaz. | Tekrar planı taslağı; kişi onaylarsa çalışma planına kaydedilir. |
| NextHealthy | Örnek A’nın kendi notlarını randevuya hazırlamak için seçtiği başlıklar | “Randevuya hazırlık için genel soru listesi yaz.” Notlar, tanı, tarih ve ölçüm değerleri aktarılmaz. | Randevu soru taslağı; kişinin onayıyla ayrı bir not olur. Tanı, tedavi veya doz kararı ve otomatik sağlık kaydı değişikliği değildir. |

## 3. Bu çözüm ne kadar doğru?

**Güçlü yanı**: Katalog, veri değeri ve kimlik ayrılır. Modelin yalnız gerekli bilgiyi istemesi, alan bazında yetki ve onaylı yazma; her modele tüm geçmişi vermekten daha dar, denetlenebilir bir tasarım sunar. Yerel işleme ile dışarıdan genel içerik almayı ayırmak, iki ayrı ihtiyaç için aynı modeli zorunlu kılmaz.

**Kritik eksik**: “A kişisi” takma adlandırmadır, anonimlik garantisi değildir. Nadir özellikler, zaman ve yer ayrıntıları, birden çok istekten biriken bağlam veya eğitim–sağlık verisinin birleşimi kimliği ele verebilir. Yalnız adı silmek ya da maskeleme uygulamak yeterli değildir. Yerel model de sırf yerelde çalıştığı için güvenli sayılmaz; ağ çıkışı, önbellek, geçmiş, hata kayıtları ve yetki sınırları ayrı doğrulanmalıdır. Yanlış kişiye kişiselleştirme, doğru kişiye hiç uyarlama yapmamaktan daha ağır sonuç doğurabilir.

## 4. Geliştirme seçenekleri ve doğrulama sırası

1. **Önce karşılaştırma kur:** (A) kişisel bağlam olmadan genel asistan; (B) dışarıdan genel cevap, yerelde uyarlama; (C) izinli alana dayanan tamamen yerel asistan. Aynı sentetik görevlerde yararlı öneri sayısı, kullanıcı düzeltme gereksinimi ve dışarı çıkan alanları ayrı karşılaştır. Hiçbiri diğerinin yerine geçen bir fayda ölçüsü değildir.
2. **Önce salt okunur dene:** Kataloğu, alan izinlerini ve geçici profil eşlemesini doğrula. Profil değiştirme, yetki iptali, NextShield kesintisi, modüller arası izinsiz alan isteği ve dış sağlayıcı yolunda sentetik işaretçi sızıntısı kabul testlerine girsin. Beklenti: izinsiz alan değeri sıfır, yetkisiz istekte model çağrısı sıfır.
3. **Taslak ve onay ekle:** İlk yazma denemesi yalnız düşük etkili NextTeach çalışma planı ve kullanıcının kendi NextHealthy notu olsun. Eski sürüm, tekrar gönderim, iptal veya başka profile eşleşen öneri kaydedilmesin. Kabul ölçütü: yalnız onaylanan alan doğru profilde bir kez değişir; iptal ve hata durumunda hiçbir kayıt değişmez.
4. **Kullanıcı denetimini görünür yap:** Kimin etkin olduğu, hangi alanların neden kullanılacağı, modelin yerel mi haricî mi olduğu ve önerilen değişiklik açıkça gösterilsin. Kişi model erişimini kapatabilsin; erişim reddedildiğinde genel, kişiselleştirilmemiş yardım çalışabilsin ama engellenen isteğin yükü başka modele aktarılmasın.

**Katkı beklenen kararlar:** Hangi alanları hiç kataloğa koymamak gerekir? Dış modelin ürettiği genel öneriyi yerelde uyarlamak ne zaman yeterli? Oturumlar arasında hangi bilgiler tekrar istenmeli veya hiç tutulmamalı? Kişiselleştirmenin faydası mahremiyet kaybına yol açmadan hangi görevlerle ölçülebilir? Lütfen önerini eğitim ve sağlık için ayrı örnekle, reddedilme ölçütüyle birlikte yaz.
