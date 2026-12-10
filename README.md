# RebarPro SNI — Proyek APK Android (100% Offline)

Proyek ini membungkus aplikasi **RebarPro - Konversi Tulangan SNI** menggunakan **Capacitor** dengan Tailwind CSS yang dikompilasi secara offline, sehingga aplikasi tetap berjalan mulus di lapangan tanpa koneksi internet.

## Cara 1: Build APK Otomatis via GitHub (Tanpa Install Android Studio)
1. Buat akun gratis di [github.com](https://github.com) lalu klik **New repository** (misal nama: `rebarpro-sni`).
2. Ekstrak seluruh isi file ZIP ini, lalu upload semua file & foldernya (termasuk folder `.github`) ke repository tersebut.
3. Buka tab **Actions** di repository GitHub Anda > klik workflow **Build RebarPro SNI APK** > klik **Run workflow** (atau tunggu proses otomatis selesai ~3 menit).
4. Setelah bercentang hijau, klik hasil run tersebut lalu unduh **RebarPro-SNI-APK** di bagian **Artifacts**, ekstrak, dan kirim file `RebarPro-SNI-v1.0.apk` ke HP Android Anda untuk diinstal.

## Cara 2: Build Lokal di Laptop (VS Code + Node.js + Android Studio)
1. Pastikan **Node.js (v18+)** dan **Android Studio (Android SDK)** sudah terpasang.
2. Buka folder proyek ini di **VS Code**, lalu buka Terminal (`Ctrl + ~`).
3. Jalankan perintah berikut secara berurutan:
   ```bash
   npm install
   npm run setup:android
   npx cap open android
   ```
4. Di Android Studio, klik menu **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
5. File APK jadi ada di: `android/app/build/outputs/apk/debug/app-debug.apk`.
