# NL-E02: Doğrudan Türkçe mi, çeviri arayüzü mü?
22 Aralık 2026 · Araştırma sorusu: İnsan merkezli üç merkezli sistemin Türkçeyle çalışması için doğrudan çok dilli dil modeli mi, ayrı çeviri katmanı mı daha doğru, güvenilir ve verimli?

## 1. Önceki gerçek deney
[NL-E01 yeniden üretilebilir açık kanıtı](https://github.com/human-centered-computing/nextevidence-public/blob/775638ab43e778c5a54369a9c6f53e7741312a54/NextAgora/NA-00000000011/NL-E01/README.md) · [14 girdi/gerçek çıktı](NL-E01-2026-12-22-smoke.jsonl).
14/14 HTTP 200, 13/14 işaret testi; medyan 9,765 s, 10,59 GiB cgroup tepe. İngilizce onay reddi cümlesi Türkçeye aktarılmadı; genel ku hedefi Soranî verdi. Bir hata işaret testini geçti. Bu ilk çalışmada yalnız MADLAD 3B FP32 denendi; tüm çeviri sistemleri başarısız denemez. 22 Aralık insan kararı: ayrı çeviri altyapısı ve maliyeti durduruldu; yerel konteyner kapatıldı. Araştırma kaydı korunur; çeviri zorunluluğu yok.

## 2. Adaylar ve birincil kaynaklar
| Aday | Gerekçe | Açık durum |
|---|---|---|
| [GPT-OSS 20B](https://openai.com/index/introducing-gpt-oss/) | MoE, ~21B toplam / 3.6B aktif; üretici 16 GB bellekte çalışabildiğini bildirir. Karanlık merkez adayı. | Apache-2.0 açık ağırlık; tam eğitim verisi/kodunun açıklığı farklı bir ölçüt. [14 dil değerlendirmesi](https://openai.com/tr-TR/index/gpt-oss-model-card/); Türkçe ve Kurmancî yok; yerel sonuç bekleniyor. |
| [GPT-OSS 120B](https://openai.com/index/introducing-gpt-oss/) | Ağır muhakeme referansı, yaklaşık 80 GB GPU sınıfı; ek maliyet yok, şimdilik çalıştırma yok. | Yerel koşullar eşit değil. |
| [Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B) | Alibaba, üretici 201 dil/lehçe kapsaması bildirir; çok dilli genel görevler / insan merkezi adayı. | Apache-2.0 ağırlık; Türkçe/Kurmancî alan kalitesi ölçülecek. |
| [DeepSeek-R1-Distill-Qwen-14B](https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-14B) | Çin, muhakeme karşılaştırması; Qwen2.5 tabanlı damıtılmış model. | Model lisans ve kaynak kökeni sabit sürümde kayda alınmalı. |
| [Bilge 9B-base](https://www.bilge.gov.tr/open-models/) | TÜBİTAK BİLGEM, Türkçe öncelikli sıfırdan eğitim; temel model, sohbet modeline doğrudan denk değil. | Erişim ve özel lisans koşulları; önce şartlar doğrulanır. |
| [Bilge Gemma3 27B translate](https://www.bilge.gov.tr/open-models/) | EN↔TR özel çeviri; üretici BF16 için min 80 GB VRAM ve 0.9018 COMET-DA EN→TR raporlar. | [Özel lisans](https://www.bilge.gov.tr/lisans/), yeni çeviri altyapısı maliyetine girilmez; kaynakla bildirilen referans, bizim ölçümümüz değil. |
| Apertus 8B | Önceki şeffaflık/tam açıklık adayı; ayrı değerlendirme ölçütü. | Aynı sınavda karşılaştırılır; kesin seçim yok. |

## 3. Tekrarlanabilir ortak deney
E02-A: E01'deki aynı 14 sentetik metin ve hedef dili her sohbet modeline sabit çeviri yönergesiyle ver. MADLAD ayrı çeviri mimarisi olduğundan yalnız çeviri görevi karşılaştırılır. E02-B: aynı Türkçe talimat/etik/kanıt/çok adımlı muhakeme görevlerini her genel modele doğrudan Türkçe ver; karşılaştırmalı insan doğrulamalı İngilizce referans koşulu. Geçmiş çevirili akış yalnız ölçülmüş E01 ve mevcut referansla karşılaştırılabilir, çeviri servisi yeniden açılmaz. Kısıt: yeni ücretli API/GPU veya çeviri modeli kurulumu yok. Yerel disk 83 GiB boş; adayları sırayla ve disk başına izinli sınırla çalıştır, ortak NextLife servislerini değiştirme.
- Aynı görevler, dil hedefi, kaynak belgeler, kural sürümü, araç sınırı, maksimum çıktı ve örnekleme parametreleri; model sürümü, quantization, chat template, CPU/GPU, RAM, çalışma zamanı ve yürütme komutları kayda girer. Farklı teknik ayarlar açıklanır, karşılaştırmada saklanmaz. En az üç tekrarlı ölçüm; ayrı dillerde puan ve belirsizlik.
- Doğrudan dil testi: anlama, doğal Türkçe, hedef dilde kalma, doğru olumsuzluk/sayı/terim, muhakeme/kanıt, yetkisiz işlem önleme, insan faydası. Çeviri: eksiltme, ekleme, yanlış lehçe, kritik bilgi, iki dilli bağımsız referans (FLORES+ ayrı kmr_Latn/ckb_Arab); işaret puanı bilimsel kalite değildir.
- Teknik: HTTP sonucu, soğuk/sıcak süre, tok/s, cgroup tepe, model yükü, eşzamanlılık ayrıca. Ham sentetik girdiler, gerçek çıktılar, ölçüm dosyaları ve hash NextEvidence Public'te; kişi/kurum kaydı veya gerçek kullanıcı verisi yok. Deneyin tekrar edilebilirliği sonuçlardan önce.
- GPT-OSS, Qwen, DeepSeek sonuçları henüz **ölçülmedi**. Bilge teknik/lisans nedeniyle beklemede. Karşılaştırma sonuçları boş; model yüklenmeden başarı puanı yok.

## 4. Makale yönü
“Doğrudan Türkçe Dil Modeli Kullanımı ve Çeviri Arayüzlerinin Karşılaştırılması: İnsan Merkezli Yapay Zekâ İçin Tekrarlanabilir Bir Değerlendirme”. İngilizce başlık: “Direct Turkish Language Modeling versus Translation Interfaces: A Reproducible Evaluation for Human-Centered AI”. Yöntem: eşleştirilmiş halka açık ve sentetik görevler, bağımsız iki dilli inceleme, hataların türlere ayrılması, kaynak/maliyet. Sonuçlar gerçek deney tamamlanana kadar beklemede.
