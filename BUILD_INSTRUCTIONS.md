# Otobüs Kontrol Listesi - APK Build Talimatları

## Gereksinimler

1. **Node.js** (v18 veya üzeri)
2. **Expo CLI** (`npm install -g @expo/cli`)
3. **Android Studio** (Android SDK ile)
4. **Java Development Kit (JDK)** 11 veya üzeri

## Build Adımları

### 1. Proje Hazırlığı

```bash
# Proje dizinine git
cd bus-checklist

# Bağımlılıkları yükle
npm install

# Expo CLI'yi güncelle
npm install -g @expo/cli@latest
```

### 2. Development Build Oluşturma

```bash
# Development build oluştur
npx expo prebuild

# Android için build
npx expo run:android
```

### 3. Production APK Build

```bash
# EAS Build için yapılandırma
npx eas build:configure

# Android APK build
npx eas build --platform android --profile preview
```

### 4. Manuel Android Studio Build

1. **Android Studio'yu açın**
2. **"Open an existing project"** seçin
3. **`bus-checklist/android`** klasörünü seçin
4. **Build > Build Bundle(s) / APK(s) > Build APK(s)** seçin
5. APK dosyası `android/app/build/outputs/apk/debug/` klasöründe oluşacak

## APK Dosya Konumu

Build tamamlandıktan sonra APK dosyası şu konumda bulunur:
```
bus-checklist/android/app/build/outputs/apk/debug/app-debug.apk
```

## Kurulum

1. APK dosyasını Android cihaza kopyalayın
2. "Bilinmeyen kaynaklar"dan uygulama yüklemeye izin verin
3. APK dosyasını açın ve kurulumu tamamlayın

## Özellikler

- ✅ **Kontrol Listesi**: 30 madde, 7 kategori
- ✅ **Veri Kaydetme**: AsyncStorage ile yerel depolama
- ✅ **Kayıt Görüntüleme**: Tarih, şoför, araç bilgileri
- ✅ **Progress Bar**: Tamamlanan madde yüzdesi
- ✅ **Çıkış Butonu**: Güvenli uygulama kapatma
- ✅ **Türkçe Arayüz**: Tamamen Türkçe

## Teknik Detaylar

- **Framework**: React Native + Expo
- **Depolama**: AsyncStorage
- **Navigasyon**: Expo Router
- **Minimum Android**: API 21 (Android 5.0)
- **Target Android**: API 33 (Android 13)

## Sorun Giderme

### Build Hatası Alırsanız:

1. **Node modules'u temizleyin:**
   ```bash
   rm -rf node_modules
   npm install
   ```

2. **Android build cache'ini temizleyin:**
   ```bash
   cd android
   ./gradlew clean
   cd ..
   ```

3. **Expo cache'ini temizleyin:**
   ```bash
   npx expo start --clear
   ```

### APK Çok Büyükse:

1. **ProGuard** etkinleştirin
2. **Gereksiz bağımlılıkları** kaldırın
3. **Asset'leri** optimize edin

## İletişim

Herhangi bir sorun yaşarsanız, lütfen GitHub Issues üzerinden bildirin. 