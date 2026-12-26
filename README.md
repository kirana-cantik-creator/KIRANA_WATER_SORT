# Kirana Water Sort (versi 1) - KIRANA CANTIK
## GitHub Pages
Unggah isi folder ke repositori, buka Settings > Pages, pilih branch main. Di Android: menu Chrome > Instal aplikasi.
## APK (Capacitor)
    npm init -y && npm i @capacitor/core @capacitor/cli @capacitor/android
    mkdir www && cp -r *.html *.js *.json *.png assets www/  (hapus www/package*.json)
    npx cap init "Kirana Water Sort" com.kiranacantik.watersort --web-dir www
    npx cap add android && npx cap open android
Di Android Studio: Build > Build APK. Kunci portrait: android:screenOrientation="portrait" di AndroidManifest.xml.
Tombol kembali Android belum ditangani khusus.
## Belum ada
Multiplayer, leaderboard, Supabase/login, koleksi avatar/badge, peti, event, tabung tertutup, kapasitas bervariasi, desain tabung per tema, IndexedDB, backup.
Saat mengubah file, naikkan versi cache di service-worker.js.
