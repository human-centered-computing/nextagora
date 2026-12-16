# R15 · Aynı vaka için iki kişiselleştirilebilir görünüm

[Tur dizini](../../README.md)

- **Konu:** Sade ve Ayrıntılı görünümlerin aynı vaka, kanıt ve itiraz güvencelerini koruması; taslağın görünüm ve vaka geçişlerinde doğru yere bağlı kalması.
- **Güçlü yan:** [Yerel Chrome önizlemesi](http://localhost:8796/r15-personalize/) üzerinden üç sentetik vaka iki görünümde kontrol edildi. Radyo grubunda sağ ok tuşu Sade’den Ayrıntılı’ya geçti. Erişim ve itiraz bilgileri, bağlantı ve KURS-08/r01 kanıt sürümü korundu. Görünüm değiştirilince taslak kaldı; farklı vaka bağımsızdı ve önceki vakaya dönünce o vakanın kendi taslağı ile önizlemesi geri geldi.
- **Zayıf yan / sınır:** Koruma yalnız açık sayfadaki duruma aittir; kalıcı tercih veya sayfa yenilemesinden sonra veri geri yükleme doğrulanmadı. Test gerçek kullanıcı, gerçek veri, API üzerinden değişiklik veya gerçek onay içermedi. Bu sonuç kullanıcı deneyimi araştırması veya insan faydası kanıtı değildir.
- **Karar / çalışma yönü:** İki görünümü aynı proje durumunu değiştirmeyen yerel adaylar olarak sürdür. R14 model tasarımı çalışması ayrıdır ve devam ediyor.
- **Kanıt türü ve kayıt:** Chrome’da sentetik yerel arayüz kontrolü (üç vaka × iki görünüm); GitHub tartışma kaydı bu sonucun özetidir, ham kanıt veya canlı sisteme gönderi değildir. Yerel bağlantı yalnız önizlemenin çalıştığı bilgisayarda açılır.
- **Sonraki soru:** Kullanıcı tercihleri kalıcı hale getirilecekse, yeni yetki oluşturmadan kişiye ve doğru kuruma nasıl bağlanır; sayfa yenileme sonrası vaka taslakları birbirinden ayrı kalır mı?
