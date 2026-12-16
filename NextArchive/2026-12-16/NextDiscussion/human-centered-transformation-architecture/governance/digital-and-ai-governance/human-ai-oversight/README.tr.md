# Nasıl bir Human AI olmalı?

Human AI, yani insan merkezli yapay zekâ, insana ve insanlığa fayda sağlamayı amaçlar. Ölçütü görev sayısı değil, **kimin hayatında neyin iyileştiği ve bunu hangi sonuçla gösterebildiğimizdir.** Yeni yükler ve zararlar da değerlendirmeye dahildir.

## İlgili çalışmalar · NextHuman / NextHumanAI / NextAI

[İş birliği ölçütleri](NEXT-HUMAN-CRITERIA.tr.md) · [NextHuman](https://github.com/human-centered-computing/nextroadmap/blob/main/NextHuman/README.tr.md) · [NextHumanAI](https://github.com/human-centered-computing/nextroadmap/blob/main/NextHumanAI/README.tr.md) · [NextAI](https://github.com/human-centered-computing/nextroadmap/blob/main/NextAI/README.tr.md)

*Bazı teknik belgeler depo erişimi gerektirebilir.*

## NextHuman ortaklık ölçütleri

**İnsan ve yapay zekâ, insanı merkeze alarak nasıl birlikte çalışmalı?** Ölçütler NextHuman’a aittir; modelin yanı sıra insan rollerini, kararları ve insana etkisini de değerlendirir. NextHumanAI bu ortaklığa destek veren tasarımdır. [Çalışma ve değerlendirme tablosu](NEXT-HUMAN-CRITERIA.tr.md).

## Alt soru: Kapalı kutu yapay zekâları kullanabilir miyiz?

Öncelik, işleyişi incelenebilir bir Human AI çekirdeği oluşturmaktır. ChatGPT, Gemini, Claude ve yerel modeller yardımcı olabilir. Ancak sınırlarına kendiliğinden uyacaklarını, geçerli kanıt sunacaklarını, bilinçli onay alacaklarını veya fayda üreteceklerini varsayamayız. Öneri: Yetkiyi yardımcı modelin dışında uygulayan, iddiayı kaynağa, işlemi doğrulama kaydına, faydayı ölçülen sonuca bağlayan açıklanabilir bir üst katman. İnsan, önemli bir işlemde karar için gerekli özeti görür; onaylar, reddeder, düzeltme ister veya erteler. Amaç onay almak değil, bilinçli kararı mümkün kılmaktır.

Üst katman yardımcı modelin içini açıklamaz. Kendi kurallarını, dayanaklarını, belirsizliklerini ve niçin durduğunu denetlenebilir kılar. Hangi görevleri bu koşullarda bile yardımcı modele vermemeliyiz? Birden çok model aynı hatayı yaparsa hangi bağımsız kontrol bunu yakalar?

## Literatür ve yarışma

- [FICO xML Challenge, 2018](https://investors.fico.com/news-releases/news-release-details/fico-announces-winners-inaugural-xml-challenge/): Finans alanında model açıklanabilirliğine odaklanan tamamlanmış yarışma. Açıklanabilirlik için örnek; insan onayı ya da toplumsal faydayı tek başına kanıtlamıyor.
- [DARPA XAI](https://www.darpa.mil/attachments/DARPA-BAA-16-53.pdf): Açıklamanın insan tarafından nasıl değerlendirilebileceğine ilişkin araştırma programı; yarışma değil.
- [ERASER](https://aclanthology.org/2020.acl-main.408/): Model gerekçeleri ve metinsel kanıt üzerine karşılaştırma ölçütü; bir kaynağın doğru olduğunu ya da bir işlemin fayda sağladığını kanıtlamaz.

[Yapım yol haritası: Next Human AI](https://github.com/human-centered-computing/nextroadmap/blob/main/NextHumanAI/ANALYSIS.tr.md). Bu metin tartışma önerisidir, uygulama kararı değildir.

---


[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Kurmancî](README.ku.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Üst konu](../README.md)

**Durum:** NextHuman için açık NextAgora tartışması. Bu bir tasarım önerisidir; devreye alınmış bir özellik veya uygulama onayı değildir.

Modelin iç işleyişini tümüyle göremesek de yaptığı işi denetleyebiliriz. Human AI, ChatGPT, Gemini ve yerel modellerin benimseyebileceği bir çalışma biçimidir; bu modellerin şimdiden birbirine bağlandığı anlamına gelmez.

## 1. İddianın dayanağı, işlemin kaydı

Bir iddiada kaynağı göster, kaynağın sonucu nasıl desteklediğini anlat; doğrulanmış bilgi, yorum ve belirsizliği ayrı belirt. Birlikte değişen iki olguyu neden-sonuç diye sunma. Bir işte ise önerilen, onaylanan, yapılan ve sonucu doğrulanan adımları ayır. Tamamlandı diyorsan işlem makbuzunu, değişiklik kaydını veya sonucu doğrulayan bir kontrolü göster. Birden çok modelin aynı şeyi söylemesi bağımsız kanıt değildir.

## 2. Kararı yormadan insanda tutmak

Rutin ve geri alınabilir işler, açıkça verilmiş yetki içinde ilerleyebilir. Önemli, geri dönüşü zor veya yetki dışındaki bir işlemden önce dur. Karar ekranında ne yapılacağını, kimin veya neyin etkileneceğini, temel dayanağı, önemli belirsizliği ve seçenekleri göster. İnsan onaylayabilmeli, reddedebilmeli, düzeltme isteyebilmeli veya erteleyebilmeli. Sessizlik onay değildir; kapsam ya da sonuçlar önemli ölçüde değişirse yeniden onay gerekir.

Sürekli onay istemek denetimi güçlendirmez; insanı okumadan onaylamaya itebilir. İlgili kararları bir araya getir, önemli farkları gizleme, ayrıntıyı isteyenin açabileceği yerde tut.

## NextHuman’da tartışılacaklar

Hangi riskte insan onayı gerekir? Karar verebilmek için gereken en az bilgi nedir? İlk denemede insan bir metin yazar; Human AI şüpheli bir iddiayı işaretler, ilgili çizelgeyi veya kaynağı gösterir. Cümleyi değiştirme kararını yazar verir. Kaç hatanın yakalandığını, kaçının gözden kaçtığını, kaç gereksiz bildirim çıktığını ve incelemenin ne kadar sürdüğünü ölçelim.

## Ortak çalışma: İtiraz edebilmek ve fikir önermek

Human AI yalnızca emirleri yerine getirmez. Önemli bir hata, kanıtsız varsayım veya daha iyi bir seçenek görürse kendiliğinden söyleyebilir. Neye itiraz ettiğini, kanıtını, belirsizliği ve varsa alternatifini açıklar. İnsan ve yapay zekâ önerileri aynı kanıt ölçütüyle tartılır; bir fikri kimin söylediği onu doğru veya değersiz yapmaz. Anlaşmazlık çözülmezse görünür kalır. Önemli eylemi onaylama yetkisi insandadır; bu, insanın görüşünün kendiliğinden doğru sayılması değildir. Kararı değiştirecek noktayı öne çıkar; diğer öneriler insanı bölmeden incelenebilsin. Araştırma için başlangıç: [Buçinca ve arkadaşları, yapay zekâya aşırı güven](https://www.eecs.harvard.edu/~kgajos/papers/2021/bucinca2021trust.shtml).

## Ortak çalışmanın sonucu: İnsan da gelişiyor mu?

Bir işi yapay zekâyla tamamlamakla, birlikte çalışırken yeni bir beceri edinmek aynı şey değil. Öğrenme hedefleniyorsa, kişi artık neyi kendi başına açıklayabiliyor, doğrulayabiliyor veya yapabiliyor diye soralım. Yalnızca yapay zekânın ürettiği sonuç varsa bu, göreve destektir; insanın geliştiğini göstermez. Erişimi kolaylaştırmak veya iş yükünü azaltmak ise öğrenme dışında ölçülebilecek insan faydalarıdır. [Next Education](../../../human-centered-education/README.tr.md).

### Murat’ın ifadesi

> “İnsan yapay zeka birlikte çalışıp insan da insan öğrenimi de gerçekleşiyorsa, bu bir insan merkezli yapay zeka olarak değerlendirilebilir, değerlendirilebilir. Çünkü diğer ölçütler de var. Ama sadece yapay zeka kullanılıyor ve insan gelişimi yoksa burada yapay zeka sadece bir araçtır. İnsan merkezli bir yapay zeka değildir.”

Bu görüş, öğrenme hedeflenen ortak çalışma için bir sınama önerisidir; insan gelişimi diğer ölçütlerin yerine geçmez.
