# Aturan Teknis Proyek (AI & Developer Guardrails)
1. Gunakan React Functional Components berekstensi `.jsx` (tanpa TypeScript).
2. Dilarang menginstal library CSS, ikon, atau state management eksternal; gunakan class dari `src/App.css`.
3. Simpan seluruh komponen anak di `src/components/`, data pilihan di `src/data/`, dan fungsi bantu di `src/utils/`.
4. Gunakan nama prop dan kunci objek persis seperti tertulis di `PRD.md` bagian 2 dan 3.
5. State utama (`daftarBarang`) hanya ada di `src/App.jsx`; komponen anak mengubahnya lewat props fungsi.
6. Satu prompt AI hanya untuk satu iterasi. Hasilnya wajib dibaca, dicek terhadap PRD, dan dites sebelum di-commit.
7. Dilarang commit fitur langsung ke `main`; gunakan feature branch dan Pull Request.
