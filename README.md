# KOSKAMPUS

Aplikasi pencarian kost **khusus wilayah Bojonegoro** berbasis React. Satu kode sumber menghasilkan:

- **Website responsif** (React + Vite) → layout dashboard luas dengan sidebar.
- **APK Android** (Capacitor WebView) → layout mobile ringkas dengan bottom navigation.

Cara membedakan tampilan: variabel `data-platform` di `<html>` diisi `web` untuk browser dan `app` untuk APK. Tambahkan `?native=1` di browser untuk mencoba tampilan APK.

## Fitur utama

### Pencari Kos
- Onboarding, masuk/daftar, dan mode demo.
- Pencarian kost, filter kota/kecamatan, harga, jenis, fasilitas, rating, dan pengurutan.
- Detail kost: galeri foto, fasilitas, peraturan, ulasan, kontak pemilik.
- Peta **Google Maps asli** tertanam di dalam aplikasi dengan rute dari lokasi perangkat ke kost (tanpa API key untuk embed dasar); tombol **Rute lengkap** membuka Google Maps untuk navigasi belokan.
- Favorit, chat dengan balasan otomatis, pemesanan dengan tanggal masuk/durasi/pembayaran.
- Notifikasi, profil, mode gelap, riwayat pemesanan, bagikan aplikasi.

### Pemilik Kos
- Dashboard: kost aktif, kamar kosong, pemesanan, pendapatan.
- Kelola kost sendiri (termasuk tambah kost baru), terima/tolak pemesanan, balas chat.

### Admin
- Dashboard platform: statistik kost, pengguna, pemesanan, pendapatan.
- Verifikasi kost baru, tinjau pemesanan, kelola pengguna, laporan kinerja.

Peran dapat diganti kapan saja lewat **Profil → Peran & akses**, atau dipilih saat masuk.

## Pustaka yang digunakan

- React 19 + Vite 6
- Tailwind CSS 4 (`@tailwindcss/vite`) untuk utilitas responsif
- `clsx` untuk penggabung kelas
- `@fontsource/plus-jakarta-sans` (font offline, tidak bergantung Google Fonts)
- `lucide-react` untuk ikon standar (tanpa emoji)
- Capacitor 7 + plugin: app, browser, haptics, share, status-bar, toast

## Menjalankan website

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # hasil ada di folder dist/
npm run preview   # preview build produksi
```

Folder `dist/` juga dapat diunggah ke hosting statis apa pun (Netlify, Vercel, GitHub Pages, dll).

## Menjalankan / membangun APK

```bash
npm run build
npx cap sync android
cd android
gradlew assembleDebug
```

APK debug ada di `android/app/build/outputs/apk/debug/app-debug.apk`.

Proyek Android sudah dikonfigurasi dengan `applicationId` `com.koskampus.app`, target SDK 35, ikon, dan splash screen KOSKAMPUS. `android/local.properties` berisi path SDK Android lokal; sesuaikan jika dipindah ke komputer lain.

## Login Google

Tombol **Lanjutkan dengan Google** tersedia di halaman masuk. Ada dua mode:

1. **Demo lokal (default)** — langsung bisa dipakai tanpa konfigurasi. Akun Google simulasi disimpan lokal di perangkat.
2. **OAuth asli** — salin `.env.example` menjadi `.env`, lalu isi:
   - `VITE_GOOGLE_WEB_CLIENT_ID` untuk website (Web application client, tambahkan `http://localhost:5173` dan domain produksi sebagai *Authorised JavaScript origins*).
   - `VITE_GOOGLE_ANDROID_CLIENT_ID` untuk APK (Android client dengan package `com.koskampus.app` dan SHA-1 keystore yang dipakai).

Untuk SHA-1 debug Android:

```bash
keytool -list -v -keystore "%USERPROFILE%\.android\debug.keystore" -alias androiddebugkey -storepass android -keypass android
```

Redirect URI APK: `com.koskampus.app:/oauth2redirect` (sudah terdaftar di `AndroidManifest.xml`). Setelah mengubah `.env`, jalankan `npm run build` dan `npx cap sync android` lagi.

## Catatan data

Data kost bersifat contoh/demo dan tersimpan lokal di perangkat (`localStorage`). Tidak ada server/backend; cocok untuk prototipe dan demonstrasi fitur.
