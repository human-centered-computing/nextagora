# Görsel tasarım ve arayüz kararları

Bütün çizimler kurgusal veriyle hazırlanmış tasarım önerileridir; canlı ekran görüntüsü, klinik araç veya test sonucu değildir.

| Görsel | İncelenecek karar |
| --- | --- |
| [Tartışma kapağı ve çözüm akışı](design/discussion-cover.svg) | Yerel kayıt → NextShield → model; öneri ve onay dönüşünü aynı şemada gösterir. |
| [NextTeach çalışma alanı](design/nextteach-ui.svg) | Etkin profil, izinli eğitim bağlamı ve onaylanabilir çalışma planı önerisi. |
| [NextHealthy çalışma alanı](design/nexthealthy-ui.svg) | Sağlık kasası ve randevu hazırlığı asistanı ayrıdır; not önerisi sağlık kaydını değiştirmez. |
| [NextShield denetim ekranı](design/nextshield-ui.svg) | Alan, amaç, model rotası ve izin/red; gerçek veri göstermeyen işlem özeti. |

## Ortak arayüz ve inceleme ölçütleri

NextLife üst menüsünün altında modül sekmeleri ve Sade/Ayrıntılı seçimi bulunur. Seçim modu değişince aktif profil ve mevcut taslak korunur; profil değişince açık işlem iptal edilir. Mobilde kartlar tek sütuna iner; klavye kullanımı ve ekran okuyucu sırası ayrıca sınanmalıdır. Sade modda da profil, seçilen model, veri çıkışı ve onay/red her zaman görünür; ayrıntılı mod izin nedenlerini, alan kapsamını ve eski/yeni değer farkını açar.

Her görsel için şu soruları değerlendirin: Kullanıcı hangi profil ve modelde çalıştığını anlayabiliyor mu? Dışarı çıkacak bilgi ile yalnız yerelde kullanılan bilgi ayırt ediliyor mu? Kullanıcı modeli durdurabiliyor, öneriyi reddedebiliyor ve hatalı profille yazmayı önleyebiliyor mu? Sağlık asistanının sınırı açık mı? Görsellerin anlaşılabilirliği veya işlevi henüz gerçek kullanıcıyla doğrulanmamıştır.
