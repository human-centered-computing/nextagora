# NextLanguage: NextLife için bağımsız çok dilli çeviri

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Tartışma](../README.md)

**22 Aralık 2026 | Araştırma raporu v0.1 | Kesin model kararı değil.** İnsan yönlendirmesi, yapay zekâ destekli hazırlık; bağımsız inceleme ve gerçek çeviri ölçümleri bekleniyor.

## Neyi hedefliyoruz ve nasıl çalışacak?

Her üç merkez modelinin her dilde eşit güçte olması şartını azaltıp insanların kendi dillerinde katılımını kolaylaştırmak. NextLanguage tüm NextLife modüllerince kullanılabilen bağımsız, değiştirilebilir ve yerel bir çeviri API'sidir. Girdi: `{"source_language":"tr","target_language":"en","text":"…"}`; çıktı: `{"translation":"…"}`. Veri tabanı, kalıcı metin, ham metin günlüğü, dışarıda çıkarım veya kullanıcı verisiyle eğitim yok. Sessiz metin kesme yok. Yetkili kayıtlar çağıran modülde kalır; kimlik, yetki ve etik çeviriden bağımsız denetlenir. Çevirmen karar vermez. Sayı, olumsuzluk, tarih, özel isim, kaynak ve insan onayı anlamı korunmalı; desteklenmeyen/eksik istek reddedilmeli. Onaysız işlem çeviriyle onaylı hale gelmemeli.

## Aday taraması

| Aday | Kaynak | Karar |
|---|---|---|
| MADLAD-400 3B | [Resmî kart](https://huggingface.co/google/madlad400-3b-mt), [makale](https://arxiv.org/abs/2309.04662) | Apache-2.0, çok dilli encoder-decoder, yerel CPU/GPU. Veri setinde 419 dil; eşit kalite garantisi değil. Özgün FP32 ilk deney adayı, kazanan ilan edilmedi. |
| MADLAD 7B / 10B | [7B](https://huggingface.co/google/madlad400-7b-mt), [10B](https://huggingface.co/google/madlad400-10b-mt) | Apache-2.0; daha büyük modeller, aynı veri ve donanımda anlam koruma/performans karşılaştırması yapılmalı. |
| MADLAD 3B INT8 | [Nextcloud-AI dönüşümü](https://huggingface.co/Nextcloud-AI/madlad400-3b-mt-ct2-int8) | Kaynak verimliliği karşılaştırması; varsayılan değil. Kaynak dönüşümü ve kalite kaybı ayrıca ölçülmeli. |
| OPUS-MT | [Geliştirici](https://github.com/Helsinki-NLP/Opus-MT), [test verileri](https://github.com/Helsinki-NLP/OPUS-MT-testsets) | Dil çifti bazında CC-BY 4.0 modeller; yön, sürüm, kapsama ve lisans tek tek kontrol edilmeli. |
| NLLB-200 | [Resmî kart](https://huggingface.co/facebook/nllb-200-3.3B) | Yalnız araştırma karşılaştırması, CC-BY-NC-4.0 genel dağıtım şartını karşılamaz. |

MADLAD makalesinin 419 dil veri seti ve 450'den fazla dilde eğitilen daha büyük modeli kendi çalışmamızın 3B test sonucu değildir. Açık ağırlık tam açık eğitim süreci demek değildir; nihai seçim gerçek karşılaştırmayla yapılacak.

## NL-E01 deneyi

- Mac Docker CPU pilotu: 128 GiB ana bellek; konteyner 6 CPU/32 GiB sınırı. Orijinal FP32 3B (~11,8 GB), sürüm `fa184c675da0b5c9e1c8694fccd4e12e2d422094`, beklenen SHA256 `66ff5f8fcaf92291da486fdfbd4d5233cec90e1359348a56e3172c978b3a76d4`. PyTorch 2.8.0, Transformers 4.57.3, batch 1, beam 4. Dosya sağlama toplamı ve gerçek çalışma ortamı çıkarımdan önce doğrulanır.
- Sahte çevirmenle 7 API sözleşmesi testi geçti; tr/en/ku/ar/de/es/ja/zh/fr/ru hedef kodları sözlükte görüldü. Bu, Kurmancî dahil çeviri kalitesi kanıtı değil.
- İlk 10 sentetik örnek: Türkçe→İngilizce, İngilizce→Türkçe, Türkçe→Kurmancî, Kurmancî→İngilizce, Arapça→İngilizce, Almanca→Türkçe, Türkçe→Arapça. Sayı, olumsuzluk, yetki, sürüm ve terim kontrolü. İşaret eşleşmesi sadece ön kontrol.
- Protokol tartışıldıktan sonra ayrı ve dengeli test kümeleri: bağımsız iki dilli referans; lisansı ve yönü uygun FLORES gibi açık benchmark + sentetik alan örnekleri. Model/sürüm aynı deney koşullarında. Her dil yönü için kritik bilgi doğruluğu, eksiltme/ekleme, yanlış dil, chrF/uygunluğu doğrulanmış COMET, iki dilli anlam ve akıcılık, hata oranı, soğuk/sıcak süre medyan/p95, tepe RAM ve işlem hacmi. Eşleştirilmiş kıyas ve belirsizlik; yalnız ortalama değil.
- Üç merkez ablation: T0 çevirisiz, T1 kaynak→İngilizce→üç merkez→kaynak dil, T2 insan doğrulamalı İngilizce referans. Aynı model, görev, etik sürüm, araç ve kanıt. Karar doğruluğu, kaynak/iddia uyumu, yetki hatası, adalet, maliyet; çeviri hatası ve muhakeme hatası ayrı.

## Ölçülen durum (22 Aralık 2026)

| Ölçüm | Sonuç |
|---|---|
| Docker aday imajı oluşturma | Başarılı |
| Sahte API testleri | 7/7 |
| Hedef dil kodları | 10/10 kontrol edildi |
| Tam hassasiyet ağırlığı ve SHA256 | İndirme sürüyor, doğrulanmadı |
| Gerçek çeviri, anlam, süre, RAM | Henüz ölçülmedi |
| Nihai model kararı | Yok |

Her çalıştırmada sürüm, tarih, donanım, sentetik girdi/çıktı, başarısızlıklar ve insan incelemesi kaydedilecek. Kalite öncelikli; kritik anlam kaybı kabulü engeller. Beklenen bulgu, ölçülen sonuç gibi yazılamaz.

## NextArticle'a geçiş

Her deney için NextAgora tartışması ve doğrulanabilir sonuç raporu; tartışma protokolü olgunlaştığında sonuçlar, karşı görüşler ve sınırlar ile ayrı NextArticle makalesi. NH-001 üç merkez araştırması ile çapraz referans, aynı bulguyu iki kez özgün sonuç diye sunmamak. Bağımsız bilimsel inceleme ve yayın ayrı.
