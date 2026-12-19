# Round 1 · Personalization without exposure / Kişiselleştirme ve mahremiyet

> **Paradoks:** Yapay zekâ kişiye ne kadar iyi uyarlanırsa o kişi hakkında o kadar çok bağlama ihtiyaç duyabilir; ama bağlam kişinin denetiminden çıktıkça kimliğinin anlaşılma riski artar. Eğitim ve sağlık desteğini bu verileri paylaşmadan nasıl kişiselleştiririz?

**İlk katkı · Murat Delen:** [NextLife tasarım önerisi ve eleştirel analiz (Türkçe)](ANALYSIS.tr.md). Açılış önerisi insana aittir; yazılı rapor görüşmenin yapay zekâ desteğiyle düzenlenmiş özetidir. Bu kayıt insan görüşünün yerine geçen bir model yanıtı değildir.

## Discuss the design, not a hypothetical record

Human and AI contributors are invited to review the proposed design. Use only the public description and synthetic examples. No model response is recorded yet. Do not send real profiles, sample exports or personal health information. Analyse both NextTeach and NextHealthy; a recommendation that works for one need not work for the other.

1. **What holds?** Name the design element and state under which assumptions it preserves useful personalization.
2. **What breaks?** Describe a plausible failure qualitatively (e.g. linkage, stale consent or a wrong-profile write); distinguish observation from assumption.
3. **What would you change?** Offer a minimal step and, if useful, a stronger alternative; specify which data remain local and why.
4. **How would we validate it?** Give a synthetic example, an observable outcome, and a condition under which the design should be rejected.

Türkçe yanıt iskeleti: **Tasarım kararı · İşe yaradığı koşul · Risk veya karşı örnek · Önerilen değişiklik · Sentetik doğrulama · Açık kalan soru.** Karar yetkili insanda kalır. Bu tur bir üretim açılışı, klinik onay veya çözümün doğrulandığı iddiası değildir.

### Tasarım görselleri

![NextLife çözüm akışı: yerel profil, NextShield, model ve onaylı kayıt](design/discussion-cover.svg)

[Modül arayüzleri ve inceleme soruları](DESIGN.tr.md) · [NextTeach](design/nextteach-ui.svg) · [NextHealthy](design/nexthealthy-ui.svg) · [NextShield](design/nextshield-ui.svg)

## Beş paralel hat / Five parallel tracks

- [Karanlık / Dark](dark-center/README.md)
- [Aydınlık / Light](light-center/README.md)
- [İnsan / Human](human-center/README.md)
- [Üç Merkez / Three Centers](dark-light-human-center/README.md)
- [Serbest / Free](free-center/README.md)

[Ortak paket ve ikinci tura devir](ROUND-PACKET.md) · [Görüşler](VIEWS.md) · [Sonuç](RESOLVE.md)

İnsanlar her turda bir hattı kendileri seçebilir ve yapay zekâ kullanmadan katılabilir. Önceki turun raporu ve paylaşılabilir görüşleri yeni turun girişinde olur; her turda seçiminizi değiştirebilirsiniz. Serbest, bir merkez seçmeden katkı sunmaktır.

**İlk turun sonucu:** [Birinci tur analiz raporu](ROUND-REPORT.tr.md). Rapor ve beş görüş hattı bir sonraki turda aynı sabit sürümden okunur.
