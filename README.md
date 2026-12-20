# Task AI

**Task AI** adalah aplikasi pencatat task dengan login JWT. Backend dibuat dengan NestJS, frontend dengan React (Vite). Proyek ini disiapkan untuk Jurnal Integrasi AI: fitur "Saran Prioritas AI" nantinya memanggil layanan AI (Groq, model `openai/gpt-oss-20b`) dari backend, sehingga API key tidak pernah sampai ke browser.

- Nama: Yohana Chrismadea Barus
- NIM: 103022400097
- Kelas: SE-48-01

## Struktur

```
backend/                 NestJS 12
  src/auth/              register, login (token JWT), guard
  src/tasks/             task milik pengguna: judul, deskripsi, prioritas
  src/store/             penyimpanan sederhana di data/db.json
  src/ai/                file untuk Jurnal
    dto/suggest-priority.dto.ts   soal 2
    ai.utils.ts                   soal 3 dan 5
    tp-check.ts                   file uji soal 3 dan 5
frontend/                React + Vite: login, simpan token, form tambah task
```

## Endpoint backend

| Method | URL | Keterangan |
|---|---|---|
| POST | `/auth/register` | buat akun (`username`, `password`) |
| POST | `/auth/login` | mengembalikan `access_token` (JWT) |
| GET | `/auth/me` | data pengguna dari token |
| GET | `/tasks` | daftar task milik pengguna (butuh token) |
| POST | `/tasks` | tambah task (`judul`, `deskripsi`, `prioritas`: low/medium/high) |
| DELETE | `/tasks/:id` | hapus task |

`ValidationPipe` aktif global di `main.ts`, dan `ConfigModule` di-import di `AppModule`.

## Menjalankan

1. Backend:
   ```
   cd backend
   npm install
   copy .env.example .env
   npm run start:dev
   ```
   Isi `JWT_SECRET` dan `AI_API_KEY` di `backend/.env`. File `.env` tidak ikut di-commit (cek dengan `git check-ignore .env`).
2. Frontend (terminal lain):
   ```
   cd frontend
   npm install
   npm run dev
   ```
   Buka `http://localhost:5173`, daftar akun, lalu masuk.
3. Uji fungsi di `src/ai`:
   ```
   cd backend
   npx tsx src/ai/tp-check.ts
   ```

Di Windows PowerShell, pakai `npm.cmd` dan `npx.cmd` jika muncul error "running scripts is disabled".
