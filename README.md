# belajar-vibe-coding

Fondasi project backend menggunakan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL** (`mysql2`).

## Struktur Folder

```text
.
├── src/
│   ├── db/
│   │   ├── index.ts      # Inisialisasi koneksi MySQL & instance Drizzle
│   │   └── schema.ts     # Definisi schema tabel Drizzle
│   ├── routes/           # Tempat pengelompokan route API
│   └── index.ts          # Entry point server ElysiaJS
├── drizzle.config.ts     # Konfigurasi Drizzle Kit untuk MySQL
├── .env.example          # Template environment variables
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Setup

1. Install dependency:
   ```bash
   bun add elysia drizzle-orm mysql2
   bun add -d drizzle-kit @types/bun typescript
   ```
   *(Jika dependency sudah terdaftar di `package.json`, cukup jalankan `bun install`.)*

2. Salin file `.env.example` menjadi `.env`, lalu sesuaikan nilai `PORT` dan `DATABASE_URL`:
   ```bash
   cp .env.example .env
   ```

## Menjalankan Server

- Mode development (auto reload):
  ```bash
  bun run dev
  ```
- Mode normal:
  ```bash
  bun run start
  ```
- Cek TypeScript:
  ```bash
  bun run typecheck
  ```

Endpoint dasar yang tersedia:
- `GET /` — informasi singkat API
- `GET /health` — status kesehatan server

## Perintah Drizzle

Pastikan server MySQL sudah berjalan dan `DATABASE_URL` di `.env` sudah benar.

- Generate file migrasi dari `src/db/schema.ts`:
  ```bash
  bun run db:generate
  ```
- Jalankan migrasi:
  ```bash
  bun run db:migrate
  ```
- Push schema langsung ke database (development):
  ```bash
  bun run db:push
  ```
- Buka Drizzle Studio:
  ```bash
  bun run db:studio
  ```
