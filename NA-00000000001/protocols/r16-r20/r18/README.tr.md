# R18 · Dört sentetik tasarım

> **Tarihsel kayıt.** [Sabit kaynak](https://github.com/human-centered-computing/nextagora/blob/e94c4c7fc3165d7dd5fefbdd6f01c798a8ab58b2/NA-00000000001/protocols/r16-r20/r18/README.tr.md). İçerdiği durum ifadeleri kaynak revizyonuna aittir; güncel uygulama, insan onayı veya bilimsel yayın durumunu göstermez.

R17'nin dört metinsel tel kafesinin küçük, bağımsız karşılaştırma örneği. Protokol kaynağı: [#63, 1fa03c1](https://github.com/human-centered-computing/nextagora/blob/1fa03c130ec6a08fba83d27280faeed3cc3368ac/NA-00000000001/protocols/r16-r20/README.tr.md). `index.html` dosyasını yerel tarayıcıda açın; sunucu gerekmez. Test göstergesi için URL sonuna `?selftest=1` ekleyin. Uygulama dış istekte bulunmaz; URL'ler yalnız sayfa içi bağlantıdır.

A: kuyruk iyileşti, erişim doğrulanmadı. B: kontenjan yok, dışlanma doğrulanmadı. C: kontenjan yok ve dışlanma/yanlış tahsis işareti aynı anda gösterilir. Dört tasarım aynı olgulara, itiraz ve kaynak bölümlerine, örnek önerilere ve vaka anahtarlı geçici taslağa bakar. Farklılık sunumdadır: tek yüzeyde ayrıntı, iki görünüm, yardım odaklı alan, sırasız soru izi. Üç çözüm seçeneği metin olarak görünür; her biri için uçtan uca işlem akışı yoktur. Önizleme, metni yalnız okunabilir çıktıda gösterir ve onay üretemez.

## Gerçekten çalıştırılan kontrol

macOS'ta geçici ve ayrı profilli Chrome'da yerel dosya yüklemesi:

```sh
profile=$(mktemp -d)
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-background-networking --no-first-run \
  --user-data-dir="$profile" --dump-dom \
  "file:///ABSOLUTE/PATH/index.html?selftest=1" > result.html
grep 'id="test"' result.html
```

**Sonuç: PASS 60**. [Ham metin çıktısı](TEST-RESULT.txt). Bunlar 60 insan gözlemi değil; dört tasarım × üç vaka için DOM/işlev kontrolleri (değişmez durum, kaynak ve itiraz hedefi, işlem yapmayan önizleme, tasarıma özgü ayrıntı veya soru izi hedefleri) ve A→B→A oturum içi taslak geri dönüşü. Ayrıntı odak kontrolü programatik; gerçek klavye/ekran okuyucu deneyi değildir.

## Sınırlar

Taslaklar yalnız açık sayfanın belleğindedir. Yeniden yükleme, kalıcı tercihler, gerçek kurum kimliği/rol değişimi, yetki iptali, kaynak sürümünün sunucuda eskimesi ve gerçek kayıt/onay uygulanmadı ve sınanmadı. Gerçek veri, kullanıcı, görevli, API veya onay yok. Yardım ve itiraz metinleri kurgusal yerel açıklamalar; destek hizmeti değildir. Aynı iş kurallarının başka sunumlarda değişmediğini göstermek, anlayış veya fayda kanıtı değildir. R19 kullanıcı çalışması, R20 seçim ve makale sonuçları hâlâ açık.

## Ek tasarım kanıtı: NextDesign birleşik çalışma alanları

[Yerel önizleme ve tarayıcı kanıtı](evidence/nextdesign-workspaces/EVIDENCE.tr.md): 60 katalog girdisi, kırmızı örnek veri uyarıları, aynı vakada Sade/Ayrıntılı geçişi ve modül sınırları. Bulgular sentetik ve görsel/etkileşim tasarımına ilişkindir; etkinleştirme veya kullanıcı araştırması değildir.

## İnsan görüşü ve modül analizi

[17 turun karar izi, insan görüşü ve NextLife modül analizi](evidence/NEXTLIFE-MODULE-ANALYSIS.tr.md). Murat Delen üç bağımsız girişin aynı localhost denemesinde yer almasını seçti. Bu kayıt kullanıcı araştırması veya etkinleştirme onayı değildir.

[Üç giriş ve NextData: insan kararı ve 18 yerel tarayıcı kontrolü](evidence/THREE-ENTRY-NEXTDATA-TRIAL.tr.md). Yalnızca kurgusal verilerle denenmiştir.

## İnsan önerisi · bağımsız yeniden tasarım

[İnsan önerisi](evidence/HUMAN-PROPOSAL.tr.md) · [Tüm modüllerin analizleri](evidence/NEXTLIFE-ALL-MODULES-ANALYSIS.tr.md) · [Ortak yeniden tasarım görevi](evidence/REDESIGN-BRIEF.md) · [Çalışan başlangıç tasarımı](https://github.com/human-centered-computing/nextagora/blob/e94c4c7fc3165d7dd5fefbdd6f01c798a8ab58b2/NA-00000000001/protocols/r16-r20/r18/evidence/nextlife-module-analysis-chatgpt.zip).
