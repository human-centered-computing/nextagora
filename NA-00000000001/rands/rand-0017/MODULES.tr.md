# 17. tur · Modül ve çalışma yüzeyi alt işlevleri

49 menü girdisi ve menü dışı 11 katalog kartı, 60 bağımsız kurulum demek değildir. Bu dizin ayrıntılı ChatGPT katalog çalışmasının editoryal özetiyle başlar; dört değerlendirmeden çıkan ortak sınırlar [kanıt notunda](EVIDENCE.md) karşılaştırılmıştır. Alt işlevler ve devirler öneridir; kurulum, yetki veya birlikte çalışma kanıtı değildir.

Kaynak kapsamı: [sabit NextDesign menü kataloğu](https://github.com/human-centered-computing/nextdesign/blob/da7c4526e43ed3891dea825b5813ea6522e18d40/public/assets/module-catalog.json) ve [sabit NextRoadmap analiz dizini](https://github.com/human-centered-computing/nextroadmap/tree/f4dbb501a0d1ebcccabaea52ace1bbdae227fba1).

## Okuma biçimi

NextVoice Center/Response ayrı çalışma yüzeyleridir. NextOrg ve NextOrganization adları bağımsız iki kurulum olarak sayılmaz. NextLife-Framework, 60 kartın dışında ayrı mimari sözleşmedir.

## 1. NextLife

- **Önerilen alt işlevler:** Oturum–kurum seçimi; yetkili iş alanını açma; modül kesintisinde güvenli giriş.
- Kayıt/sınır: Çalışma alanı kabuğu NextLife ürününde; iş kayıtları kendi modüllerinde.
- NextDeveloper ilişkisi ve R17 devir kuralı: Oturum modüle yönlendirir; iş sahibi veya erişim hakkı çıkarmadan önce kurum ve rol uyuşmazlığında başlangıca döner. Başlıca temas: NextID, NextRole, NextDesign, NextConfig.

## 2. NextDesign

- **Önerilen alt işlevler:** Görünüm ve dil tercihi; sabit hak ve durum omurgası; geri alınabilir düzen.
- Kayıt/sınır: Görünüm ve bileşen sözleşmesi; vaka dosyası veya rol vermez.
- NextDeveloper ilişkisi ve R17 devir kuralı: Sade ve Ayrıntılı aynı vaka, revizyon ve itirazı koruyamazsa tasarım kabul edilmez; kullanıcı önceki görünüme dönebilir. Başlıca temas: NextLife, NextRole, NextView.

## 3. NextID

- **Önerilen alt işlevler:** Kimlik doğrulama; kurum bağlamı; oturum yenileme veya iptal.
- Kayıt/sınır: Kimlik bilgileri, oturum ve hesap referansları; kişinin tüm yaşam kayıtları değil.
- NextDeveloper ilişkisi ve R17 devir kuralı: Kimlik doğrulanamazsa vaka verisi açılmaz; anonim kanal izinliyse yeni bir yetki varsaymadan girişe dön. Başlıca temas: NextConfig; yetki politikası için NextRole.

## 4. NextRole

- **Önerilen alt işlevler:** Rol–eylem eşleme; kapsam ve revizyon kontrolü; izin reddi gerekçesi.
- Kayıt/sınır: Rol/izin ataması ve politika; kimlik NextID, kurumsal üyelik NextOrg.
- NextDeveloper ilişkisi ve R17 devir kuralı: Sunucu geçiş anındaki rolü doğrular; rol kaybında taslağı koru ama gönderimi durdur. Başlıca temas: NextID, NextOrg, uygulama uygulayıcıları.

## 5. NextOrg

- **Önerilen alt işlevler:** Birim dizini; sorumlu birim atama; devir düzeltilmesi.
- Kayıt/sınır: Kurumsal yapının alan kaydı; kimlik doğrulama veya tüm kişisel profil değil.
- NextDeveloper ilişkisi ve R17 devir kuralı: Yetkili birim bulunamazsa aktarım yapma; merkez sorumlusu doğru birimi belirlesin. Başlıca temas: NextID, NextRole, NextConfig.

## 6. NextPerson

- **Önerilen alt işlevler:** Profil ve hitap tercihi; kişinin kendi düzeltmesi; profil–yetki ayrımı.
- Kayıt/sınır: Kişi görünümü ve eşleme; eğitim/geri bildirim gibi asıl kayıt alan modülünde kalır.
- NextDeveloper ilişkisi ve R17 devir kuralı: Kişinin tercihleri ile kurum rolünü ayır; kişi eşleştirilemiyorsa vakayı başka kimliğe bağlama. Başlıca temas: NextID, NextRole, NextOrg, NextIntegration, gerekiyorsa NextCollect.

## 7. NextConfig

- **Önerilen alt işlevler:** Sürüm ve ortam kaydı; varsayılan ve kurum ayırımı; güvenli geri dönüş.
- Kayıt/sınır: Kurum yapılandırması; ürün kodu, bilginin asıl alan kaydı veya kimlik doğrulayıcı değil.
- NextDeveloper ilişkisi ve R17 devir kuralı: Yürürlükteki konfigürasyon değişirse riski yeniden değerlendir; önceki güvenli ayara dönülebilsin. Başlıca temas: NextSetup, NextID, ürünlerin sahibi.

## 8. NextLog

- **Önerilen alt işlevler:** Olay kimliği; asgarileştirilmiş kayıt; yetkili iz çıkarımı.
- Kayıt/sınır: Olayın kaydı; olayın doğru veya faydalı olduğunu doğrulamaz.
- NextDeveloper ilişkisi ve R17 devir kuralı: Olay izi teknik takibe gider; logda olay görülmesi insan faydası veya karar kanıtı değildir. Başlıca temas: NextID/NextRole, NextMonitor, NextAudit, kaynak modüller.

## 9. NextMonitor

- **Önerilen alt işlevler:** Sağlık ve bağımlılık ölçümü; kesinti uyarısı; toparlanma doğrulaması.
- Kayıt/sınır: Operasyon sinyali; kurulum ve modül yaşam döngüsü sahibi NextSetup.
- NextDeveloper ilişkisi ve R17 devir kuralı: Erişilemiyorsa alternatif kanal sun; sağlık normale dönse de insanın vakası otomatik kapanmaz. Başlıca temas: NextLog, NextSetup, ürün sağlık uçları.

## 10. NextStorage

- **Önerilen alt işlevler:** Nesne ve sürüm referansı; izne bağlı yükleme/okuma; geri alma.
- Kayıt/sınır: Dosya baytları; belgenin iş anlamı NextDocs, arşiv politikası NextArchive.
- NextDeveloper ilişkisi ve R17 devir kuralı: Yetkili kanıta süreli referans üret; erişim kalkarsa özet bile yeniden değerlendirilir. Başlıca temas: NextID, NextRole, NextConfig, kaynak modüller.

## 11. NextData

- **Önerilen alt işlevler:** Kaynak ve birim eşleme; kalite ve eksik değer işaretleme; asgari paylaşılabilir ölçüm.
- Kayıt/sınır: Veri tanımı/yönetişimi; alan kayıtları ve ham içerik kendini üreten sistemde.
- NextDeveloper ilişkisi ve R17 devir kuralı: Ölçümde kaynak, birim ve zaman aralığı uyuşmazsa NextResult’a doğrulanmış veri geçmez. Başlıca temas: NextEthics, NextStorage, NextIntegration, NextCollect.

## 12. NextArchive

- **Önerilen alt işlevler:** Saklama kararı; yetkili arşivden geri çağırma; itiraz koruması ve imha incelemesi.
- Kayıt/sınır: Arşiv yaşam döngüsü; aktif ürün kaydının sahibi değildir.
- NextDeveloper ilişkisi ve R17 devir kuralı: Saklama süresi dolduğunda prosedür işler; aktif itiraz gerekiyorsa hukuka uygun koruma kararı ayrı alınır. Başlıca temas: NextStorage, NextData, NextRole, NextAudit.

## 13. NextIntegration

- **Önerilen alt işlevler:** Alan ve kimlik eşleme; alıcı kabulü; tekrar ve hata kuyruğu.
- Kayıt/sınır: Bağlantı ve aktarım sözleşmesi; kaynak kaydını veya iş kararını sahiplenmez.
- NextDeveloper ilişkisi ve R17 devir kuralı: Alıcı aynı olay ve revizyonu kabul etmeden teslim kaydı düşme; çift işlem yerine idempotent tekrar. Başlıca temas: NextID, NextRole, NextConfig, kaynak ürünler, NextLog.

## 14. NextCollect

- **Önerilen alt işlevler:** İzinli toplama şablonu; kapsam ve amaç kontrolü; silme/düzeltme yönlendirmesi.
- Kayıt/sınır: Toplama işi ve alım izi; veri yönetişimi NextData, etki hükmü NextResult.
- NextDeveloper ilişkisi ve R17 devir kuralı: Toplu alım kapsamıyla bireysel talebi ayır; amaç değişirse toplama onayına dön. Başlıca temas: NextIntegration, NextData, NextStorage, NextRole.

## 15. NextSearch

- **Önerilen alt işlevler:** İzinli indeksleme; kaynak ve sürüm gösterme; yetki bitince sonucu kaldırma.
- Kayıt/sınır: Arama indeksi türetilmiştir; kayıt doğruluğu kaynak modüle aittir.
- NextDeveloper ilişkisi ve R17 devir kuralı: Arama sonucu yalnız bulunabilirliktir; kaynak sahibinde erişimi yeniden doğrula. Başlıca temas: NextRole, NextIntegration, NextData, kaynak modüller.

## 16. NextKnowledge

- **Önerilen alt işlevler:** Kavram ve kaynak ilişkilendirme; alternatif yorum kaydı; eskimiş bilgiye itiraz.
- Kayıt/sınır: Bilgi koleksiyonu ve açıklama; belge veya araştırma kanıtının sahibi değildir.
- NextDeveloper ilişkisi ve R17 devir kuralı: Terim veya önceki çözüm önerisi kaynak iziyle gelir; çelişkiyi vaka analizinde yeniden aç. Başlıca temas: NextDocs, NextSearch, NextData, gerekirse NextAI.

## 17. NextDocs

- **Önerilen alt işlevler:** Belge taslağı ve sürümü; inceleme ve erişim; kanıta bağlı güncelleme.
- Kayıt/sınır: Belgenin editoryal yaşam döngüsü; ham nesne NextStorage’da.
- NextDeveloper ilişkisi ve R17 devir kuralı: Belge revizyonu değiştiğinde ona dayanan onayı ve sonuç iddiasını yeniden incele. Başlıca temas: NextStorage, NextID, NextRole; gerekirse NextApproval.

## 18. NextForm

- **Önerilen alt işlevler:** Erişilebilir form ve önizleme; doğrulama ve taslak koruma; alternatif başvuru.
- Kayıt/sınır: Form şeması ve gönderim kaydı; başvurunun kurumsal hükmünü vermez.
- NextDeveloper ilişkisi ve R17 devir kuralı: İnsan alanı dolduramadıysa süreci durdurmadan alternatif kanal ver; form gönderimi proje değil. Başlıca temas: NextID/NextRole, NextData, NextFlow; amaç modülü.

## 19. NextMessage

- **Önerilen alt işlevler:** İleti ve konuşma; alıcı yetkisi ve teslim; düzeltme/saklama politikası.
- Kayıt/sınır: Konuşma ve mesaj; vaka görevi/kararı değildir.
- NextDeveloper ilişkisi ve R17 devir kuralı: İki yönlü yazışma içerik sahibinde kalır; teslim edilemezse insan için başka kanal öner. Başlıca temas: NextID, NextRole, NextNotify, ilgili modül.

## 20. NextNotify

- **Önerilen alt işlevler:** Kanal ve tercih seçimi; gönderi ve teslim durumları; kaçırılana alternatif.
- Kayıt/sınır: Bildirim kuyruğu ve teslim kanalı; karar veya iş içeriği değil.
- NextDeveloper ilişkisi ve R17 devir kuralı: İletildi, okundu ve işlem yapıldı ayrı; bildirim hatası süreci gizlice sonlandırmaz. Başlıca temas: NextMessage, NextRole, NextConfig, kaynak modüller.

## 21. NextView

- **Önerilen alt işlevler:** Vaka görünümü ve filtre; bağlama dönüş; görünüm ile izin ayrımı.
- Kayıt/sınır: Görselleştirme sunumu; ham veri ve ölçüm sahibi kaynak modüldür.
- NextDeveloper ilişkisi ve R17 devir kuralı: Gösterim filtresi içerik otoritesini değiştirmez; eksik görülen kayıt için kaynağa dön. Başlıca temas: NextDesign, NextData, NextRole, NextResult.

## 22. NextVoice

- **Önerilen alt işlevler:** Kişinin özgün sözü; bilgi/iş/ihtiyaç sınıflandırması; yanıt ve yeniden açma.
- Kayıt/sınır: Özgün geri bildirim, izleme ve yetkili takip; görev NextTask, proje NextProject, fayda ölçümü NextResult.
- NextDeveloper ilişkisi ve R17 devir kuralı: Kişinin sözü saklanır; bilgi, operasyon ya da yapısal ihtiyaç doğrulanmadan otomatik proje yok. Başlıca temas: NextVoiceCenter/Response, NextOrg, NextTask, NextProject, NextMessage, NextResult.

## 23. NextVoiceCenter

- **Önerilen alt işlevler:** Birim triyaj kuyruğu; gerekçeli atama veya devir; istisnaları yetkili insana çıkarma.
- Kayıt/sınır: NextVoice’un merkezi vaka çalışma alanı; ayrı ürün veya ana kayıt yaratmaz.
- NextDeveloper ilişkisi ve R17 devir kuralı: Birim ataması gerekçeli ve geri alınabilir; yetkisiz atama merkez sahibine geri döner. Başlıca temas: NextVoice, NextOrg, NextRole.

## 24. NextVoiceResponse

- **Önerilen alt işlevler:** Temsilci yanıtı; kişi düzeltmesi/geri çekmesi; bağımsız incelemeye yönlendirme.
- Kayıt/sınır: NextVoice’un temsilci çalışma alanı; özgün ifadeyi değiştirmez.
- NextDeveloper ilişkisi ve R17 devir kuralı: Yanıtı alan kişi düzeltebilir ve yeniden açabilir; personel kişi adına sonucu teyit edemez. Başlıca temas: NextVoiceCenter, NextMessage, NextTask, NextProject.

## 25. NextVote

- **Önerilen alt işlevler:** Soru ve seçenekler; katılımcı kapsamı; azınlık ve sonuç ayrımı.
- Kayıt/sınır: Oy/anket kaydı ve toplulaştırma; kuralın bağlayıcılığı ayrı yetkide.
- NextDeveloper ilişkisi ve R17 devir kuralı: Görüş dağılımı analiz için sinyal; azınlık itirazı veya bireysel hak çoğunluk oyuyla kapanmaz. Başlıca temas: NextID, NextRole, NextData, NextResult.

## 26. NextSupport

- **Önerilen alt işlevler:** Ürün kullanımı yardımı; teknik sorunu tekrar üretme ve izleme; kurumsal ihtiyacı ayrı bağlama.
- Kayıt/sınır: Yazılım destek kaydı; genel kurumsal ihtiyaç girişi NextVoice’dur.
- NextDeveloper ilişkisi ve R17 devir kuralı: Uygulama hatasını teknik biletle takip et; ihtiyaç sürüyorsa kullanıcı izniyle NextVoice bağlantısı oluştur. Başlıca temas: NextLife, NextMessage, NextRole; erişim varsa NextAI; yapısal durumda NextVoice/NextDeveloper.

## 27. NextDeveloper

- **Önerilen alt işlevler:** Sorunu ve varsayımları ayırma; yazılımsız/kanıt/yazılım denemeleri; gerekçeli seçenek devri.
- Kayıt/sınır: Çözüm keşfi, deneme ve teslim hazırlığı; kanonik analiz NextRoadmap, yürütme NextProject, kod NextCode.
- NextDeveloper ilişkisi ve R17 devir kuralı: Alternatifleri kanıtla dener; tekrarlı sistemik ihtiyaç için kanonik analiz önerisini NextRoadmap’e iletir, süreli acil yardımı bekletmez. Başlıca temas: NextAI, NextRoadmap, NextAgora gerektiğinde, NextProject, NextCode, NextHuman/NextAudit, NextResult.

## 28. NextRoadmap

- **Önerilen alt işlevler:** Kanonik problem ve kabul ölçütü; varsayım/karşı kanıt sürümleme; planı yeniden açma.
- Kayıt/sınır: Projeye ait tek yetkili analiz dizini; çalışma zamanı iş motoru değildir.
- NextDeveloper ilişkisi ve R17 devir kuralı: Kanonik analizde gerekçe ve karşı kanıt ilişkilendirilir; değişiklik uygulamayı etkilerse eski onaya dayanma. Başlıca temas: NextDeveloper Analyst, NextAgora, NextProject, NextResult.

## 29. NextAgora

- **Önerilen alt işlevler:** Kaynaklı tartışma; alternatif ve çekince; yetkili analize bağlayıcı olmayan devir.
- Kayıt/sınır: Tartışma/tur kaydı; nihai operasyon kararı veya saha kanıtı değil.
- NextDeveloper ilişkisi ve R17 devir kuralı: Görüş ayrılığı kamuya güvenli özetle tartışılır; çıktı bağlayıcı izin değil, analize dönen öneridir. Başlıca temas: NextRoadmap, NextEthics, NextArticle, gerektiğinde NextCouncil.

## 30. NextProject

- **Önerilen alt işlevler:** Sorumlu, kapsam ve aşama; teslim ve geri dönüş planı; yetkili revizyon değişikliği.
- Kayıt/sınır: Proje yaşam döngüsü ve aşama; teknik deneme NextDeveloper, insandaki sonuç NextResult.
- NextDeveloper ilişkisi ve R17 devir kuralı: Yalnız yetkilendirilmiş kapsamı yürüt; etki ölçülmediyse tamamlanan teslimi vaka kapanışı yapma. Başlıca temas: NextTask, NextApproval, NextRoadmap, NextDeveloper, NextResult.

## 31. NextTask

- **Önerilen alt işlevler:** Süreli iş ve sorumlu; kabul kontrolü; tekrar açma veya eskalasyon.
- Kayıt/sınır: Görev ve takip kaydı; kararın kime ait olduğunu kaynaktan devralır.
- NextDeveloper ilişkisi ve R17 devir kuralı: Sorumlu ve kabul ölçütü olan kısa işi yürüt; tekil görevden proje yetkisi doğmaz. Başlıca temas: NextVoice, NextProject, NextFlow, NextNotify, NextRole.

## 32. NextCode

- **Önerilen alt işlevler:** Kod/depo ve barındırma; değişiklik incelemesi; geri dönebilir sürüm.
- Kayıt/sınır: Kaynak kod/teslim izi ve yerel Git işlemi; kurum yapılandırması ve Gates ayrı.
- NextDeveloper ilişkisi ve R17 devir kuralı: Sürüm/inceleme/barındırma kaydı; kod gerekli değilse hiç açma, üretim izni yoksa adayda kal. Başlıca temas: NextDeveloper, NextProject, NextID/Role, NextDevOps, Git sağlayıcıları.

## 33. NextResult

- **Önerilen alt işlevler:** Başlangıç ve hedef; insanın sonucu ve disconfirming ölçüm; başarısızlığı vakaya geri verme.
- Kayıt/sınır: İnsan faydası değerlendirme kaydı ve kapsamı; görev kapanışı değil.
- NextDeveloper ilişkisi ve R17 devir kuralı: Önce başlangıç ve erişim ölçütü; işe yaramadığında vaka yeni revizyonla açılır ve olumsuz bulgu kaybolmaz. Başlıca temas: NextVoice, NextVote, NextProject, NextAudit; özet için NextReport.

## 34. NextFlow

- **Önerilen alt işlevler:** Olay ve koşul; güvenli bekletme; tekrar ve insan onayı kapısı.
- Kayıt/sınır: Süreç örneğinin yürütüm durumu; görev/karar sahipliği kaynak modülde.
- NextDeveloper ilişkisi ve R17 devir kuralı: El sıkışmalarını ve süreleri işlet; yetkisiz geçişte dur, insan kararı gereken adımı otomatik geçme. Başlıca temas: NextIntegration, NextApproval, NextTask, NextLog.

## 35. NextApproval

- **Önerilen alt işlevler:** İnceleme ve karar sahibi; exact revizyona gerekçeli onay; iptal ve yeniden onay.
- Kayıt/sınır: Onay kaydı; kararı veren kişi veya yetki politikasının sahibi değil.
- NextDeveloper ilişkisi ve R17 devir kuralı: Karar vereni ve exact revizyonu bağla; değişen kapsam ya da çekilen izin altında yeniden onay iste. Başlıca temas: NextID/NextRole, NextCouncil/NextEthics gerektiğinde, NextLog.

## 36. NextAudit

- **Önerilen alt işlevler:** Örnekleme ve kapsam; bağımsız karar izi; bulgu iadesi ve takip.
- Kayıt/sınır: Denetim bulgusu ve kontrol izi; ham alan kayıtlarını yönetmez.
- NextDeveloper ilişkisi ve R17 devir kuralı: Bağımsız örnek üzerinden karar izini kontrol et; sistemsel bulguyu sahibine iade et, vakayı elinden alma. Başlıca temas: NextLog, NextEvidence, NextLedger, NextRole; NextResult ile sonuç doğrulama.

## 37. NextLedger

- **Önerilen alt işlevler:** Özet taahhüdü; doğrulama kaydı; kişisel içerik dışlama.
- Kayıt/sınır: Paylaşılan bütünlük izi; asıl belge ve katkı değeri kaynak modülde.
- NextDeveloper ilişkisi ve R17 devir kuralı: Gerekli ise yalnız ispat özeti/bağ kaydet; kişisel içerik veya hatalı karar zincirle meşru olmaz. Başlıca temas: NextContribution, NextApproval, NextAudit, NextRole.

## 38. NextContribution

- **Önerilen alt işlevler:** Katkı beyanı; atıf ve rıza; geri çekme ve itiraz.
- Kayıt/sınır: Katkı ve görünürlük geçmişi; işin veya insanın değeri hakkında otomatik hüküm değil.
- NextDeveloper ilişkisi ve R17 devir kuralı: Kişi kendi katkısını doğrular; görünürlüğü değiştirmek katkının etkinlik veya mülkiyet kanıtı değildir. Başlıca temas: NextID, NextRole, NextAudit, NextLedger ve proje kaynağı.

## 39. NextReport

- **Önerilen alt işlevler:** Kaynaklı rapor; plan/uygulama/etki ayrımı; gizlilik kontrollü dağıtım.
- Kayıt/sınır: Rapor yayın kaydı; ölçüm ve kaynak veri sahibini ikame etmez.
- NextDeveloper ilişkisi ve R17 devir kuralı: Teslim, etki, belirsizlik ayrı raporlanır; tarafsız veri yetkisiz dış paylaşılmaz. Başlıca temas: NextResult, NextData, NextAudit, NextRole.

## 40. NextAI

- **Önerilen alt işlevler:** İzinli özet ve soru; alternatif ve belirsizlik; insanın düzenleme veya reddi.
- Kayıt/sınır: Model yönlendirme ve çalışma durumu; iş/proje/etik kararının sahibi değildir.
- NextDeveloper ilişkisi ve R17 devir kuralı: AI taslağı kaynaklı ve düzenlenebilir; kişi reddedebilir, hata varsa işlem kararı insan incelemesine geri döner. Başlıca temas: NextShield, NextID/Role, NextConfig ve çağıran modüller.

## 41. NextShield

- **Önerilen alt işlevler:** Veri sınıfı ve maskeleme; korunan çıkışı durdurma; onaylı bağlamla geri eşleme.
- Kayıt/sınır: Filtre ve eşleme işlem sınırı; kişisel veri deposu veya AI sağlayıcısı değil.
- NextDeveloper ilişkisi ve R17 devir kuralı: Veri sınıfı ve koruma sağlanmıyorsa korunan istek çıkmaz; maskeleme aktarım yetkisi vermez. Başlıca temas: NextAI, NextRole, NextData, NextEthics.

## 42. NextHuman

- **Önerilen alt işlevler:** İnsan etkisi incelemesi; kimin yük taşıdığını sorma; tekrar inceleme.
- Kayıt/sınır: İnsan merkezli kontrol ve değerlendirme izi; model çalıştırmaz veya onay vermez.
- NextDeveloper ilişkisi ve R17 devir kuralı: İnsan etkisi ve itiraz erişimini incele; yetkili proje yürütümü veya model önerisi yerine geçmez. Başlıca temas: NextHumanAI, NextEthics, NextAudit, NextResult, NextCouncil.

## 43. NextCouncil

- **Önerilen alt işlevler:** Yetkili ve bağımsız itiraz; çekilme/çıkar çatışması; gerekçeli karar.
- Kayıt/sınır: Kurul değerlendirmesi ve yetkisi; teknik imza/approval primitive ayrı.
- NextDeveloper ilişkisi ve R17 devir kuralı: Çıkar çatışması veya hak uyuşmazlığında gerekçeli insan kararı; başvuru ve bağımsız itiraz kanalları ayrı. Başlıca temas: NextApproval, NextEthics, NextRole, NextAgora, NextAudit.

## 44. NextEthics

- **Önerilen alt işlevler:** Etik ilke ve yürürlük izi; istisna sorusu; taban korumayı zayıflatmama.
- Kayıt/sınır: Etik vaka ve karar bağlantısı; resmi karar yetkili insanda/kurulda.
- NextDeveloper ilişkisi ve R17 devir kuralı: Belirsiz normu açık etik soruya çevir; yürürlüğe bağlanmadan özel vaka iznini aşma. Başlıca temas: NextCouncil, NextApproval, NextData, NextShield, NextAudit.

## 45. NextSecurity

- **Önerilen alt işlevler:** Savunma riski kaydı; yetkili düzeltme ve tedbir; artık riski izleme.
- Kayıt/sınır: Güvenlik değerlendirme kaydı; gerçek üretim sisteminde işlem yetkisi vermez.
- NextDeveloper ilişkisi ve R17 devir kuralı: Savunma bulgusu izinli sorumluya gider; risk kabulü güvenliğin veya kullanıcı faydasının kanıtı değildir. Başlıca temas: NextArchitecture, NextDevOps, NextAudit, NextLog ve ürün ekibi.

## 46. NextArchitecture

- **Önerilen alt işlevler:** Bağımlılık ve seçenek; uyumluluk kararı; güvenli değişim planı.
- Kayıt/sınır: Mimari karar/kontrat; ürün kodu ve onaylar ilgili sahiplerde.
- NextDeveloper ilişkisi ve R17 devir kuralı: Çözüm ölçek veya bağımlılık sınırını aşıyorsa seçenek kaydı döner; mimari çizim çalışma izni değildir. Başlıca temas: NextRoadmap, NextDeveloper, NextSecurity, NextIntegration.

## 47. NextDevOps

- **Önerilen alt işlevler:** Ortam ve dağıtım kontrolü; sürüm geri dönüşü; işletim kanıtı.
- Kayıt/sınır: İşletim değişikliği izi; kod ve proje sahipliğini devralmaz.
- NextDeveloper ilişkisi ve R17 devir kuralı: Geri dönüşü sürümle bağla; işletim sinyali düzelmiyorsa güvenli duruma dön, kişi etkisini NextResult’a bırak. Başlıca temas: NextCode, NextSetup, NextMonitor, NextConfig, NextSecurity.

## 48. NextOpenSource

- **Önerilen alt işlevler:** Bileşen/lisans incelemesi; kaynak ve sürüm bağı; alternatif veya uyarlama kararı.
- Kayıt/sınır: Upstream araştırma/uyarlama kaydı; kararı ve ürün sürümünü tek başına sahiplenmez.
- NextDeveloper ilişkisi ve R17 devir kuralı: Mevcut bileşen sürdürülebilirlik/lisans incelemesinden geçmezse uyarlama ya da yazılımsız seçeneklere dön. Başlıca temas: NextRoadmap, NextArchitecture, NextDeveloper, ürün ve hukuk/etik.

## 49. NextHumanCenteredTransformationArchitect

- **Önerilen alt işlevler:** İnsan ihtiyacını çerçeveleme; alternatifleri kolaylaştırma; insan faydasını sorgulama.
- Kayıt/sınır: Uzmanlık analizi ve yöntem; bağlayıcı yetki, lisanslı mesleki statü ya da kişisel profil değil.
- NextDeveloper ilişkisi ve R17 devir kuralı: Bu bir insan rolü: seçenekler ve kişi etkisini birlikte değerlendirir; otomatik imtiyaz/ayrı veri kaydı yaratmaz. Başlıca temas: NextVoice, NextRoadmap, NextDeveloper, NextProject, NextResult.

## 50. NextAPI

- **Önerilen alt işlevler:** API sözleşmesi; sentetik örnek ve hata gösterimi; servis sahibine iade.
- Kayıt/sınır: API dokümantasyonu ve test kataloğu; alan verisi alan modülünde.
- NextDeveloper ilişkisi ve R17 devir kuralı: Sözleşme testi yanlışsa sağlayıcıya dön; örnek veriyle doğrulama gerçek iş kaydı veya açma yetkisi değil. Başlıca temas: NextIntegration, NextRole, ilgili API sahipleri.

## 51. NextArticle

- **Önerilen alt işlevler:** Makale ve sürüm kaydı; kanıta bağlı inceleme; insan onaylı yayın.
- Kayıt/sınır: Makale, inceleme ve yayın sürümü; ham veri veya kurul yetkisi değil.
- NextDeveloper ilişkisi ve R17 devir kuralı: Araştırma iddiası kanıta ve sürüme bağlanır; insan inceleme/yayın ayrımı yoksa taslaklaşır. Başlıca temas: NextAgora, NextRoadmap, NextCouncil, NextApproval, NextEvidence.

## 52. NextSetup

- **Önerilen alt işlevler:** Kurulum envanteri; pinli plan ve sağlık kontrolü; geri alma.
- Kayıt/sınır: Kurulum görevi ve yaşam döngüsü; kurum ayarı NextConfig, gözlem NextMonitor.
- NextDeveloper ilişkisi ve R17 devir kuralı: Kurulum onayı, pin ve geri dönüş planı olmadan modül açma; yeşil durum iş yetkisi vermez. Başlıca temas: NextCatalog, NextConfig, NextID, NextMonitor, bağımlı ürünler.

## 53. NextCatalog

- **Önerilen alt işlevler:** Yetenek/ürün dizini; sahip ve bağımlılık; eski kaydı devreden çıkarma.
- Kayıt/sınır: Kurulum referansı; NextDesign menü kataloğu veya gerçek servis durumu değil.
- NextDeveloper ilişkisi ve R17 devir kuralı: Bulunan ürün, yetkili kaynağa bağlanır; mükerrer tanımı menü çoğaltmadan eşleştir. Başlıca temas: NextSetup, NextConfig, ürün sahibi.

## 54. NextEvidence

- **Önerilen alt işlevler:** Kanıt kimliği ve revizyon; bulgu/plan/referans ayrımı; kısıtlı paylaşım.
- Kayıt/sınır: Kanıt kaydı refs/erişim; ham kaynak gerekli olduğunda sahibinde.
- NextDeveloper ilişkisi ve R17 devir kuralı: Kanıt ve planı ayır; dayanaksız iddia yeniden analize döner, ham içerik herkese açılmaz. Başlıca temas: NextAudit, NextResult, NextRoadmap/NextAgora, NextRole.

## 55. NextVision

- **Önerilen alt işlevler:** Görüntü alımı ve kalite; belirsiz bulgu çıkarımı; insan doğrulaması.
- Kayıt/sınır: Görsel işleme ürün ve deney kayıtları; NextView gösterim, NextResult insan etkisi.
- NextDeveloper ilişkisi ve R17 devir kuralı: Görüntüden gelen bulguyu belirsizlik ve kaynağıyla işaretle; kişi üzerinde otomatik karar verme. Başlıca temas: NextData, NextRole, NextStorage, NextSecurity; gerektiğinde NextCollect.

## 56. NextTeach

- **Önerilen alt işlevler:** Kişiye uygun konu; örnek ve alıştırma; öğrendiğini ayrı teyit.
- Kayıt/sınır: Eğitim içeriği ve öğrenme yöntemi; resmi yetkinlik/başarı kaydı değil.
- NextDeveloper ilişkisi ve R17 devir kuralı: Kişiye öğrenme desteği teklif et; erişilebilir yardım ve itiraz için bunu önkoşul yapma. Başlıca temas: Yetkili kaynak, gönüllü kullanıcı; NextAI ancak izinli yöntemle.

## 57. NextCity

- **Önerilen alt işlevler:** Kentsel ihtiyaç yönlendirmesi; yetkili kurum kapsamı; sonucu yurttaşa bildirme.
- Kayıt/sınır: Alan projesinin kanonik analizi, NextRoadmap; kurumsal operasyon sahibi değildir.
- NextDeveloper ilişkisi ve R17 devir kuralı: Kent alanında yetkili kurum ve rıza yoksa pilot öneride kalır; yurttaş şikâyetini rastgele yayma. Başlıca temas: NextAgora, NextVoice, NextRoadmap, NextProject, NextResult.

## 58. NextHumanAI

- **Önerilen alt işlevler:** İnsan incelemesine model ön işlemi; dayanak ve belirsizlik; makine kararı yasağı.
- Kayıt/sınır: AI destek raporu; NextHuman çerçevesi, karar yetkisi insanda.
- NextDeveloper ilişkisi ve R17 devir kuralı: Yapay zekâ destekli insan değerlendirmesini öneri tut; NextHuman veya yetkili insan yerine imza atmaz. Başlıca temas: NextAI altyapısı, NextHuman, NextAudit, NextEthics.

## 59. NextLawyer

- **Önerilen alt işlevler:** Uzman hukuk incelemesi için yönlendirme; kapsam ve insan denetimi; uygulanabilirliği teyit.
- Kayıt/sınır: Yasal analiz notu; resmi işlem ve profesyonel karar değildir.
- NextDeveloper ilişkisi ve R17 devir kuralı: Hukuki yönlendirme insan uzmana gider; model önerisi hukuki yetki veya karar oluşturmaz. Başlıca temas: NextEthics, NextRoadmap, yetkili insan uzmanı.

## 60. NextLifeCoin

- **Önerilen alt işlevler:** Sembolik takdir ve rıza; itiraz ve görünürlük; ödeme veya yetki olmadığını işaretleme.
- Kayıt/sınır: Pilot kavram; asıl katkı NextContribution, makbuz NextLedger.
- NextDeveloper ilişkisi ve R17 devir kuralı: Sembolik tanıma değerlendirmeye bağlı; gerçek ekonomik ödeme/transfer veya katkıyı saatle ölçme anlamı yükleme. Başlıca temas: NextContribution, NextLedger, NextEthics.
