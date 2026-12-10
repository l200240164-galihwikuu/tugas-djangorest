# Website Sekolah Muhammadiyah

Website resmi sekolah Muhammadiyah berbasis Django REST Framework (backend) dan Next.js 16 (frontend).

## Teknologi

| Layer | Teknologi | Versi |
|-------|-----------|-------|
| Backend | Django + Django REST Framework | 6.1.3 |
| Frontend | Next.js (App Router) + React | 16.5.0 / 19.3.1 |
| Database | PostgreSQL (via Docker) | 17 |
| HTTP Client | Axios | ^1.22.0 |
| Styling | Tailwind CSS | — |

## Struktur Proyek

```
.
├── backend/              # Django REST API
│   ├── config/           # Django project settings & URLs
│   ├── akademik/         # App: Guru, Ekstrakurikuler, Fasilitas
│   ├── berita/           # App: Berita
│   ├── profil_sekolah/   # App: Profil Sekolah
│   ├── kontak/           # App: Kontak
│   ├── media/            # File gambar yang diunggah
│   ├── db.sqlite3        # Database development (SQLite fallback)
│   ├── data_dummy.json   # Fixture data dummy untuk PostgreSQL
│   ├── .env              # Variabel environment backend
│   ├── pyproject.toml    # Konfigurasi uv / dependencies
│   ├── uv.lock           # Lock file dependencies
│   └── manage.py
├── frontend/             # Next.js frontend
│   ├── src/
│   │   ├── app/          # Next.js App Router pages
│   │   ├── components/   # React components (Navbar, Footer, BeritaList, dll)
│   │   ├── services/     # API service functions (axios wrappers)
│   │   └── lib/          # Axios instance
│   ├── .env.local        # Variabel environment frontend
│   ├── package.json
│   └── globals.css
├── docker-compose.yml    # Orchestrasi PostgreSQL (Docker)
└── README.md
```

## Prasyarat

Sebelum memulai, pastikan berikut sudah terinstall:

- [Docker](https://www.docker.com/) dan Docker Compose
- [Node.js](https://nodejs.org/) (v18 ke atas) + npm
- [Python](https://www.python.org/) (v3.10 ke atas) + pip / uv

## Langkah Instalasi

### 1. Clone repositori

```bash
git clone https://github.com/l200240164-galihwikuu/tugas-djangorest
cd "DJANGO REST"
```

### 2. Jalankan Database PostgreSQL (Docker)

Dari root proyek:

```bash
docker compose up -d db
```

Pastikan container PostgreSQL sehat:

```bash
docker compose ps
```

Harapan output: `sekolah_db ... Up (healthy)` di port `5434`.

### 3. Setup Backend (Django)

Masuk ke folder `backend`:

```bash
cd backend
```

#### a. Install dependencies Python

Jika menggunakan `uv`:

```bash
uv sync
```

Jika menggunakan `pip`:

```bash
pip install -r pyproject.toml
# atau install manual
pip install django djangorestframework psycopg2-binary python-dotenv corsheaders drf-spectacular
```

#### b. Konfigurasi environment

Salin file contoh environment lalu sesuaikan:

```bash
cp .env.example .env
```

Isi default `backend/.env`:

#### c. Jalankan migrasi database

```bash
.venv\Scripts\python.exe manage.py migrate
```

(Di Linux/macOS ganti dengan `python manage.py migrate` atau `uv run python manage.py migrate`)

#### d. Seed data dummy (opsional)

Data dummy sudah tersedia di `backend/data_dummy.json`. Untuk memuatnya:

```bash
.venv\Scripts\python.exe manage.py loaddata data_dummy.json
```

#### e. Jalankan server development Django

```bash
.venv\Scripts\python.exe manage.py runserver 8000
```

Backend akan berjalan di `http://127.0.0.1:8000`.

### 4. Setup Frontend (Next.js)

Masuk ke folder `frontend`:

```bash
cd ../frontend
```

#### a. Install dependencies Node.js

```bash
npm install
```

#### b. Konfigurasi environment

Salin file contoh environment lalu sesuaikan:

```bash
cp .env.example .env.local
```

Isi default `frontend/.env.local`:

#### c. Jalankan server development Next.js

```bash
npm run dev
```

Frontend akan berjalan di `http://localhost:3000`.

## Menjalankan Proyek Secara Lengkap

```bash
# Terminal 1 - Database
docker compose up -d db

# Terminal 2 - Backend
cd backend
.venv\Scripts\python.exe manage.py migrate
.venv\Scripts\python.exe manage.py loaddata data_dummy.json
.venv\Scripts\python.exe manage.py runserver 8000

# Terminal 3 - Frontend
cd frontend
npm install
npm run dev
```

Buka browser dan akses `http://localhost:3000`.

## Endpoint API Utama

| Endpoint | Method | Deskripsi |
|----------|--------|-----------|
| `/api/sekolah/profil/` | GET | Data profil sekolah |
| `/api/akademik/fasilitas/` | GET | Daftar fasilitas |
| `/api/akademik/fasilitas/<slug>/` | GET | Detail fasilitas |
| `/api/akademik/guru/` | GET | Daftar guru |
| `/api/akademik/ekstrakurikuler/` | GET | Daftar ekstrakurikuler |
| `/api/berita/` | GET | Daftar berita |
| `/api/berita/<slug>/` | GET | Detail berita |
| `/api/kontak/` | POST | Kirim pesan kontak |

## Catatan Penting

- **Media files**: Gambar disajikan dari `backend/media/`. Pastikan folder media sudah berisi file gambar yang dirujuk oleh database.
- **SQLite vs PostgreSQL**: Secara default settings telah dikonfigurasi untuk PostgreSQL. Jika ingin kembali ke SQLite, ubah `DATABASES` di `backend/config/settings.py`.
- **Port konflik**: PostgreSQL Docker di-mapping ke port `5434` agar tidak bentrok dengan PostgreSQL lokal (5432).

## Lisensi

Proyek ini dibuat untuk keperluan pembelajaran / website sekolah.
