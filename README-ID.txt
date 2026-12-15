AI STORY STUDIO V2 — panduan HP Android

Yang sudah dibuat:
- Website responsif untuk HP.
- Fungsi backend Netlify untuk memanggil Gemini API tanpa menaruh API key di browser.
- AI membuat sinopsis, naskah narator, dan adegan terstruktur.
- Editor prompt visual, narasi, durasi, dan catatan kamera.
- Ekspor proyek JSON.
- Narasi dapat dibacakan memakai fitur Text-to-Speech bawaan browser/perangkat (dukungan suara Indonesia tergantung HP).

PENTING:
- Ini belum menghasilkan gambar AI, video bergerak, atau MP4 final.
- Untuk AI Story Generator aktif, perlu deploy ke Netlify dan menambahkan GEMINI_API_KEY sebagai Environment Variable.
- Jangan pernah menulis API key ke index.html atau membagikannya di chat.
- Gemini API gratis tidak dijamin tersedia untuk setiap akun/proyek; kuota dan kelayakan mengikuti Google.

Deploy dari HP:
1. Ekstrak ZIP di HP.
2. Buat repository GitHub baru melalui github.com, unggah isi folder (index.html, netlify.toml, folder netlify/functions/story.js).
3. Di Netlify, pilih Add new site / Import an existing project, hubungkan repository GitHub.
4. Di pengaturan site Netlify > Environment variables, tambah nama GEMINI_API_KEY dan isi dengan API key milik sendiri.
5. Deploy/redeploy. Buka URL Netlify yang diberikan.

Catatan: antarmuka Netlify/GitHub dapat berubah. Jika mengunggah folder langsung lewat Netlify Drop, fungsi serverless mungkin tidak ikut terpasang dengan benar; gunakan koneksi repository agar folder netlify/functions terdeteksi.
