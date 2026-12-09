# DeskBot — GitHub Pages

DeskBot ialah prototaip web responsif dengan antaramuka futuristik, chat asas, input suara (bergantung pada pelayar), text-to-speech, jam, tema cerah/gelap, dan panel visual TV Remote.

## Fail
- `index.html` — struktur halaman
- `style.css` — reka bentuk responsif / futuristik
- `app.js` — fungsi chat, suara dan panel
- `manifest.json` + `sw.js` — asas pemasangan PWA/offline

## Pasang melalui GitHub Pages (telefon pun boleh)
1. Buka GitHub dan cipta repository baharu, contoh `deskbot`.
2. Pilih **Add file → Create new file**.
3. Cipta setiap fail di atas menggunakan nama yang sama, kemudian tampal kandungan fail yang sepadan.
4. Tekan **Commit changes** selepas setiap fail.
5. Buka **Settings → Pages**.
6. Pada **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, kemudian **Save**.
7. Tunggu pautan Pages muncul. Buka pautan itu menggunakan Chrome Android.
8. Untuk pemasangan, buka menu Chrome `⋮` → **Add to Home screen** atau **Install app** jika pilihan itu tersedia.

## Batasan penting
- Chat ini menggunakan jawapan asas yang dibina dalam `app.js`; ia bukan AI awan dan tidak memerlukan API key.
- Suara menggunakan API pelayar. Kebenaran mikrofon dan sokongan bahasa bergantung pada pelayar/peranti.
- Butang TV Remote buat masa ini hanya demonstrasi UI. Halaman web tidak boleh mengarahkan aplikasi IR Remote lain atau memancarkan inframerah terus tanpa integrasi aplikasi/perkakasan yang disokong. Ia belum mengawal Android/Google TV sebenar.
- Service worker/offline biasanya memerlukan laman HTTPS, seperti GitHub Pages.
