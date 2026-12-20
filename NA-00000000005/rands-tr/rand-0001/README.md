# NextVote, NextVoice ve NextSupport ile insana faydanın ölçülmesi

**Tek açık tartışma.** Bu bir tasarım önerisidir; canlı anket, doğrulanmış etki, kurumlar arası sıralama veya dağıtım kararı değildir. İlk tur, üç kaynağın kendi puanını nasıl üreteceğini tartışır. Kurum başına üç kaynağın eşit ağırlığı şimdilik korunur.

- [NextVote: consultation and formal voting](https://github.com/human-centered-computing/nextvote/blob/main/README.md)
- [NextVoice: feedback and beneficiary review](https://github.com/human-centered-computing/nextvoice/blob/main/docs/WORKFLOW.md)
- [NextSupport: current support architecture](https://github.com/human-centered-computing/nextsupport/blob/main/docs/JAVA-ONLY.md) and [local pilot evidence](https://github.com/human-centered-computing/nextsupport/blob/main/docs/JAVA-ONLINE-SUPPORT-PILOT.md)

## Modüller bugün ne yapıyor, ne ekleyeceğiz?

| Modül | Görevi ve mevcut akış | İlk 0–100 algoritma önerisi |
| --- | --- | --- |
| **NextVote** | Görüş alma ve resmî oylama ayrı işlerdir. Fayda anketi bağlayıcı olmayan bir görüş almadır. | Aralık ayında, değerlendirme yılında kurumu içinde modülü gerçekten kullananlara “Bu modül size faydalı oldu mu?” sorusu. Kişi ve modül başına bir geçerli Evet/Hayır. `100 × Evet / (Evet + Hayır)`. Kullanmadı, cevaplamadı veya çekimser: Hayır değil. |
| **NextVoice** | Geri bildirim, şikâyet, öneri veya itiraz alınır. Çözüm önerilir; yararlanan kişi çözümü değerlendirir. Belgelenen akışta gönüllü 1–10 yararlılık puanı, düzeltme ve geri çekme vardır. | Kurum–modül–yıl için her uygun kişinin son geçerli ve geri çekilmemiş puanını al. `100 × (1–10 puanlarının ortalaması − 1) / 9`. Bu dönüşüm 1’i 0’a, 10’u 100’e eşler; çoklu vaka dengesi tartışmaya açık. |
| **NextSupport** | Kurum ve modüle uygun, onaylı kılavuzlardan destek sunar. Rehberin okunması, AI yanıtı veya eski destek kaydının kapanması faydayı kanıtlamaz. | Yeni ve gönüllü soru: “Destekten sonra yapmayı amaçladığınız işi tamamlayabildiniz mi?” `100 × Tamamladım / (Tamamladım + Tamamlayamadım)`. Emin değilim/yanıtsız paydada yok, kapsam raporunda ayrı. İlk denemede kişi–modül–yıl başına son geçerli yanıt. Bu sonuç toplama mevcut özellik değildir. |

## Puanlar nasıl birleşecek?

1. Kurum, sabit modül kimliği ve yıl bazında ayır; kaynak ve yöntem sürümünü tut. Hesabı kurum içinde yürüt; yalnız yetkili ve mahremiyeti koruyan toplu sonuçları paylaş.
2. Üç kaynağın puanını ayrı ayrı en yakın tam sayıya yuvarla; tam yarımda yukarı. Üçü de geçerliyse ortalamayı al ve yine yuvarla. **82, 71, 88 → 80/100.** Eksik kaynağa sıfır verme veya diğerlerini daha fazla ağırlıklandırma; sonucu eksik göster.
3. Aynı modülün aynı yıldaki geçerli kurum puanlarının eşit ortalamasını al ve yuvarla. **80, 74, 87 → modül puanı 80.** Eksik kurumları kapsamda belirt; puanını uydurma. Dönemleri ya da ilgisiz modülleri birleştirme.
4. Ayrı ve yetkili bir hesapta, modül puanı × o modüldeki doğrulanmış kişi katkı payı. **80 × %25 = 20.** Yıl içindeki modül katkılarını topla. Katkı bağı doğrulanmadan kişiye puan yazma. GitHub emek hesabı ile otomatik ödeme bu tartışmanın dışındadır.

## İlk turda tartışılacak açık kararlar

- Aralık anketinde gerçek kullanım nasıl doğrulanır? Düşük katılım ve “emin değilim” yanıtı nasıl gösterilir?
- NextVoice’ta bir kişinin birden fazla vakası ve geri çektiği değerlendirmeler nasıl ele alınır? 1–10 dönüşümü hangi yanıtları karşılaştırabilir?
- NextSupport’ta görevin gerçekten tamamlandığı, konuşma metni toplamadan nasıl anlaşılır? Yalnız yanıt verenlere bakmanın yanlılığı nasıl sınanır?
- Aynı olay birden fazla kanalda görünürse nasıl işaretlenir? Küçük grup, tekrar gönderim, düzeltme ve eksik veri için hangi sentetik testlerde algoritmayı reddederiz?
- Fayda göstergesiyle gözlenen gerçek sonuç ve olumsuz etkiler hangi raporda ayrı tutulur? Kurumların eşit ağırlığının etkisi nasıl gösterilir?

**Katılım:** Mevcut özellik, varsayım ve öneriyi ayırın. Bir karşı örnek, bir düzeltme ve bir sentetik kabul/reddetme testi ekleyin. Ham kullanıcı verisi, konuşma, kimlik, özel bağlantı veya gerçek bireysel puan paylaşmayın. Bu turda henüz harici model veya üye yanıtı kaydedilmedi. Kararlar daha sonra yetkili insan tarafından alınır.
