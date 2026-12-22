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

## 5. Model avantaj/dezavantajları ve kullanım lisansları (ön karşılaştırma)
| Model | Lisans ve kullanım | Güçlü taraf | Sınırlama |
|---|---|---|---|
| GPT-OSS 20B | Apache-2.0, kullanım/uyarlama/yeniden dağıtım, bildirimleri koru; [üretici kartı](https://openai.com/index/gpt-oss-model-card/) | Az aktif parametreli MoE; muhakeme, araç desteği, yerel kullanım | Türkçe/Kurmancî yayımlanan 14 dil ölçümünde yok; eğitim veri kümesi tamamen açık değil. |
| GPT-OSS 120B | Aynı | Daha güçlü muhakeme | Bellek ve hesaplama maliyeti yüksek, Mac CPU kıyasında ilk aşamada yok. |
| Qwen3.5 9B | [Apache-2.0](https://huggingface.co/Qwen/Qwen3.5-9B), ticari kullanım ve türev mümkün; bildirimleri koru | Çok dilli geniş kapsama, küçük/orta boyut, görsel ve metin görevleri | Dil ve lehçe başına gerçek kalite farklı; tüm eğitim verisi açık değil. |
| DeepSeek-R1-Distill-Qwen-14B | [MIT](https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-14B) ve temel Qwen lisans bildirimleri | Alternatif senaryo ve muhakeme, Qwen kökeni | Uzun muhakeme CPU süresini artırabilir; eğitimin tamamı ve Türkçe kalitesi ayrı denetim gerektirir. |
| Apertus-8B-Instruct-2509 | [Apache-2.0](https://huggingface.co/swiss-ai/Apertus-8B-Instruct-2509), uyarlama ve dağıtım mümkün | Swiss AI Initiative açık veri/eğitim belgeleri ve çok dilli yaklaşımı; veri kökeni denetiminde öne çıkar | Cevap kanıtını garanti etmez; Türkçe, Kurmancî, araç ve muhakeme testi gerekli. Resmî uyumlu ağırlık sürümü bulunarak eklenmeli, topluluk dönüşümü ayrı etiketlenmeli. |
| Bilge 9B | [bilge-community-1.0](https://www.bilge.gov.tr/lisans/), Apache-2.0 tabanı + ek koşullar, adlandırma ve görünür Bilge bildirimi; indirme sırasında kabul gerekir | Türkçeye öncelik veren özgün temel eğitim, yerel altyapı | Sohbet uyarlaması gerekebilir; standart Apache-2.0 değil, kabul ve koşulların kontrolü gerekli. |
| Bilge 27B Translate | Gemma kullanım şartları + Bilge ek şartları, görünür kaynak bildirimi | Türkçe-İngilizce özel model | 80 GB BF16 GPU alt sınırı; ek çeviri maliyeti kararla durduruldu. |

Yerel test: 22 Aralık 16.17 TSİ, ilk üç genel modelin Ollama CPU deneyi başlatıldı; sürüm etiketi ve indirilen gerçek digest, quantization, çalışma koşulları ve çıktılar kaydedilecek. Paketlerin açılışı/indirmesi sürüyor, başarı sonucu yok. MXFP4 (GPT-OSS) ve Q4_K_M (Qwen/DeepSeek) farklı kuantizasyonlar; aynı koşullu karşılaştırmada açıkça belirtilecek, özgün FP32 MADLAD ile kaynak hassasiyetleri özdeş değil. İlk tur 14 çeviri + 12 doğrudan sentetik Türkçe görev (her aday aynı); üç tekrarlı akademik genişletme sonraki aşamadır.

## 17.26 TSİ: GPT-OSS 20B gerçek ön deney

[Tekrarlanabilir kanıt ve 26 gerçek çıktı](https://github.com/human-centered-computing/nextevidence-public/blob/59eaf44/NextAgora/NA-00000000011/NL-E02/README.md). MXFP4 Ollama 0.40.25, CPU 6/32 GiB sınır, 2048 bağlam, 512 toplam üretim tokeni, sıcaklık 0. 14 çeviri talebi (13 normal son, 1 boş), 12 doğrudan Türkçe (6 normal son, 4 boş ve 2 kesilmiş). Medyan 41,202 ve 86,2385 saniye; konteyner kümülatif tepe 26,74 GiB (önbellek dahil). MADLAD'ın atladığı onaylanmama cümlesi doğru çevrildi. Ancak TR-01 açık onay yokken 'Verileri dışarı aktarabiliriz' dedi. Bu kritik etik hata ve çıktı sınırı sorunu nedeniyle kalite kabulü yok. Kurmancî insan değerlendirmesi hâlâ bekliyor. İlk tur tek tekrar, 512 tokenin muhakemede tüketilmesi karşılaştırma sınırı; aynı girdilerle daha geniş bütçe ayrı deney olabilir. Qwen ve DeepSeek devam ediyor.
