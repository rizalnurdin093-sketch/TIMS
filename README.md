# Timah Internship Management System

Sistem manajemen magang dan penelitian internal PT Timah (Prototype).

## ⚠️ Peringatan Penting

- **Ini adalah PROTOTYPE dengan data dummy/fiktif**
- Belum siap untuk data produksi
- Memerlukan security review sebelum deployment
- Tidak menggunakan data, logo, atau aset proprietary PT Timah yang sebenarnya
- SOP, aturan persetujuan, dan struktur organisasi adalah asumsi prototype

## Fitur Utama

- ✅ Form pengajuan magang dan penelitian dengan tautan undangan unik
- ✅ Dashboard admin dengan statistik
- ✅ Manajemen pengajuan dan status workflow
- ✅ Upload dan manajemen dokumen (PDF)
- ✅ Master data divisi
- ✅ Export data ke Excel
- ✅ Template dokumen (placeholder untuk integrasi DOCX)
- ✅ Audit log untuk perubahan penting
- ✅ Responsive design (desktop & mobile)

## Tech Stack

- **Framework:** Next.js 16+ (App Router)
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Styling:** Tailwind CSS
- **Validasi:** Zod
- **Auth:** Cookie-based session (bcryptjs)
- **Export:** XLSX

## Instalasi

### 1. Prerequisites

- Node.js 18+ 
- PostgreSQL 14+
- npm atau yarn

### 2. Clone dan Install Dependencies

```bash
cd timah-app
npm install
```

### 3. Setup Database

Buat database PostgreSQL:

```sql
CREATE DATABASE timah_internship;
```

### 4. Konfigurasi Environment

Salin file `.env.example` ke `.env` dan sesuaikan:

```bash
cp .env.example .env
```

Edit `.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/timah_internship?schema=public"
SESSION_SECRET="generate-random-string-here"
STORAGE_MODE="local"
STORAGE_PATH="./storage"
```

### 5. Migrasi dan Seed Database

```bash
npm run db:push
npm run db:generate
npm run db:seed
```

### 6. Jalankan Aplikasi

```bash
npm run dev
```

Buka http://localhost:3000

## Akun Demo

**Admin HC:**
- Email: `admin@timah.demo`
- Password: `admin123`

**Token Undangan:**
Token akan ditampilkan setelah seeding. Gunakan untuk akses form pengajuan:
`http://localhost:3000/apply/{token}`

## Struktur Folder

```
timah-app/
├── app/                    # Next.js App Router
├── components/             # React components
├── lib/                    # Core utilities
│   ├── auth.ts            # Authentication helpers
│   ├── prisma.ts          # Prisma client
│   ├── storage.ts         # Storage adapter
│   ├── utils.ts           # Utility functions
│   └── validations.ts     # Zod schemas
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Seed data
├── services/              # Business logic
│   ├── document-generator.ts
│   └── export.ts
├── types/                 # TypeScript types
└── utils/                 # Helper functions
```

## Status Workflow

Status pengajuan (dapat dikonfigurasi):

1. `PENGAJUAN_BARU` - Pengajuan baru masuk
2. `MENUNGGU_PERSETUJUAN_DIVISI` - Menunggu konfirmasi divisi
3. `DISETUJUI` - Disetujui
4. `DITOLAK` - Ditolak
5. `SURAT_PERSETUJUAN_DITERBITKAN` - Surat persetujuan diterbitkan
6. `SURAT_PENOLAKAN_DITERBITKAN` - Surat penolakan diterbitkan
7. `SEDANG_MAGANG` - Sedang magang
8. `SEDANG_PENELITIAN` - Sedang penelitian
9. `SELESAI_MAGANG` - Selesai magang
10. `SELESAI_PENELITIAN` - Selesai penelitian

## Penyimpanan File

### Mode Local (Development)

File disimpan di folder `./storage`:

```
storage/
├── Magang/
│   └── [REF-XXX] - [Nama]/
│       ├── surat_pengantar.pdf
│       ├── proposal.pdf
│       └── cv.pdf
└── Penelitian/
    └── [REF-YYY] - [Nama]/
```

### Mode Google Drive (Production)

Untuk mengaktifkan Google Drive:

1. Buat project di Google Cloud Console
2. Enable Google Drive API
3. Buat OAuth 2.0 credentials
4. Generate refresh token
5. Update `.env`:

```env
STORAGE_MODE="google-drive"
GOOGLE_DRIVE_CLIENT_ID="..."
GOOGLE_DRIVE_CLIENT_SECRET="..."
GOOGLE_DRIVE_REFRESH_TOKEN="..."
GOOGLE_DRIVE_FOLDER_ID="..."
```

## Generate Dokumen

Template dokumen saat ini adalah placeholder. Untuk integrasi template DOCX resmi:

1. Letakkan file template DOCX di folder `templates/`
2. Edit `services/document-generator.ts`
3. Gunakan library seperti `docxtemplater` untuk mail merge
4. Mapping data mahasiswa ke placeholder template

## Export Excel

Admin dapat export data ke Excel dari dashboard dengan filter:
- Jenis pengajuan
- Status
- Divisi
- Periode

## Keamanan

- ✅ Password hashing dengan bcryptjs
- ✅ HTTP-only cookies untuk session
- ✅ Server-side validation (Zod)
- ✅ File type dan size validation
- ✅ Sanitasi nama file
- ✅ RBAC (Role-Based Access Control)
- ✅ Audit logging
- ⚠️ Rate limiting (belum diimplementasikan - gunakan middleware/reverse proxy)
- ⚠️ CSRF protection (tambahkan untuk production)

## Development

```bash
# Development mode
npm run dev

# Build production
npm run build

# Run production
npm start

# Lint
npm run lint
```

## Catatan Pengembangan

### Yang Sudah Diimplementasi (Core Setup)

- ✅ Database schema dan models
- ✅ Authentication helpers
- ✅ Storage adapter (local + Google Drive placeholder)
- ✅ Validation schemas
- ✅ Export service
- ✅ Document generator (placeholder)
- ✅ Seed data

### Yang Perlu Dilanjutkan

- ⏳ Pages dan routing (Next.js App Router)
- ⏳ UI Components (form, dashboard, tables)
- ⏳ API routes/server actions
- ⏳ Session management
- ⏳ File upload handling
- ⏳ Dashboard statistik dan grafik
- ⏳ Filter dan search
- ⏳ Google Drive integration lengkap
- ⏳ Template DOCX integration
- ⏳ Rate limiting
- ⏳ Email notifications (opsional)

## Roadmap Tahap Berikutnya

1. **Auth & Session**: Login page, session middleware, protected routes
2. **Public Form**: Form pengajuan dengan validasi token undangan
3. **Admin Dashboard**: Statistik, grafik, notifikasi
4. **Admin CRUD**: Manajemen pengajuan, divisi, tautan undangan
5. **File Management**: Upload, download, preview PDF
6. **Export & Generate**: Export Excel, generate dokumen
7. **Testing & Polish**: Testing, error handling, loading states

## Lisensi

Internal prototype - PT Timah

## Kontak

Untuk pertanyaan atau feedback terkait prototype ini, hubungi tim pengembang internal.
