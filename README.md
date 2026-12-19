# KaderMatrisiApp

React Native (Expo) ile geliştirilmiş 22 Arkana tabanlı **Kader Matrisi** ve **Birleşik Uyum Matrisi** uygulaması.

## Özellikler

- **Kişisel Kader Matrisi (`HomeScreen`, `ResultScreen`):** Doğum tarihinden (`Gün / Ay / Yıl`) `reduceTo22` standardıyla eksen ve soy hattı düğümlerinin hesaplanması.
- **Birleşik Uyum Matrisi (`CompatibilityScreen`):** İki kişinin matris koordinatlarının birleştirilmesi ve ilişki merkez enerjisinin çıkarılması.
- **Etkileşimli SVG Grafik (`MatrixChart`):** Kişisel elmas, soy ağacı karesi, yaş dönemleri, aşk/para kanalı ve dokunulabilir arkana düğümleri.
- **Arkana Kütüphanesi & Detay (`LibraryScreen`, `ArcanaDetailScreen`):** Arkana anlamları ve kart görünümleri (`ArcanaCard`).
- **Geçmiş, Profil & Giriş (`HistoryScreen`, `ProfileScreen`, `LoginScreen`):** Hesaplama geçmişi ve oturum akışı.
- **Kozmik Tema:** Yıldız alanı arka planı (`StarfieldBackground`, `GalaxySplash`) ve Türkçe günlük kozmik mesaj kartı.

## Proje Yapısı

KaderMatrisiApp/
├── App.js
├── app.json
├── package.json
└── src/
    ├── components/
    │   ├── ArcanaCard.js
    │   ├── GalaxySplash.js
    │   ├── MatrixChart.js
    │   └── StarfieldBackground.js
    ├── context/
    │   └── AuthContext.js
    ├── data/
    │   └── arcanaData.js
    ├── navigation/
    │   └── AppNavigator.js
    ├── screens/
    │   ├── ArcanaDetailScreen.js
    │   ├── CompatibilityScreen.js
    │   ├── HistoryScreen.js
    │   ├── HomeScreen.js
    │   ├── LibraryScreen.js
    │   ├── LoginScreen.js
    │   ├── ProfileScreen.js
    │   └── ResultScreen.js
    ├── theme/
    │   └── colors.js
    └── utils/
        └── matrixCalculator.js

## Kurulum ve Çalıştırma

cd C:\Users\bengi\OneDrive\Masaüstü\KADERMATRS\KaderMatrisiApp
npm install
npx expo start

Farklı ağdaki cihazlardan test etmek için:

npx expo start --tunnel

Windows PowerShell'de script engeli çıkarsa aynı oturumda:

Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
npx expo start

## Hesaplama Notu

Uygulama içindeki uyumluluk ve eksen değerleri `reduceTo22` koordinat toplama mantığına göre tutarlı çalışır. Üçüncü parti web araçlarındaki (örneğin 50 Yaş / `H` düğümündeki) kapalı soy-hattı farklılıkları iç matematiksel tutarlılığı bozmamak için doğrudan override edilmez.
