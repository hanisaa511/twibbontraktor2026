# Twibbon TRAKTOR PKM & P2MW 2026

Website statis untuk membuat Twibbon Agriculture Research and Development. Generator mengekspor PNG beresolusi **3234 × 4306 px**; foto diproses di browser, dapat digeser/diperbesar, dan caption dapat disalin.

## Menambahkan aset desain

Letakkan file desain di repository dengan nama:

- `assets/frame.png` — frame portrait 3234 × 4306 px, idealnya PNG dengan area foto transparan.
- `assets/logo.png` — logo lembaga, PNG transparan.

Buat folder `assets` jika belum ada. Jika file frame belum tersedia pada website, pengunjung dapat memilih file frame melalui **Pengaturan aset**. Logo dapat dipilih untuk pratinjau header.

## Menjalankan

Buka `index.html` melalui server lokal statis (misalnya ekstensi Live Server), atau aktifkan GitHub Pages dari Settings → Pages dengan source branch `main` dan folder `/ (root)`. Tidak ada build step atau dependensi backend.

## Catatan frame

Frame sebaiknya benar-benar memiliki alpha transparan pada area foto. Area foto pada kanvas komposit diperkirakan dari desain yang diberikan; jika lubang transparan memiliki bentuk/posisi berbeda, koordinat clipping di fungsi `render()` pada `app.js` dapat disesuaikan. Aset frame/logo yang dikirim di percakapan tidak dapat otomatis disalin ke repository, jadi unggah file PNG tersebut ke folder `assets/` untuk mengaktifkan versi default.
