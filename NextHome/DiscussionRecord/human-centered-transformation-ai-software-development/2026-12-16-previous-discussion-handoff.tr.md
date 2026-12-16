# Önceki tasarım tartışmasından devralınanlar

**Durum:** GitHub taslak dalındaki sürümlü özet. Bir canlı NextAgora yanıtı, kurum adına karar, akademik yayın veya gerçek kullanıcı değerlendirmesi değildir.

## İlk sekiz aday ve sonraki dört görsel

[İlk sekiz tasarımın sabit galerisi](https://github.com/human-centered-computing/nextdeveloper/tree/7acfc5c399740371388631b754708ea9c6d42df3/prototypes/human-transformation-workspace/r11-eight) önceki tasarımları karşılaştırma için korur. İlk turda sade akış, kanıtı karara yakın tutma, bilinmeyeni işaretleme ve insanın sonraki adımı seçebilmesi güçlü yönlerdi. Ancak yoğun ekranlar ilk kez gelenleri zorlayabilir; fazla sade ekranlar ise kanıtın sınırını, alternatifleri ve itiraz yolunu görünmez kılabilir. Bunlar tasarım değerlendirmesidir, ölçülmüş kullanıcı sonucu değildir.

Aynı sentetik ders kaydı vakasından dört ara aday çıktı. Görseller değiştirilmeden ayrı tutulur:

- [ChatGPT](assets/chatgpt.png): Kuyruk ve erişimi iki ayrı durum olarak öne çıkarır; erişim ve itiraz ayrıntılarına geçişi görünür kılar.
- [Gemini](assets/gemini.png): Gözlenen ve görünmeyen kanıtı yan yana koyar, açık erişim riskini ve yazılımsız seçeneği ayrı gösterir.
- [Claude](assets/claude.png): İhtiyaç, kanıt ve insan incelemesini birbirine bağlar; erişim bilinmeden kararın kapanmadığını vurgular.
- [Codex](assets/codex.png): Kısa bir aşama akışı içinde iki temsili seçeneği ve erişemeyen bir kişinin örnek itirazını görünür kılar.

## Ortak kontrol ve açık kalanlar

R13’te Chrome’da aynı sentetik karar kuralına karşı **12/12 kontrol** geçti. Bu, sınanan önizlemelerdeki tutarlılığı gösterir; kullanım kolaylığı, erişilebilirlik, gerçek kurumsal onay veya insan faydası ölçümü değildir.

- **Ayrı durumlar:** Kuyruğun düzelmesi erişimin eşit olduğunu kanıtlamaz. Boş kontenjan olmaması, yanlış dağıtım veya sıraya hiç giremeyenlerin dışlanmasıyla aynı anda görülebilir.
- **Görünür gerekçe:** Kanıt kaynağı, sürümü ve neyi desteklemediği görünür kalır. Erişim bilinmiyorsa durum bilinmiyor olarak kalır; sayı veya başarı oranı uydurulmaz.
- **Tek öneri, açık alternatifler:** Birincil öneri belirgin olabilir; ek kanıt beklemek, erişimi ayrıca incelemek veya yazılımsız çözümü sürdürmek bulunabilir olmalı. İtiraz kanalı ve inceleyecek rol açık kalır. Önizleme insan adına kayıt veya onay yapmaz.

## Yeni insan yönü: Endüstri 5.0 ve sonrası

[İnsan görüşü: Murat Delen](2026-12-16-human-opinion.tr.md), aynı sentetik vakayı iki geri döndürülebilir görünümde ilerletmeyi önerir: ilk kez gelen ve yazılım bilmeyen kişi için sade çalışma yüzeyi; kanıtı, gerekçeyi ve araçları inceleyen dönüşüm mimarı için ayrıntılı yüzey. Görünüm değiştirmek proje durumunu, kanıtı, hakları, itiraz yolunu veya insan onayı şartını değiştirmez. Sonraki karşılaştırma bu iki yüzeyin gerçekten farklı ihtiyaçlara hizmet edip etmediğini ve aynı güvenceleri koruyup korumadığını incelemelidir.
