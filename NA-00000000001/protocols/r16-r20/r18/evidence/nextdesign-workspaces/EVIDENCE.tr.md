# 18. tur · NextDesign ortak çalışma alanı: yerel tasarım kanıtı

> **Tarihsel kayıt.** [Sabit kaynak](https://github.com/human-centered-computing/nextagora/blob/e94c4c7fc3165d7dd5fefbdd6f01c798a8ab58b2/NA-00000000001/protocols/r16-r20/r18/evidence/nextdesign-workspaces/EVIDENCE.tr.md). İçerdiği durum ifadeleri kaynak revizyonuna aittir; güncel uygulama, insan onayı veya bilimsel yayın durumunu göstermez.

**Durum:** Statik, yerel tasarım önizlemesi. Modül etkinleştirilmedi; kurumsal veri okunmadı veya yazılmadı. Uygulama yetkisi, kurumlar arası devrin başarısı, insan etkisi veya akademik sonuç ölçülmedi.

## Kaynak ve tasarım

Temel: [17. tur modül ve çalışma yüzeyi kataloğu](https://github.com/human-centered-computing/nextagora/blob/22a98989fe5fcda1a94acda5d6a2d737166e08cf/NA-00000000001/rands/rand-0017/MODULES.tr.md) ve [karar izi](https://github.com/human-centered-computing/nextagora/blob/22a98989fe5fcda1a94acda5d6a2d737166e08cf/NA-00000000001/rands/rand-0017/EVIDENCE.md), PR [#68](https://github.com/human-centered-computing/nextagora/pull/68). Bu kayıt, 18. turun önceki sentetik karşılaştırmasına ek kanıttır; onu değiştirmez.

- 49 menü kataloğu satırı + 11 menü dışı kart, tek çalışma alanında **60 tasarım yüzeyi** olarak gösterilir. Bunlar 60 bağımsız kurulum değildir. NextVoice Center/Response ayrı yüzeylerdir; NextOrg/NextOrganization ayrı sayılmaz.
- Altı desen: 12 karşılaştırma, 12 kayıt kartı, 11 adım dizisi, 10 tablo, 9 kuyruk ve 6 zaman çizelgesi.
- NextVoice özgün ifadeyi tutar; uygulama desteği NextSupport’tan, çözüm seçenekleri NextDeveloper’dan, kanonik analiz NextRoadmap’ten geçer. NextApproval yetkili insanın revizyona bağlı kararını tutar; NextProject yürütür; NextCode yalnız gerektiğinde kullanılır; etki NextResult’ta ayrı değerlendirilir.
- Örnekler kırmızı **(Örnek veri)** etiketiyle gösterilir. Sade ve Ayrıntılı aynı vaka, revizyon, kayıt sahibi, karar sahibi, yetki ve itiraz yolunu paylaşır. Önizleme onay değildir; destek için proje açılmaz. Yeni kanıtta eski onaya dayanılmaması tasarım kuralı olarak gösterilir, sunucuda uygulanmış bir kural değildir.

## Tarayıcıda doğrulananlar

[Doğrulama kaydı](https://github.com/human-centered-computing/nextagora/blob/e94c4c7fc3165d7dd5fefbdd6f01c798a8ab58b2/NA-00000000001/protocols/r16-r20/r18/evidence/nextdesign-workspaces/verification.json): 60/60 tasarım yüzeyi, üçer modül örneğinin kırmızı işareti, Sade/Ayrıntılı tutarlılığı, vaka değiştirme, yeniden yükleme, onay yerine yalnız önizleme, proje açmadan destek ve itiraz, arama ve dar ekranda yatay taşma kontrolü.

| Ekran | Gösterdiği |
| --- | --- |
| [NextDeveloper — Sade](https://github.com/human-centered-computing/nextagora/blob/e94c4c7fc3165d7dd5fefbdd6f01c798a8ab58b2/NA-00000000001/protocols/r16-r20/r18/evidence/nextdesign-workspaces/R18-NextDeveloper-Sade.png) | Çözüm seçenekleri, yetkili insan ve itiraz yolu. |
| [NextDeveloper — Ayrıntılı](https://github.com/human-centered-computing/nextagora/blob/e94c4c7fc3165d7dd5fefbdd6f01c798a8ab58b2/NA-00000000001/protocols/r16-r20/r18/evidence/nextdesign-workspaces/R18-NextDeveloper-Ayrintili.png) | Aynı vakanın alt işlevi, modül sınırı ve kanıt notları. |
| [NextVoice — Ayrıntılı](https://github.com/human-centered-computing/nextagora/blob/e94c4c7fc3165d7dd5fefbdd6f01c798a8ab58b2/NA-00000000001/protocols/r16-r20/r18/evidence/nextdesign-workspaces/R18-NextVoice-Ayrintili.png) | İfade, temsil ve geri dönüş yolları. |
| [NextHumanAI — Mobil](https://github.com/human-centered-computing/nextagora/blob/e94c4c7fc3165d7dd5fefbdd6f01c798a8ab58b2/NA-00000000001/protocols/r16-r20/r18/evidence/nextdesign-workspaces/R18-NextHumanAI-Mobil.png) | Dar ekranda modül ve örnek veri uyarıları. |

[Önizleme kaynakları](https://github.com/human-centered-computing/nextagora/blob/e94c4c7fc3165d7dd5fefbdd6f01c798a8ab58b2/NA-00000000001/protocols/r16-r20/r18/evidence/nextdesign-workspaces/index.html) statik bir yerel HTTP sunucusuyla açılabilir. [Tarayıcı doğrulayıcı](https://github.com/human-centered-computing/nextagora/blob/e94c4c7fc3165d7dd5fefbdd6f01c798a8ab58b2/NA-00000000001/protocols/r16-r20/r18/evidence/nextdesign-workspaces/verify-r18.cjs) Node.js ve yerel Chrome ister. Başka bir sunucuda R18_PREVIEW_URL ve CHROME_BIN değişkenleri isteğe bağlı verilebilir.

**Açık:** Servis yetkileri, gerçek veri akışı, itiraz korumasının arka uç testi, kullanıcı değerlendirmesi ve insan faydasının ölçülmesi.
