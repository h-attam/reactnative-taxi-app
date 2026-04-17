# Taxi App Tasarım ve Prototip Projesi

Bu proje, modern ve premium bir taksi çağırma uygulaması arayüzünün React Native kullanılarak geliştirilmiş yüksek sadakatli (High-Fidelity) bir prototipidir. Tasarım, kullanıcı deneyimi ve Pixel-Perfect görünüm odaklı olarak hayata geçirilmiştir.

## Uygulama Önizlemesi

<img src="src/assets/Screen-2026-04-17-043445.gif" width="300" alt="Taxi App Demo" />

## Teknolojiler ve Kütüphaneler

Projenin geliştirilmesinde aşağıdaki teknolojiler ve temel kütüphaneler kullanılmıştır:

*   **React Native**: Hibrit mobil uygulama geliştirme çerçevesi.
*   **TypeScript**: Tip güvenli uygulama geliştirme yapısı.
*   **React Navigation**: Ekranlar arası geçiş ve navigasyon yönetimi.
*   **React Native Vector Icons**: Uygulama içi profesyonel ikon setleri.
*   **StyleSheet (Vanilla CSS)**: Tasarımın her cihazda aynı kalitede görünmesi için kullanılan yerel stil sistemi.

## Temel Özellikler

*   **Premium Görsel Tasarım**: Figma tasarımına tam sadık kalınarak oluşturulmuş, yüksek çözünürlüklü harita assetleri ve yumuşak geçişli kart yapıları.
*   **Gelişmiş Navigasyon**: Giriş sayfasından, araç seçim ve rota takip ekranlarına kadar kesintisiz uygulama akışı.
*   **Cihaz Uyumluluğu**: iOS ve Android cihazlar için optimize edilmiş SafeArea ve StatusBar yapılandırmaları.
*   **Yüksek Çözünürlüklü Varlıklar**: Uygulama genelinde kullanılan keskin ve berrak harita görselleri.

## Kurulum ve Çalıştırma

Projenizi yerel ortamda çalıştırmak için aşağıdaki adımları takip edebilirsiniz:

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

2. Metro paketleyiciyi başlatın:
   ```bash
   npx react-native start
   ```

3. Uygulamayı çalıştırın:
   ```bash
   npx react-native run-ios # iOS için
   npx react-native run-android # Android için
   ```

## Proje Yapısı

```text
src/
├── assets/    # Görsel varlıklar, haritalar ve ikonlar
├── screens/   # Uygulama ekranları (Start, Home, Select, OnTheWay, OnTheStreet)
└── navigation/ # Rota ve navigasyon yapılandırması
```
