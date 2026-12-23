# 3D Satranç

Klasik mermer ve obsidyen Staunton taşlarıyla oynanan 3D satranç. Bir taş diğerini alırken iki taş çarpışır, yenilen taş parçalanır.

Bu depo, Google AI Studio'da yapılan "3D Chess Master" uygulamasının derlenmiş hâlinden üretildi. Orijinal kaynak kodu (React/TypeScript) burada yok. Değişiklikler, derlenmiş dosyaya `tools/` altındaki yama betikleriyle uygulanır.

## Klasörler

| Klasör | İçerik |
|---|---|
| `web/` | Çalışan web sürümü (statik dosyalar). Herhangi bir statik sunucuyla açılır. |
| `android/` | Web sürümünü WebView içinde açan Android uygulaması. |
| `tools/` | Yamalar ve orijinal derlenmiş dosyalar. |

## Özellikler

- Yapay zekâya karşı (20 seviye, beyaz ya da siyahla) veya aynı cihazda iki kişi; bulmacalar, ipucu, oyun analizi, PGN alma/verme.
- Klasik Staunton ve karakter taşları; mermer, ahşap, bronz, fildişi. Taş alırken çarpışma animasyonu (tam / hızlı / kapalı).
- Yarım kalan oyun, ayarlar ve seviye cihazda saklanır; uygulama yeniden açılınca oyun sürer.
- Grafik kalitesi: otomatik / düşük / orta / yüksek. Otomatik ayar kare hızı düşerse kaliteyi indirir.

**Sunucu gerektirdiği için bu sürümde olmayanlar:** giriş yapma, çevrimiçi oyun, sıralama, bulut maç geçmişi. Düğmelerine basınca bunu söyleyen bir mesaj çıkar.

## Araçlar (`tools/`)

| Dosya | Görevi |
|---|---|
| `build.js` | Her şeyi orijinal dosyalardan yeniden üretir, `web/` ve Android `assets` klasörünü günceller. Kaç kez çalışırsa çalışsın sonuç aynıdır. |
| `index.original.js`, `aiWorker.original.js` | AI Studio'dan gelen dokunulmamış derlenmiş dosyalar. |
| `engine.js` | Satranç motoru (bağımsız, okunabilir). `engine-glue.js` onu worker mesajlarına bağlar, `ai-patch.js` worker'a gömer. |
| `apply.js` | Uygulama paketine yamaları uygular. Her yama tam bir yerle eşleşmek zorundadır; eşleşmezse derleme durur. |
| `app-patches.js`, `session.js` | Oyun mantığı: bulmacalar, geri al/yinele, motor hatasından kurtulma, kaydet/devam et. |
| `scene-patches.js` | 3D sahne: animasyon iptali ve hata kurtarma, kalite, kamera, dokunma, malzemeler. |
| `staunton.js`, `duel.js` | Klasik taşlar ve çarpışma animasyonu. |
| `settings-panel.html` | Sağ üstteki **Ayarlar** paneli. |

```bash
node tools/build.js          # derle
node tools/build.js --check  # depodaki çıktı güncel mi
```

## Testler

```bash
node --test tests/*.test.js  # kurallar, motor, bulmacalar (yalnızca Node 20+)
node tests/ui.e2e.js         # gerçek tarayıcıda arayüz testleri (Playwright gerekir)
```

Testler kaynak kopyalarını değil, `web/assets` içindeki derlenmiş dosyaları sınar.

## Web sürümünü yerelde çalıştırmak

```bash
cd web && python3 -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini açın.

## APK derlemek

Android SDK (platform 34, build-tools 34) ve JDK 17+ gerekir.

```bash
cd android
echo "sdk.dir=/ANDROID/SDK/YOLU" > local.properties
gradle assembleDebug
```

İmzalı sürüm için `android/keystore.properties` oluşturun (`storeFile`, `storePassword`, `keyAlias`, `keyPassword`), ardından `gradle assembleRelease` çalıştırın.
