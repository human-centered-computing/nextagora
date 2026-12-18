# NextLife Module Analysis · tüm modüllerin analiz raporu

> **Tarihsel kayıt.** [Sabit kaynak](https://github.com/human-centered-computing/nextagora/blob/e94c4c7fc3165d7dd5fefbdd6f01c798a8ab58b2/NA-00000000001/protocols/r16-r20/r18/evidence/NEXTLIFE-ALL-MODULES-ANALYSIS.tr.md). İçerdiği durum ifadeleri kaynak revizyonuna aittir; güncel uygulama, insan onayı veya bilimsel yayın durumunu göstermez.

**İnsan önerisi ve analiz:** Murat Delen. **Teknik derleme ve doğrulama:** ChatGPT (HumanAI).

**Tarih:** 17 Aralık 2026. **Kapsam:** 66 tasarım görünümü, 266 yönlü tasarım bağlantısı. Bu sayı çalışan servis sayısı değildir. NextVoiceCenter / NextVoiceResponse gibi alt yüzeyler ayrı Docker servisi sayılmaz. NextCall kaynak seçicisinde kişisel olmayan kurgusal veri örneği olarak bulunur; 66 görünüm içinde ayrı modül ekranı veya çalışan hizmet kanıtı yoktur.

## Ortak kararlar
- NextLife çekirdektir. NextDesign görünümü ve kişiselleştirmeyi yönetir; analiz kaydı NextRoadmap’te tutulur.
- NextVoice ihtiyaç ve geri bildirim, NextSupport uygulama yardımı, NextProject proje önerisi için ayrı girişlerdir. NextVoice’taki öğrenci sözü hata nedeni veya proje kararı sayılmaz.
- NextCollect izinli API akışını belirli aralıklarla alır; veri kataloğu ve kalite NextData’da, görselleştirme NextView’dadır.
- İzinli ve kişisel olmayan kaynak örnekleri NextData üzerinden seçilir. Kişisel veri özel izne tabidir.
- Tek kişi kararı NextApproval’da, yetkili topluluğun bağlayıcı kararı NextVote’tadır; anket onay değildir. NextHumanAI öneri sunar, insan adına karar vermez.

## Doğrulama sınırı
7 otomatik tasarım testi geçti; testler 66 görünümü ve 266 yönlü tasarım ilişkisini kapsar. Aynı kurgusal vakaya ilişkin Sade / Ayrıntılı tarayıcı kanıtı ayrıdır. Gerçek servis entegrasyonu, canlı veri yazımı, modül etkinliği ve insan faydası bu raporla doğrulanmadı.

## Modüller

### NextLife · Çekirdek

Yetkili modülleri tek çalışma alanında açar; iş kayıtları kendi modüllerinde kalır.

- **İşlevler:** Oturum–kurum seçimi; yetkili iş alanını açma; modül kesintisinde güvenli giriş.
- **Sorumluluk sınırı:** Çalışma alanı kabuğu NextLife ürününde; iş kayıtları kendi modüllerinde.
- **Sonraki adım ve devir:** Oturum modüle yönlendirir; iş sahibi veya erişim hakkı çıkarmadan önce kurum ve rol uyuşmazlığında başlangıca döner.
- **Giden / gelen bağlantılar:** NextID, NextRole, NextDesign, NextConfig / NextDesign, NextSupport, NextLife-Framework.
- **Kabul ölçütü:** Farklı kurum oturumuyla açıldığında yalnız yetkili alanlar listelensin; servis kesildiğinde alternatif giriş görünsün, vaka kaybolmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextDesign · Kişiselleştirilebilir tasarım

Çalışma alanının dilini, görünümünü ve düzenini kişiselleştirir; yetkileri değiştirmez.

- **İşlevler:** Görünüm ve dil tercihi; sabit hak ve durum omurgası; geri alınabilir düzen.
- **Sorumluluk sınırı:** Görünüm ve bileşen sözleşmesi; vaka dosyası veya rol vermez.
- **Sonraki adım ve devir:** Sade ve Ayrıntılı aynı vaka, revizyon ve itirazı koruyamazsa tasarım kabul edilmez; kullanıcı önceki görünüme dönebilir.
- **Giden / gelen bağlantılar:** NextLife, NextRole, NextView / NextLife, NextView.
- **Kabul ölçütü:** Sade/Ayrıntılı, dil ve kenar tercihi değişince vaka, revizyon, rol ve itiraz aynı kalsın; klavye odağı geri dönsün.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextID · Çok hesap, tek giriş

Tek girişle yetkili hesaplar arasında geçişi ve oturumu yönetir.

- **İşlevler:** Kimlik doğrulama; kurum bağlamı; oturum yenileme veya iptal.
- **Sorumluluk sınırı:** Kimlik bilgileri, oturum ve hesap referansları; kişinin tüm yaşam kayıtları değil.
- **Sonraki adım ve devir:** Kimlik doğrulanamazsa vaka verisi açılmaz; anonim kanal izinliyse yeni bir yetki varsaymadan girişe dön.
- **Giden / gelen bağlantılar:** NextConfig, NextRole / NextLife, NextRole, NextOrg, NextPerson, NextConfig, NextLog, NextStorage, NextIntegration, NextDocs, NextForm, NextMessage, NextVote, NextCode, NextApproval, NextContribution, NextAI, NextSetup.
- **Kabul ölçütü:** Oturum iptali ve kurum değişiminden sonra eski oturumla korunan kayıt okunamasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextRole · Rol ve yetki yönetimi

Kimin, hangi kurumda, hangi işlemi yapabileceğini belirler.

- **İşlevler:** Rol–eylem eşleme; kapsam ve revizyon kontrolü; izin reddi gerekçesi.
- **Sorumluluk sınırı:** Rol/izin ataması ve politika; kimlik NextID, kurumsal üyelik NextOrg.
- **Sonraki adım ve devir:** Sunucu geçiş anındaki rolü doğrular; rol kaybında taslağı koru ama gönderimi durdur.
- **Giden / gelen bağlantılar:** NextID, NextOrg, NextAI / NextLife, NextDesign, NextID, NextOrg, NextPerson, NextLog, NextStorage, NextArchive, NextIntegration, NextCollect, NextSearch, NextDocs, NextForm, NextMessage, NextNotify, NextView, NextVoiceCenter, NextVote, NextSupport, NextTask, NextCode, NextApproval, NextAudit, NextLedger, NextContribution, NextReport, NextAI, NextShield, NextCouncil, NextAPI, NextEvidence, NextVision, NextGeo.
- **Kabul ölçütü:** İzin kaldırıldığında eski ekrandan gönderim reddedilsin; kişisel taslak korunup ret gerekçesi gösterilsin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextOrg · Kurum ve birim yönetimi

Kurumun birimlerini listeler ve işi doğru sorumlu birime yönlendirir.

- **İşlevler:** Birim dizini; sorumlu birim atama; devir düzeltilmesi.
- **Sorumluluk sınırı:** Kurumsal yapının alan kaydı; kimlik doğrulama veya tüm kişisel profil değil.
- **Sonraki adım ve devir:** Yetkili birim bulunamazsa aktarım yapma; merkez sorumlusu doğru birimi belirlesin.
- **Giden / gelen bağlantılar:** NextID, NextRole, NextConfig / NextRole, NextPerson, NextVoice, NextVoiceCenter.
- **Kabul ölçütü:** Yetkili birim bulunamadığında devir gerçekleşmesin; düzeltmeden sonra gönderen ve alıcı aynı devir kimliğini görsün.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextPerson · Kişisel profil ve tercihler

Kişinin profilini ve tercihlerini yönetir; erişim yetkisi vermez.

- **İşlevler:** Profil ve hitap tercihi; kişinin kendi düzeltmesi; profil–yetki ayrımı.
- **Sorumluluk sınırı:** Kişi görünümü ve eşleme; eğitim/geri bildirim gibi asıl kayıt alan modülünde kalır.
- **Sonraki adım ve devir:** Kişinin tercihleri ile kurum rolünü ayır; kişi eşleştirilemiyorsa vakayı başka kimliğe bağlama.
- **Giden / gelen bağlantılar:** NextID, NextRole, NextOrg, NextIntegration, NextCollect / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Kişi profilini düzeltebilsin; değişiklik rol yetkisi vermesin ve yanlış kişinin kaydına yansımasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextConfig · Ayar ve sürüm yönetimi

Kurum ve ortam ayarlarını sürümler, gerektiğinde önceki ayara dönmeyi sağlar.

- **İşlevler:** Sürüm ve ortam kaydı; varsayılan ve kurum ayırımı; güvenli geri dönüş.
- **Sorumluluk sınırı:** Kurum yapılandırması; ürün kodu, bilginin asıl alan kaydı veya kimlik doğrulayıcı değil.
- **Sonraki adım ve devir:** Yürürlükteki konfigürasyon değişirse riski yeniden değerlendir; önceki güvenli ayara dönülebilsin.
- **Giden / gelen bağlantılar:** NextSetup, NextID / NextLife, NextID, NextOrg, NextStorage, NextIntegration, NextNotify, NextAI, NextDevOps, NextSetup, NextCatalog.
- **Kabul ölçütü:** Hatalı ayar sürümü yalıtılmış ortamda geri alınsın; A kurumunun ayarı B kurumunu değiştirmesin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextLog · İşlem kayıtları

İşlemlerin ne zaman ve hangi yetkiyle yapıldığını denetim için kaydeder.

- **İşlevler:** Olay kimliği; asgarileştirilmiş kayıt; yetkili iz çıkarımı.
- **Sorumluluk sınırı:** Olayın kaydı; olayın doğru veya faydalı olduğunu doğrulamaz.
- **Sonraki adım ve devir:** Olay izi teknik takibe gider; logda olay görülmesi insan faydası veya karar kanıtı değildir.
- **Giden / gelen bağlantılar:** NextID, NextRole, NextMonitor, NextAudit / NextMonitor, NextIntegration, NextFlow, NextApproval, NextAudit, NextSecurity.
- **Kabul ölçütü:** Kaynak olay ile log kimliği eşleşsin; hassas metin loga düşmesin ve log tek başına vaka kapatmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextMonitor · Servis sağlığı ve izleme

Servislerin sağlığını, bağımlılıklarını ve kesinti sonrası toparlanmasını izler.

- **İşlevler:** Sağlık ve bağımlılık ölçümü; kesinti uyarısı; toparlanma doğrulaması.
- **Sorumluluk sınırı:** Operasyon sinyali; kurulum ve modül yaşam döngüsü sahibi NextSetup.
- **Sonraki adım ve devir:** Erişilemiyorsa alternatif kanal sun; sağlık normale dönse de insanın vakası otomatik kapanmaz.
- **Giden / gelen bağlantılar:** NextLog, NextSetup / NextLog, NextDevOps, NextSetup.
- **Kabul ölçütü:** Kesilen servis, çalışan katalog kartından ayrışsın; servis dönse de açık vakalar otomatik kapanmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextStorage · Dosya saklama ve erişim

Dosyaları sürümleriyle saklar ve yalnızca yetkili erişime açar.

- **İşlevler:** Nesne ve sürüm referansı; izne bağlı yükleme/okuma; geri alma.
- **Sorumluluk sınırı:** Dosya baytları; belgenin iş anlamı NextDocs, arşiv politikası NextArchive.
- **Sonraki adım ve devir:** Yetkili kanıta süreli referans üret; erişim kalkarsa özet bile yeniden değerlendirilir.
- **Giden / gelen bağlantılar:** NextID, NextRole, NextConfig / NextData, NextArchive, NextCollect, NextDocs, NextVision.
- **Kabul ölçütü:** Yetkili dosyayı yeniden başlatma sonrası aynı özetle indirsin; yetkisiz erişim ve karantinadaki dosya engellensin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextData · Veri kaynakları ve kalite

Verinin kaynağını, birimini ve kalitesini kaydeder; paylaşılabilecek veriyi ayırır.

- **İşlevler:** Kaynak ve birim eşleme; kalite ve eksik değer işaretleme; asgari paylaşılabilir ölçüm.
- **Sorumluluk sınırı:** Veri tanımı/yönetişimi; alan kayıtları ve ham içerik kendini üreten sistemde.
- **Sonraki adım ve devir:** Ölçümde kaynak, birim ve zaman aralığı uyuşmazsa NextResult’a doğrulanmış veri geçmez.
- **Giden / gelen bağlantılar:** NextEthics, NextStorage, NextIntegration, NextCollect, NextEvidence / NextArchive, NextCollect, NextSearch, NextKnowledge, NextForm, NextView, NextVote, NextReport, NextShield, NextEthics, NextVision, NextAgro, NextEnergy, NextGeo, NextIoT, NextWater.
- **Kabul ölçütü:** Kullanım izni geri çekilen veri kümesi arama ve yeni dışa aktarımlardan düşsün; kaynağın sürümü görünür kalsın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextArchive · Arşiv ve saklama süreleri

Kayıtların ne kadar saklanacağını ve nasıl geri çağrılacağını yönetir.

- **İşlevler:** Saklama kararı; yetkili arşivden geri çağırma; itiraz koruması ve imha incelemesi.
- **Sorumluluk sınırı:** Arşiv yaşam döngüsü; aktif ürün kaydının sahibi değildir.
- **Sonraki adım ve devir:** Saklama süresi dolduğunda prosedür işler; aktif itiraz gerekiyorsa hukuka uygun koruma kararı ayrı alınır.
- **Giden / gelen bağlantılar:** NextStorage, NextData, NextRole, NextAudit / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Saklama ve yetki kurallarına göre bir kayıt arşivden geri getirilsin; izinsiz silme veya geri açma olmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextIntegration · Sistemleri birbirine bağlama

Sistemlerin alanlarını eşler ve aktarımın alıcı tarafından kabulünü izler.

- **İşlevler:** Alan ve kimlik eşleme; alıcı kabulü; tekrar ve hata kuyruğu.
- **Sorumluluk sınırı:** Bağlantı ve aktarım sözleşmesi; kaynak kaydını veya iş kararını sahiplenmez.
- **Sonraki adım ve devir:** Alıcı aynı olay ve revizyonu kabul etmeden teslim kaydı düşme; çift işlem yerine idempotent tekrar.
- **Giden / gelen bağlantılar:** NextID, NextRole, NextConfig, NextLog / NextPerson, NextData, NextCollect, NextSearch, NextFlow, NextArchitecture, NextAPI.
- **Kabul ölçütü:** Aynı olay yinelendiğinde tek sonuç oluşsun; alıcının reddi kaynakta açık bir durum üretsin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextCollect · İzinli ve periyodik veri toplama

İzinli API akışlarından yeni veriyi belirlenen aralıklarla NextData’ya aktarır.

- **İşlevler:** İzinli kaynak API’sini bağlama; Akan veriyi belirlenen aralıklarla toplama; Yeni kayıtları kaynak ve zaman bilgisiyle NextData’ya aktarma.
- **Sorumluluk sınırı:** NextCollect toplama planını ve aktarım izini tutar. Veri kataloğu ve kalite yönetimi NextData’dadır; izinsiz veya kişisel veri bu akışa alınmaz.
- **Sonraki adım ve devir:** Her periyotta yalnızca yeni ve izinli kayıtları NextData’ya aktar. Yetki kalkarsa durdur; aynı kayıt yeniden gelirse ikinci kez ekleme.
- **Giden / gelen bağlantılar:** NextIntegration, NextData, NextStorage, NextRole / NextPerson, NextData, NextVision.
- **Kabul ölçütü:** İzinli API’den gelen yeni kayıt seçilen periyotta NextData’ya bir kez aktarılsın; izin kalkarsa yeni aktarım olmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextSearch · Yetkiye göre arama

Yalnızca erişim yetkisi olan sonuçları kaynağı ve sürümüyle bulur.

- **İşlevler:** İzinli indeksleme; kaynak ve sürüm gösterme; yetki bitince sonucu kaldırma.
- **Sorumluluk sınırı:** Arama indeksi türetilmiştir; kayıt doğruluğu kaynak modüle aittir.
- **Sonraki adım ve devir:** Arama sonucu yalnız bulunabilirliktir; kaynak sahibinde erişimi yeniden doğrula.
- **Giden / gelen bağlantılar:** NextRole, NextIntegration, NextData / NextKnowledge.
- **Kabul ölçütü:** Yetkili sonuçta kaynak gösterilsin; yetkisiz belge başlığı, özeti ve sonuç sayısı üzerinden sızmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextKnowledge · Kaynaklı bilgi yönetimi

Bilginin neye dayandığını gösterir ve eski ya da çelişen bilgiyi incelemeye açar.

- **İşlevler:** Kavram ve kaynak ilişkilendirme; alternatif yorum kaydı; eskimiş bilgiye itiraz.
- **Sorumluluk sınırı:** Bilgi koleksiyonu ve açıklama; belge veya araştırma kanıtının sahibi değildir.
- **Sonraki adım ve devir:** Terim veya önceki çözüm önerisi kaynak iziyle gelir; çelişkiyi vaka analizinde yeniden aç.
- **Giden / gelen bağlantılar:** NextDocs, NextSearch, NextData, NextAI / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Tarihi geçmiş bilgi güncel görünmesin; kullanıcı kaynağın sürümüne gidebilsin ve hatayı bildirebilsin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextDocs · Belge hazırlama ve sürümleme

Belgelerin taslağını, sürümlerini ve inceleme sürecini yönetir.

- **İşlevler:** Belge taslağı ve sürümü; inceleme ve erişim; kanıta bağlı güncelleme.
- **Sorumluluk sınırı:** Belgenin editoryal yaşam döngüsü; ham nesne NextStorage’da.
- **Sonraki adım ve devir:** Belge revizyonu değiştiğinde ona dayanan onayı ve sonuç iddiasını yeniden incele.
- **Giden / gelen bağlantılar:** NextStorage, NextID, NextRole, NextApproval / NextKnowledge.
- **Kabul ölçütü:** Belge revizyonu, dosya sürümü ve onaylı kopya ayrışsın; eski revizyon yayıma geçmesin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextForm · Erişilebilir dijital formlar

Erişilebilir formlar sunar ve doğrulama sırasında kişinin taslağını korur.

- **İşlevler:** Erişilebilir form ve önizleme; doğrulama ve taslak koruma; alternatif başvuru.
- **Sorumluluk sınırı:** Form şeması ve gönderim kaydı; başvurunun kurumsal hükmünü vermez.
- **Sonraki adım ve devir:** İnsan alanı dolduramadıysa süreci durdurmadan alternatif kanal ver; form gönderimi proje değil.
- **Giden / gelen bağlantılar:** NextID, NextRole, NextData, NextFlow / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Eski form sürümüyle iletim reddedilsin; geçerli alanlar taslakta korunsun ve örnek veri gerçek gönderime dönüşmesin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextMessage · İş bağlamında mesajlaşma

Yetkili kişiler arasında iş bağlamındaki mesajları taşır ve teslimi izler.

- **İşlevler:** İleti ve konuşma; alıcı yetkisi ve teslim; düzeltme/saklama politikası.
- **Sorumluluk sınırı:** Konuşma ve mesaj; vaka görevi/kararı değildir.
- **Sonraki adım ve devir:** İki yönlü yazışma içerik sahibinde kalır; teslim edilemezse insan için başka kanal öner.
- **Giden / gelen bağlantılar:** NextID, NextRole, NextNotify / NextNotify, NextVoice, NextVoiceResponse, NextSupport.
- **Kabul ölçütü:** Kuruma ait mesaj yalnız yetkili alıcıya ulaştırılsın; yanlış alıcıya gönderim ve sessiz tekrar engellensin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextNotify · Bildirim ve teslim takibi

Güncellemeleri seçilen kanala bildirir ve teslim durumunu gösterir.

- **İşlevler:** Kanal ve tercih seçimi; gönderi ve teslim durumları; kaçırılana alternatif.
- **Sorumluluk sınırı:** Bildirim kuyruğu ve teslim kanalı; karar veya iş içeriği değil.
- **Sonraki adım ve devir:** İletildi, okundu ve işlem yapıldı ayrı; bildirim hatası süreci gizlice sonlandırmaz.
- **Giden / gelen bağlantılar:** NextMessage, NextRole, NextConfig / NextMessage, NextTask.
- **Kabul ölçütü:** Yinelenen olay tek uyarı üretsin; yetki kaybında bildirim ayrıntısı açılmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextView · Data görselleştirme

NextData’dan gelen yetkili veriyi görselleştirir; ham veriyi değiştirmez.

- **İşlevler:** Vaka görünümü ve filtre; bağlama dönüş; görünüm ile izin ayrımı.
- **Sorumluluk sınırı:** NextData’dan gelen yetkili veriyi görselleştirir. Ham veriyi değiştirmez; kaynak ve ölçüm bilgisi korunur.
- **Sonraki adım ve devir:** Gösterim filtresi içerik otoritesini değiştirmez; eksik görülen kayıt için kaynağa dön.
- **Giden / gelen bağlantılar:** NextDesign, NextData, NextRole, NextResult / NextDesign.
- **Kabul ölçütü:** Görünüm değişikliği iş kaydını değiştirmesin; farklı cihazda aynı kişi ve kurum için tanımlı tercih uygulansın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextVoice · İhtiyaç ve geri bildirim

İhtiyacı veya geri bildirimi kişinin kendi sözleriyle kaydeder; otomatik proje açmaz.

- **İşlevler:** Kişinin özgün sözü; bilgi/iş/ihtiyaç sınıflandırması; yanıt ve yeniden açma.
- **Sorumluluk sınırı:** Özgün geri bildirim, izleme ve yetkili takip; görev NextTask, proje NextProject, fayda ölçümü NextResult.
- **Sonraki adım ve devir:** Kişinin sözü saklanır; bilgi, operasyon ya da yapısal ihtiyaç doğrulanmadan otomatik proje yok.
- **Giden / gelen bağlantılar:** NextVoiceCenter, NextOrg, NextTask, NextProject, NextMessage, NextResult, NextDeveloper / NextVoiceCenter, NextSupport, NextTask, NextResult, NextHumanCenteredTransformationArchitect, NextCity.
- **Kabul ölçütü:** Kişinin özgün ifadesi ve düzeltme geçmişi korunsun; doğrudan yardım proje açmayı gerektirmesin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextVoiceCenter · Bildirimleri inceleme ve yönlendirme

Bildirimleri inceler ve gerekçesiyle doğru birime yönlendirir.

- **İşlevler:** Birim triyaj kuyruğu; gerekçeli atama veya devir; istisnaları yetkili insana çıkarma.
- **Sorumluluk sınırı:** NextVoice’un merkezi vaka çalışma alanı; ayrı ürün veya ana kayıt yaratmaz.
- **Sonraki adım ve devir:** Birim ataması gerekçeli ve geri alınabilir; yetkisiz atama merkez sahibine geri döner.
- **Giden / gelen bağlantılar:** NextVoice, NextOrg, NextRole / NextVoice, NextVoiceResponse.
- **Kabul ölçütü:** Merkez görevlisi yalnız kendi kapsamındaki başvuruyu görsün; kabul/iadede özgün ifade değişmesin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextVoiceResponse · Yanıt ve yeniden inceleme

Kişinin yanıtı görmesini, düzeltme istemesini veya kaydı yeniden açmasını sağlar.

- **İşlevler:** Temsilci yanıtı; kişi düzeltmesi/geri çekmesi; bağımsız incelemeye yönlendirme.
- **Sorumluluk sınırı:** NextVoice’un temsilci çalışma alanı; özgün ifadeyi değiştirmez.
- **Sonraki adım ve devir:** Yanıtı alan kişi düzeltebilir ve yeniden açabilir; personel kişi adına sonucu teyit edemez.
- **Giden / gelen bağlantılar:** NextVoiceCenter, NextMessage, NextTask, NextProject / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Başvuran yanıtı aynı kayıtta revizyonuyla görsün; yanıt, kişinin itiraz hakkını kapatmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextVote · Toplu onay, seçim ve anket

Yetkili topluluk onayını, seçimi ve görüş toplama amaçlı anketi birbirinden ayırır.

- **İşlevler:** Soru ve seçenekler; katılımcı kapsamı; azınlık ve sonuç ayrımı.
- **Sorumluluk sınırı:** Oy/anket kaydı ve toplulaştırma; kuralın bağlayıcılığı ayrı yetkide.
- **Sonraki adım ve devir:** Görüş dağılımı analiz için sinyal; azınlık itirazı veya bireysel hak çoğunluk oyuyla kapanmaz.
- **Giden / gelen bağlantılar:** NextID, NextRole, NextData, NextResult, NextProject / NextResult, NextEvidence.
- **Kabul ölçütü:** Tekil uygun oy ile tekrar denemesi ayrışsın; sonuç görünümünden oy veren kimliği çıkarılamasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextSupport · Teknik yardım ve hata takibi

Uygulama kullanımına yardım eder; yazılım hatalarını ayrı destek kaydında izler.

- **İşlevler:** Ürün kullanımı yardımı; teknik sorunu tekrar üretme ve izleme; kurumsal ihtiyacı ayrı bağlama.
- **Sorumluluk sınırı:** Yazılım destek kaydı; genel kurumsal ihtiyaç girişi NextVoice’dur.
- **Sonraki adım ve devir:** Uygulama hatasını teknik biletle takip et; ihtiyaç sürüyorsa kullanıcı izniyle NextVoice bağlantısı oluştur.
- **Giden / gelen bağlantılar:** NextLife, NextMessage, NextRole, NextAI, NextVoice, NextDeveloper / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Uygulama arızası ayrı destek kaydına gitsin; kurum sorunu yanlışlıkla destek kaydında kapatılmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextDeveloper · İhtiyaçtan çözüm tasarımına

Bir ihtiyacın yazılımlı ve yazılımsız çözüm yollarını karşılaştırır.

- **İşlevler:** Sorunu ve varsayımları ayırma; yazılımsız/kanıt/yazılım denemeleri; gerekçeli seçenek devri.
- **Sorumluluk sınırı:** Çözüm keşfi, deneme ve teslim hazırlığı; kanonik analiz NextRoadmap, yürütme NextProject, kod NextCode.
- **Sonraki adım ve devir:** Alternatifleri kanıtla dener; tekrarlı sistemik ihtiyaç için kanonik analiz önerisini NextRoadmap’e iletir, süreli acil yardımı bekletmez.
- **Giden / gelen bağlantılar:** NextAI, NextRoadmap, NextAgora, NextProject, NextCode, NextHuman, NextAudit, NextResult / NextSupport, NextRoadmap, NextProject, NextCode, NextArchitecture, NextOpenSource, NextHumanCenteredTransformationArchitect, NextLife-Framework, NextVoice.
- **Kabul ölçütü:** Aynı ihtiyaç için yazılımsız alternatif de gösterilsin; yeni kanıt geldiğinde eski onay kullanılmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextRoadmap · Analiz ve yol haritası

Analizi, öncelikleri, dayanakları ve kabul ölçütlerini tek yerde tutar.

- **İşlevler:** Kanonik problem ve kabul ölçütü; varsayım/karşı kanıt sürümleme; planı yeniden açma.
- **Sorumluluk sınırı:** Projeye ait tek yetkili analiz dizini; çalışma zamanı iş motoru değildir.
- **Sonraki adım ve devir:** Kanonik analizde gerekçe ve karşı kanıt ilişkilendirilir; değişiklik uygulamayı etkilerse eski onaya dayanma.
- **Giden / gelen bağlantılar:** NextDeveloper, NextAgora, NextProject, NextResult / NextDeveloper, NextAgora, NextProject, NextArchitecture, NextOpenSource, NextHumanCenteredTransformationArchitect, NextArticle, NextEvidence, NextCity, NextLawyer.
- **Kabul ölçütü:** Öneri, kabul edilen analiz ve yürürlükteki sürüm ayırt edilsin; kararın kaynak kanıtı açılabilsin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextAgora · Kanıta dayalı tartışma

Görüşleri, gerekçeleri ve itirazları bir araya getirir; tartışma tek başına karar değildir.

- **İşlevler:** Kaynaklı tartışma; alternatif ve çekince; yetkili analize bağlayıcı olmayan devir.
- **Sorumluluk sınırı:** Tartışma/tur kaydı; nihai operasyon kararı veya saha kanıtı değil.
- **Sonraki adım ve devir:** Görüş ayrılığı kamuya güvenli özetle tartışılır; çıktı bağlayıcı izin değil, analize dönen öneridir.
- **Giden / gelen bağlantılar:** NextRoadmap, NextEthics, NextArticle, NextCouncil / NextDeveloper, NextRoadmap, NextCouncil, NextArticle, NextEvidence, NextCity.
- **Kabul ölçütü:** İnsan ve yapay zekâ katkıları doğru atfedilsin; tur kilitliyken geçmiş kayıt sessizce değiştirilmesin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextProject · Proje kapsamı ve yürütme

Projenin kapsamını, sorumlusunu, aşamalarını ve teslim planını yönetir.

- **İşlevler:** Sorumlu, kapsam ve aşama; teslim ve geri dönüş planı; yetkili revizyon değişikliği.
- **Sorumluluk sınırı:** Proje yaşam döngüsü ve aşama; teknik deneme NextDeveloper, insandaki sonuç NextResult.
- **Sonraki adım ve devir:** Yalnız yetkilendirilmiş kapsamı yürüt; etki ölçülmediyse tamamlanan teslimi vaka kapanışı yapma.
- **Giden / gelen bağlantılar:** NextTask, NextApproval, NextRoadmap, NextDeveloper, NextResult / NextVoice, NextVoiceResponse, NextDeveloper, NextRoadmap, NextTask, NextCode, NextResult, NextHumanCenteredTransformationArchitect, NextCity, NextAgro, NextGeo, NextVote, NextApproval.
- **Kabul ölçütü:** Yalnız yetkili kararın doğru revizyonundan proje açılsın; yeniden iletim ikinci proje üretmesin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextTask · Görev ve teslim takibi

Atanan işi sorumlusu, teslim ölçütü ve yeniden açma yoluyla izler.

- **İşlevler:** Süreli iş ve sorumlu; kabul kontrolü; tekrar açma veya eskalasyon.
- **Sorumluluk sınırı:** Görev ve takip kaydı; kararın kime ait olduğunu kaynaktan devralır.
- **Sonraki adım ve devir:** Sorumlu ve kabul ölçütü olan kısa işi yürüt; tekil görevden proje yetkisi doğmaz.
- **Giden / gelen bağlantılar:** NextVoice, NextProject, NextFlow, NextNotify, NextRole / NextVoice, NextVoiceResponse, NextProject, NextFlow.
- **Kabul ölçütü:** Görev değişimi devri kabul eden kişiye bağlansın; görev tamamlamak insan etkisi değerlendirmesini otomatik kapatmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextCode · Kod ve sürüm yönetimi

Kod değişikliğini, incelemeyi ve gerektiğinde geri alınabilir sürümü yönetir.

- **İşlevler:** Kod/depo ve barındırma; değişiklik incelemesi; geri dönebilir sürüm.
- **Sorumluluk sınırı:** Kaynak kod/teslim izi ve yerel Git işlemi; kurum yapılandırması ve Gates ayrı.
- **Sonraki adım ve devir:** Sürüm/inceleme/barındırma kaydı; kod gerekli değilse hiç açma, üretim izni yoksa adayda kal.
- **Giden / gelen bağlantılar:** NextDeveloper, NextProject, NextID, NextRole, NextDevOps / NextDeveloper, NextDevOps.
- **Kabul ölçütü:** Kod gerekmeyen yol depo açmasın; gereken yolda incelenebilir fark, test ve yetkili teslim ayrı gösterilsin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextResult · İnsan üzerindeki etkiyi ölçme

Teslimden ayrı olarak, çözümün insanlar üzerindeki etkisini değerlendirir.

- **İşlevler:** Başlangıç ve hedef; insanın sonucu ve disconfirming ölçüm; başarısızlığı vakaya geri verme.
- **Sorumluluk sınırı:** İnsan faydası değerlendirme kaydı ve kapsamı; görev kapanışı değil.
- **Sonraki adım ve devir:** Önce başlangıç ve erişim ölçütü; işe yaramadığında vaka yeni revizyonla açılır ve olumsuz bulgu kaybolmaz.
- **Giden / gelen bağlantılar:** NextVoice, NextVote, NextProject, NextAudit, NextReport / NextView, NextVoice, NextVote, NextDeveloper, NextRoadmap, NextProject, NextAudit, NextReport, NextHuman, NextHumanCenteredTransformationArchitect, NextEvidence, NextCity, NextEnergy, NextWater.
- **Kabul ölçütü:** Kuyruk azalması ile erişim doğrulaması ayrı kaydedilsin; olumsuz veya belirsiz sonuç geri incelemeye gidebilsin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextFlow · İş akışı yönetimi

Bir işin hangi adımda ve hangi koşulla ilerleyeceğini yönetir.

- **İşlevler:** Olay ve koşul; güvenli bekletme; tekrar ve insan onayı kapısı.
- **Sorumluluk sınırı:** Süreç örneğinin yürütüm durumu; görev/karar sahipliği kaynak modülde.
- **Sonraki adım ve devir:** El sıkışmalarını ve süreleri işlet; yetkisiz geçişte dur, insan kararı gereken adımı otomatik geçme.
- **Giden / gelen bağlantılar:** NextIntegration, NextApproval, NextTask, NextLog / NextForm, NextTask.
- **Kabul ölçütü:** Yenilenen akış adımı doğru vaka sürümünü kullansın; başarısız devir tamamlandı görünmesin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextApproval · Yetkili insan onayı

Yetkili insanın hangi sürümü neden onayladığını veya reddettiğini belgeler.

- **İşlevler:** İnceleme ve karar sahibi; exact revizyona gerekçeli onay; iptal ve yeniden onay.
- **Sorumluluk sınırı:** Onay kaydı; kararı veren kişi veya yetki politikasının sahibi değil.
- **Sonraki adım ve devir:** Karar vereni ve exact revizyonu bağla; değişen kapsam ya da çekilen izin altında yeniden onay iste.
- **Giden / gelen bağlantılar:** NextID, NextRole, NextCouncil, NextEthics, NextLog, NextProject / NextDocs, NextProject, NextFlow, NextLedger, NextCouncil, NextEthics, NextArticle, NextEvidence.
- **Kabul ölçütü:** Yetkili insan yalnız tam revizyonu onaylayabilsin; yeni revizyon önceki onayı devralmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextAudit · Bağımsız denetim ve takip

Kararları ve işlemleri bağımsız olarak inceler ve bulguları takibe alır.

- **İşlevler:** Örnekleme ve kapsam; bağımsız karar izi; bulgu iadesi ve takip.
- **Sorumluluk sınırı:** Denetim bulgusu ve kontrol izi; ham alan kayıtlarını yönetmez.
- **Sonraki adım ve devir:** Bağımsız örnek üzerinden karar izini kontrol et; sistemsel bulguyu sahibine iade et, vakayı elinden alma.
- **Giden / gelen bağlantılar:** NextLog, NextEvidence, NextLedger, NextRole, NextResult / NextLog, NextArchive, NextDeveloper, NextResult, NextLedger, NextContribution, NextReport, NextHuman, NextCouncil, NextEthics, NextSecurity, NextEvidence, NextHumanAI.
- **Kabul ölçütü:** Olay izi ile denetim bulgusu ayrışsın; denetçi kanıta yetkisi ölçüsünde erişsin ve düzeltme açık kalsın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextLedger · Doğrulanabilir kayıt izi

Kişisel içeriği eklemeden kayıt özetinin sonradan doğrulanabilmesini sağlar.

- **İşlevler:** Özet taahhüdü; doğrulama kaydı; kişisel içerik dışlama.
- **Sorumluluk sınırı:** Paylaşılan bütünlük izi; asıl belge ve katkı değeri kaynak modülde.
- **Sonraki adım ve devir:** Gerekli ise yalnız ispat özeti/bağ kaydet; kişisel içerik veya hatalı karar zincirle meşru olmaz.
- **Giden / gelen bağlantılar:** NextContribution, NextApproval, NextAudit, NextRole / NextAudit, NextContribution, NextLifeCoin.
- **Kabul ölçütü:** Yerelde doğrulama referansı aynı özeti versin; hassas kayıtlar deftere yazılmasın; yazma yetkisi varsayılmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextContribution · Katkı beyanı ve atıf

Kişinin katkısını beyan etmesini, atfını ve görünürlük tercihini yönetmesini sağlar.

- **İşlevler:** Katkı beyanı; atıf ve rıza; geri çekme ve itiraz.
- **Sorumluluk sınırı:** Katkı ve görünürlük geçmişi; işin veya insanın değeri hakkında otomatik hüküm değil.
- **Sonraki adım ve devir:** Kişi kendi katkısını doğrular; görünürlüğü değiştirmek katkının etkinlik veya mülkiyet kanıtı değildir.
- **Giden / gelen bağlantılar:** NextID, NextRole, NextAudit, NextLedger / NextLedger, NextLifeCoin.
- **Kabul ölçütü:** Kişi kendi katkısını doğrulasın; görünürlük veya paylaşım iptali uygulansın ve insan onayı atlanmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextReport · Kaynaklı raporlama

Planı, yapılan işi ve ölçülen etkiyi kaynaklarıyla ayrı ayrı raporlar.

- **İşlevler:** Kaynaklı rapor; plan/uygulama/etki ayrımı; gizlilik kontrollü dağıtım.
- **Sorumluluk sınırı:** Rapor yayın kaydı; ölçüm ve kaynak veri sahibini ikame etmez.
- **Sonraki adım ve devir:** Teslim, etki, belirsizlik ayrı raporlanır; tarafsız veri yetkisiz dış paylaşılmaz.
- **Giden / gelen bağlantılar:** NextResult, NextData, NextAudit, NextRole / NextResult.
- **Kabul ölçütü:** Raporda ölçütün paydası, tarih aralığı ve veri kaynağı görünür olsun; kapsam dışı kayıtlar dahil olmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextAI · Yapay zekâ modelleri ve ajanlar

Onaylı model ve ajanları bağlar; analiz ve taslak üretimine altyapı sağlar.

- **İşlevler:** İzinli özet ve soru; alternatif ve belirsizlik; insanın düzenleme veya reddi.
- **Sorumluluk sınırı:** Model yönlendirme ve çalışma durumu; iş/proje/etik kararının sahibi değildir.
- **Sonraki adım ve devir:** AI taslağı kaynaklı ve düzenlenebilir; kişi reddedebilir, hata varsa işlem kararı insan incelemesine geri döner.
- **Giden / gelen bağlantılar:** NextShield, NextID, NextRole, NextConfig / NextKnowledge, NextSupport, NextDeveloper, NextShield, NextTeach, NextHumanAI, NextRole.
- **Kabul ölçütü:** Yalnız aktif sağlayıcı seçilsin; korunan veri filtresiz gönderilmesin; öneri insan kararı sayılmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextShield · Hassas veriyi koruma

Hassas veriyi filtreler veya maskeler; koruma yoksa aktarımı durdurur.

- **İşlevler:** Veri sınıfı ve maskeleme; korunan çıkışı durdurma; onaylı bağlamla geri eşleme.
- **Sorumluluk sınırı:** Filtre ve eşleme işlem sınırı; kişisel veri deposu veya AI sağlayıcısı değil.
- **Sonraki adım ve devir:** Veri sınıfı ve koruma sağlanmıyorsa korunan istek çıkmaz; maskeleme aktarım yetkisi vermez.
- **Giden / gelen bağlantılar:** NextAI, NextRole, NextData, NextEthics / NextAI, NextEthics.
- **Kabul ölçütü:** Korunan içerikte filtre yoksa dış gönderim durmalı; açık veri yolu ve kalıcı kayıt oluşturmama ayrı doğrulanmalı.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextHuman · İnsan etkisini inceleme

Çözümün kime yarar sağladığını, kime ek yük getirdiğini inceler.

- **İşlevler:** İnsan etkisi incelemesi; kimin yük taşıdığını sorma; tekrar inceleme.
- **Sorumluluk sınırı:** İnsan merkezli kontrol ve değerlendirme izi; model çalıştırmaz veya onay vermez.
- **Sonraki adım ve devir:** İnsan etkisi ve itiraz erişimini incele; yetkili proje yürütümü veya model önerisi yerine geçmez.
- **Giden / gelen bağlantılar:** NextHumanAI, NextEthics, NextAudit, NextResult, NextCouncil / NextDeveloper, NextHumanAI.
- **Kabul ölçütü:** İnsan kararı açıkça kayda bağlansın; başka kullanıcıya ait değerlendirme ve otomatik onay engellensin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextCouncil · Bağımsız itiraz incelemesi

İtirazları bağımsız değerlendirir ve gerekçeli kararın izini tutar.

- **İşlevler:** Yetkili ve bağımsız itiraz; çekilme/çıkar çatışması; gerekçeli karar.
- **Sorumluluk sınırı:** Kurul değerlendirmesi ve yetkisi; teknik imza/approval primitive ayrı.
- **Sonraki adım ve devir:** Çıkar çatışması veya hak uyuşmazlığında gerekçeli insan kararı; başvuru ve bağımsız itiraz kanalları ayrı.
- **Giden / gelen bağlantılar:** NextApproval, NextEthics, NextRole, NextAgora, NextAudit / NextAgora, NextApproval, NextHuman, NextEthics, NextArticle.
- **Kabul ölçütü:** Çıkar çatışması ve çekilme kaydedilsin; kurul kararıyla bireysel itiraz yolu birbirini kapatmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextEthics · Etik kurallar ve sınırlar

Etik ilkeleri ve istisna sınırlarını tanımlar; temel korumaların aşılmasını önler.

- **İşlevler:** Etik ilke ve yürürlük izi; istisna sorusu; taban korumayı zayıflatmama.
- **Sorumluluk sınırı:** Etik vaka ve karar bağlantısı; resmi karar yetkili insanda/kurulda.
- **Sonraki adım ve devir:** Belirsiz normu açık etik soruya çevir; yürürlüğe bağlanmadan özel vaka iznini aşma.
- **Giden / gelen bağlantılar:** NextCouncil, NextApproval, NextData, NextShield, NextAudit / NextData, NextAgora, NextApproval, NextShield, NextHuman, NextCouncil, NextHumanAI, NextLawyer, NextLifeCoin.
- **Kabul ölçütü:** Politika sürümü ve istisna gerekçesi görülsün; kurum ayarı temel korumaları zayıflatamasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextSecurity · Güvenlik risklerini yönetme

Savunma risklerini, yetkili düzeltmeleri ve kalan riski izler.

- **İşlevler:** Savunma riski kaydı; yetkili düzeltme ve tedbir; artık riski izleme.
- **Sorumluluk sınırı:** Güvenlik değerlendirme kaydı; gerçek üretim sisteminde işlem yetkisi vermez.
- **Sonraki adım ve devir:** Savunma bulgusu izinli sorumluya gider; risk kabulü güvenliğin veya kullanıcı faydasının kanıtı değildir.
- **Giden / gelen bağlantılar:** NextArchitecture, NextDevOps, NextAudit, NextLog / NextArchitecture, NextDevOps, NextVision, NextIoT.
- **Kabul ölçütü:** Kapsam sınırları ve olay yükseltmesi izlenebilsin; bulgu ekranı hassas operasyon ayrıntısı sızdırmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextArchitecture · Mimari kararlar ve bağımlılıklar

Mimari seçenekleri, bağımlılıkları ve güvenli geçiş planlarını değerlendirir.

- **İşlevler:** Bağımlılık ve seçenek; uyumluluk kararı; güvenli değişim planı.
- **Sorumluluk sınırı:** Mimari karar/kontrat; ürün kodu ve onaylar ilgili sahiplerde.
- **Sonraki adım ve devir:** Çözüm ölçek veya bağımlılık sınırını aşıyorsa seçenek kaydı döner; mimari çizim çalışma izni değildir.
- **Giden / gelen bağlantılar:** NextRoadmap, NextDeveloper, NextSecurity, NextIntegration / NextSecurity, NextOpenSource, NextLife-Framework.
- **Kabul ölçütü:** Bağımlılık değişiminde etkilenen sözleşmeler ve geri dönüş planı listelensin; görev sahibine bağlansın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextDevOps · Dağıtım ve geri alma

Dağıtımı, işletim kanıtlarını ve önceki sürüme dönme yolunu yönetir.

- **İşlevler:** Ortam ve dağıtım kontrolü; sürüm geri dönüşü; işletim kanıtı.
- **Sorumluluk sınırı:** İşletim değişikliği izi; kod ve proje sahipliğini devralmaz.
- **Sonraki adım ve devir:** Geri dönüşü sürümle bağla; işletim sinyali düzelmiyorsa güvenli duruma dön, kişi etkisini NextResult’a bırak.
- **Giden / gelen bağlantılar:** NextCode, NextSetup, NextMonitor, NextConfig, NextSecurity / NextCode, NextSecurity.
- **Kabul ölçütü:** Kurulum ve geri dönüş aynı sabit sürümlerle prova edilsin; dağıtım ile etki durumu ayrı kalsın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextOpenSource · Açık kaynak ve lisans incelemesi

Açık kaynak bileşenlerinin lisansını, kaynağını ve sürümünü inceler.

- **İşlevler:** Bileşen/lisans incelemesi; kaynak ve sürüm bağı; alternatif veya uyarlama kararı.
- **Sorumluluk sınırı:** Upstream araştırma/uyarlama kaydı; kararı ve ürün sürümünü tek başına sahiplenmez.
- **Sonraki adım ve devir:** Mevcut bileşen sürdürülebilirlik/lisans incelemesinden geçmezse uyarlama ya da yazılımsız seçeneklere dön.
- **Giden / gelen bağlantılar:** NextRoadmap, NextArchitecture, NextDeveloper / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Kaynak, sürüm ve lisans izi doğrulansın; üst bağımlılık testleri NextLife kabulü olarak sayılmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextHumanCenteredTransformationArchitect · İhtiyacı insan faydasına dönüştürme

İnsan ihtiyacını tanımlar, seçenekleri tartıştırır ve elde edilen faydayı sorgular.

- **İşlevler:** İnsan ihtiyacını çerçeveleme; alternatifleri kolaylaştırma; insan faydasını sorgulama.
- **Sorumluluk sınırı:** Uzmanlık analizi ve yöntem; bağlayıcı yetki, lisanslı mesleki statü ya da kişisel profil değil.
- **Sonraki adım ve devir:** Bu bir insan rolü: seçenekler ve kişi etkisini birlikte değerlendirir; otomatik imtiyaz/ayrı veri kaydı yaratmaz.
- **Giden / gelen bağlantılar:** NextVoice, NextRoadmap, NextDeveloper, NextProject, NextResult / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Yazılım uzmanı olmayan kişi ihtiyacı ve insan etkisini tarif edebilsin; proje ya da kod zorunlu olmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextAPI · API sözleşmeleri ve örnekleri

API sözleşmelerini ve örnek sonuçları gösterir; sorunları ilgili servis sahibine yönlendirir.

- **İşlevler:** API sözleşmesi; sentetik örnek ve hata gösterimi; servis sahibine iade.
- **Sorumluluk sınırı:** API dokümantasyonu ve test kataloğu; alan verisi alan modülünde.
- **Sonraki adım ve devir:** Sözleşme testi yanlışsa sağlayıcıya dön; örnek veriyle doğrulama gerçek iş kaydı veya açma yetkisi değil.
- **Giden / gelen bağlantılar:** NextIntegration, NextRole / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Sözleşme, yetki ve hata çıktıları eşleşsin; örnek denemede canlıya yazma seçeneği olmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextArticle · Makale inceleme ve yayını

Makalenin sürümlerini, kanıta dayalı incelemesini ve insan onaylı yayınını yönetir.

- **İşlevler:** Makale ve sürüm kaydı; kanıta bağlı inceleme; insan onaylı yayın.
- **Sorumluluk sınırı:** Makale, inceleme ve yayın sürümü; ham veri veya kurul yetkisi değil.
- **Sonraki adım ve devir:** Araştırma iddiası kanıta ve sürüme bağlanır; insan inceleme/yayın ayrımı yoksa taslaklaşır.
- **Giden / gelen bağlantılar:** NextAgora, NextRoadmap, NextCouncil, NextApproval, NextEvidence / NextAgora.
- **Kabul ölçütü:** LaTeX ve kaynak sürümü yeniden üretilebilsin; iç kontrol akran hakemliği veya dergi kabulü olarak gösterilmesin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextSetup · Kurulum ve modül hazırlığı

Modüllerin kurulumunu, sağlık kontrolünü ve geri alma planını yönetir.

- **İşlevler:** Kurulum envanteri; pinli plan ve sağlık kontrolü; geri alma.
- **Sorumluluk sınırı:** Kurulum görevi ve yaşam döngüsü; kurum ayarı NextConfig, gözlem NextMonitor.
- **Sonraki adım ve devir:** Kurulum onayı, pin ve geri dönüş planı olmadan modül açma; yeşil durum iş yetkisi vermez.
- **Giden / gelen bağlantılar:** NextCatalog, NextConfig, NextID, NextMonitor / NextConfig, NextMonitor, NextDevOps, NextCatalog.
- **Kabul ölçütü:** Kurulu, menüde ve sağlıklı durumları ayrı doğru gösterilsin; kullanıcı onayı olmadan etkinleşmesin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextCatalog · Modül ve yetenek dizini

Hangi modülün ne yapabildiğini, sahibini ve bağımlılıklarını listeler.

- **İşlevler:** Yetenek/ürün dizini; sahip ve bağımlılık; eski kaydı devreden çıkarma.
- **Sorumluluk sınırı:** Kurulum referansı; NextDesign menü kataloğu veya gerçek servis durumu değil.
- **Sonraki adım ve devir:** Bulunan ürün, yetkili kaynağa bağlanır; mükerrer tanımı menü çoğaltmadan eşleştir.
- **Giden / gelen bağlantılar:** NextSetup, NextConfig / NextSetup.
- **Kabul ölçütü:** Dosya/kart/kurulum ayrımı yapılabilsin; takma adlar çift sayılmasın ve durum kaynağı gösterilsin.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextEvidence · Kanıt ve sürüm takibi

Kanıtın türünü, kaynağını ve sürümünü kaydeder; paylaşımı izinle sınırlar.

- **İşlevler:** Kanıt kimliği ve revizyon; bulgu/plan/referans ayrımı; kısıtlı paylaşım.
- **Sorumluluk sınırı:** Kanıt kaydı refs/erişim; ham kaynak gerekli olduğunda sahibinde.
- **Sonraki adım ve devir:** Kanıt ve planı ayır; dayanaksız iddia yeniden analize döner, ham içerik herkese açılmaz.
- **Giden / gelen bağlantılar:** NextAudit, NextResult, NextRoadmap, NextAgora, NextRole, NextApproval, NextVote / NextAudit, NextArticle, NextData.
- **Kabul ölçütü:** Kanıt kaynağı ve revizyonu kontrol edilsin; erişim izni olmayan kişiye önizleme veya paylaşım bağlantısı açılmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextVision · Görüntü analizi ve doğrulama

Görüntüden incelenebilir bulgular çıkarır ve belirsizliği insan doğrulamasına bırakır.

- **İşlevler:** Görüntü alımı ve kalite; belirsiz bulgu çıkarımı; insan doğrulaması.
- **Sorumluluk sınırı:** Görsel işleme ürün ve deney kayıtları; NextView gösterim, NextResult insan etkisi.
- **Sonraki adım ve devir:** Görüntüden gelen bulguyu belirsizlik ve kaynağıyla işaretle; kişi üzerinde otomatik karar verme.
- **Giden / gelen bağlantılar:** NextData, NextRole, NextStorage, NextSecurity, NextCollect / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Kurgusal görüntüde ölçüm ile model tahmini ayrışsın; yetki ve insan doğrulaması olmadan sonuç işlem başlatmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextTeach · Kişiye göre öğrenme

Kişinin bilgi açığına göre öğrenme yolu sunar ve öğrenilenleri teyit eder.

- **İşlevler:** Kişiye uygun konu; örnek ve alıştırma; öğrendiğini ayrı teyit.
- **Sorumluluk sınırı:** Eğitim içeriği ve öğrenme yöntemi; resmi yetkinlik/başarı kaydı değil.
- **Sonraki adım ve devir:** Kişiye öğrenme desteği teklif et; erişilebilir yardım ve itiraz için bunu önkoşul yapma.
- **Giden / gelen bağlantılar:** NextAI / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Kişi hedefi ve öğrenme hızına göre ilerlesin; örnek çıktı öğrenme kazanımıymış gibi raporlanmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextCity · Kentsel ihtiyaçları yönlendirme

Kentsel ihtiyacı yetkili kuruma yönlendirir ve sonucun yurttaşa bildirilmesini izler.

- **İşlevler:** Kentsel ihtiyaç yönlendirmesi; yetkili kurum kapsamı; sonucu yurttaşa bildirme.
- **Sorumluluk sınırı:** Alan projesinin kanonik analizi, NextRoadmap; kurumsal operasyon sahibi değildir.
- **Sonraki adım ve devir:** Kent alanında yetkili kurum ve rıza yoksa pilot öneride kalır; yurttaş şikâyetini rastgele yayma.
- **Giden / gelen bağlantılar:** NextAgora, NextVoice, NextRoadmap, NextProject, NextResult / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Sentetik olayda veya veri eksikliğinde kaynak ve insan incelemesi açık kalsın; gerçek kent kaydı açılmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextHumanAI · İnsan merkezli dönüşüm mimarı yapay zekâsı

Yetkili ajanlarla analiz ve taslak hazırlar; kararı insan verir.

- **İşlevler:** Yetkili yapay zekâ ajanıyla analiz ve taslak hazırlama; dayanak ve belirsizlik; makine kararı yasağı.
- **Sorumluluk sınırı:** AI destek raporu; NextHuman çerçevesi, karar yetkisi insanda.
- **Sonraki adım ve devir:** Yapay zekâ destekli insan değerlendirmesini öneri tut; NextHuman veya yetkili insan yerine imza atmaz.
- **Giden / gelen bağlantılar:** NextAI, NextHuman, NextAudit, NextEthics / NextHuman.
- **Kabul ölçütü:** Panel kendiliğinden çalışma alanı verisini çekmesin; yalnız etkin sağlayıcılar listelensin, öneri otomatik işlem yapmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextLawyer · Hukuki incelemeye yönlendirme

Hukuki konuyu uzman incelemesine hazırlar; uzman kararı yerine geçmez.

- **İşlevler:** Uzman hukuk incelemesi için yönlendirme; kapsam ve insan denetimi; uygulanabilirliği teyit.
- **Sorumluluk sınırı:** Yasal analiz notu; resmi işlem ve profesyonel karar değildir.
- **Sonraki adım ve devir:** Hukuki yönlendirme insan uzmana gider; model önerisi hukuki yetki veya karar oluşturmaz.
- **Giden / gelen bağlantılar:** NextEthics, NextRoadmap / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Kaynak ve yargı alanı belirtilsin; taslak profesyonel görüş veya otomatik hukuki işlem sayılmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextLifeCoin · Sembolik katkı takdiri

İnsan katkısını sembolik olarak tanır; ödeme veya erişim yetkisi sağlamaz.

- **İşlevler:** Sembolik takdir ve rıza; itiraz ve görünürlük; ödeme veya yetki olmadığını işaretleme.
- **Sorumluluk sınırı:** Pilot kavram; asıl katkı NextContribution, makbuz NextLedger.
- **Sonraki adım ve devir:** Sembolik tanıma değerlendirmeye bağlı; gerçek ekonomik ödeme/transfer veya katkıyı saatle ölçme anlamı yükleme.
- **Giden / gelen bağlantılar:** NextContribution, NextLedger, NextEthics / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Katkı tanıması para, transfer edilebilir varlık veya hak ediş olarak gösterilmesin; itiraz ve insan onayı açık olsun.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextLife-Framework · Ortak çatı ve modül sözleşmeleri

Modüllerin ortak sözleşmelerini ve sürümler arası uyumluluğu tanımlar.

- **İşlevler:** Modül sözleşmelerini izleme; Uyumluluk incelemesi; Geçiş planı.
- **Sorumluluk sınırı:** Çatı sözleşmeleri; ürünün çalıştırılabilir servisi değildir.
- **Sonraki adım ve devir:** Sürüm uyumsuzsa önce sahip ve geri dönüş yolu belirlenir.
- **Giden / gelen bağlantılar:** NextLife, NextArchitecture, NextDeveloper / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Sözleşme değişince etkilenen modül ve geri dönüş yolu ayrı görünsün.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextAgro · Tarımda ölçüme dayalı karar

Saha ölçümlerinden tarımsal seçenekler üretir ve uzmana sunar.

- **İşlevler:** Saha ihtiyacını alma; Ölçüme dayalı seçenek; Uzman incelemesi.
- **Sorumluluk sınırı:** Tarım çalışma notu; otomatik saha komutu vermez.
- **Sonraki adım ve devir:** Ölçümler NextData üzerinden, öneriler saha uzmanının incelemesine gider.
- **Giden / gelen bağlantılar:** NextWater, NextIoT, NextData, NextProject / NextWater.
- **Kabul ölçütü:** Ham ölçüm, öneri ve insan tarafından doğrulanmış sonuç birbirine karışmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextEnergy · Enerji üretimi ve tüketimi

Enerji üretimini ve tüketimini karşılaştırır; tahmini gerçek ölçümden ayırır.

- **İşlevler:** Üretim ve tüketimi karşılaştırma; Ölçüm birimi kontrolü; Tahmin belirsizliği.
- **Sorumluluk sınırı:** Enerji analizi; şebeke veya cihaz kontrolü yapmaz.
- **Sonraki adım ve devir:** Geçerli birimli sayaç ve inverter kaynağını gösterir; karar insanda kalır.
- **Giden / gelen bağlantılar:** NextIoT, NextData, NextResult / NextIoT.
- **Kabul ölçütü:** Ölçüm ve tahmin ayrı kalsın; eksik sayaç verisi sıfır sayılmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextGeo · Mekânsal veri ve haritalar

Mekânsal katmanları kaynaklarıyla gösterir; mülkiyet hakkı belirlemez.

- **İşlevler:** Mekânsal katman seçimi; Koordinat kökeni; Kısıtlı katman uyarısı.
- **Sorumluluk sınırı:** Harita bağlamı; tapu veya mülkiyet kanıtı değildir.
- **Sonraki adım ve devir:** Yetkili ve kaynağı belli muadili projeye bağlar; kısıtlı katmanı paylaşmaz.
- **Giden / gelen bağlantılar:** NextData, NextRole, NextProject / Tanımlı bağlantı yok.
- **Kabul ölçütü:** Kaynak ve koordinat sistemi görünür olsun; yetkisiz katman saklı kalsın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextIoT · Cihaz ölçümlerini toplama

Cihazlardan gelen ölçümleri zaman ve birim bilgisiyle kaydeder.

- **İşlevler:** Cihaz ölçümü alma; Kalibrasyon ve birim kontrolü; Geç veri ayrımı.
- **Sorumluluk sınırı:** Ham telemetri kaydı; otomatik ve sınırsız cihaz komutu yok.
- **Sonraki adım ve devir:** Zamanı, birimi ve revizyonu olan ölçümü NextData üzerinden alan modülüne verir.
- **Giden / gelen bağlantılar:** NextData, NextWater, NextEnergy, NextSecurity / NextAgro, NextEnergy, NextWater.
- **Kabul ölçütü:** Geç, mükerrer ve eksik ölçüm ayrışsın; komut çıkmasın.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.

### NextWater · Su ve sulama dengesi

Su miktarını ve sulama dengesini değerlendirir; cihazlara komut vermez.

- **İşlevler:** Su varlığı ve denge; Sulama seçeneği; Ölçüm hatası ayırımı.
- **Sorumluluk sınırı:** Su analizi; içilebilirlik onayı veya doğrudan cihaz komutu vermez.
- **Sonraki adım ve devir:** Kişisel olmayan ve yetkili ölçüm NextData üzerinden herhangi bir iş adımına alınabilir.
- **Giden / gelen bağlantılar:** NextIoT, NextData, NextAgro, NextResult / NextAgro, NextIoT.
- **Kabul ölçütü:** Sulama önerisi, olası kaçak ve ölçüm hatası ayrı görünmeli.
- **Durum:** Tasarım analizi; gerçek servis iş akışı doğrulanmadı.
