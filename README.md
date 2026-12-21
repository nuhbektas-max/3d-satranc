# 3D Satranç

Klasik mermer ve obsidyen Staunton taşlarıyla oynanan 3D satranç. Bir taş diğerini alırken iki taş çarpışır, yenilen taş parçalanır.

Bu depo, Google AI Studio'da yapılan "3D Chess Master" uygulamasının derlenmiş hâlinden üretildi. Orijinal kaynak kodu (React/TypeScript) burada yok. Değişiklikler, derlenmiş dosyaya `tools/` altındaki yama betikleriyle uygulanır.

## Klasörler

| Klasör | İçerik |
|---|---|
| `web/` | Çalışan web sürümü (statik dosyalar). Herhangi bir statik sunucuyla açılır. |
| `android/` | Web sürümünü WebView içinde açan Android uygulaması. |
| `tools/` | Yamalar ve orijinal derlenmiş dosyalar. |

## Yapılan değişiklikler

1. **Yapay zeka düzeltmesi** (`tools/ai-computeMove.js`, okunabilir hâli `tools/computeMove.ts`): Eski motor rastgele gürültüyü alfa-beta sınırlarına ekliyordu. Bu yüzden seviye 1–17 arasında bedava taşları ve bir hamlelik matları kaçırıyordu. Yeni motor iteratif derinleştirme yapıyor, yarıda kalan aramaları atıyor ve rastgeleliği yalnızca en iyiye yakın hamleler arasında seçerken kullanıyor.
2. **Gerçekçi taşlar** (`tools/staunton.js`): Dönel işlenmiş gövdeler (kendi yazdığımız `lathe` üreticisiyle), keçe taban, altın halkalar, taçlı vezir, haçlı şah, mazgallı kale, oyma at başı. Mermer, ahşap, bronz ve fildişi takımlarının malzemeleri aynen çalışır. Sağ üstteki **Taş stili** düğmesinden Klasik ve Karakter taşları arasında oyun sırasında geçiş yapılır (seçim `tools/style-picker.html`, tercih `localStorage.chess_style` içinde saklanır).
3. **Çarpışmalı alma** (`tools/duel.js`): Saldıran taş yaklaşır, rakibine karşılıklı vurur (eğilerek çarpma, geri savrulma, kıvılcım), son darbede yenilen taş parçalanıp dağılır. Süre yaklaşık 3,6 saniye. Bu sırada saat durur, yapay zeka bekler, tıklamalar kilitlenir.
4. **Görsel iyileştirmeler** (`tools/apply.js`): Yuvarlatılmış gövdeler, daha pürüzsüz geometri, kumaş görünümlü pelerinler, 2048 piksel gölge haritası ve daha güçlü yansımalar.

## Yamaları yeniden uygulamak

```bash
node tools/apply.js tools/index.original.js /tmp/index.js
sed 's#new URL(`/assets/aiWorker-CAqF0zgU.js`#new URL(`./aiWorker-CAqF0zgU.js`#' /tmp/index.js > web/assets/index-duel-v2.js
node tools/ai-patch.js tools/aiWorker.original.js web/assets/aiWorker-CAqF0zgU.js
cp -r web/. android/app/src/main/assets/www/
```

`ai-patch.js`, `ai-computeMove.js` dosyasını kendi klasöründen okur.

## Web sürümünü yerelde çalıştırmak

```bash
cd web && python3 -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini açın. Giriş yapma, çevrimiçi oyun, sıralama ve maç geçmişi sunucu gerektirdiği için bu sürümde çalışmaz.

## APK derlemek

Android SDK (platform 34, build-tools 34) ve JDK 17+ gerekir.

```bash
cd android
echo "sdk.dir=/ANDROID/SDK/YOLU" > local.properties
gradle assembleDebug
```

İmzalı sürüm için `android/keystore.properties` oluşturun (`storeFile`, `storePassword`, `keyAlias`, `keyPassword`), ardından `gradle assembleRelease` çalıştırın.
