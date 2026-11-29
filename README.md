# Info Kos & Kontrakan Sekitar Kampus REST API

Final Project Study Club Backend Basic — Kabinet Genesis KSM Veterantech UPNVJ 2026.

## Link Video Presentasi : https://youtu.be/DlgG8aqFMJo

## Identitas Mentee
- **Nama:** Muhammad Hamka Rifai
- **NIM:** 2610501043
- **Judul Project:** Info Kos & Kontrakan Sekitar Kampus REST API

## Deskripsi Singkat
REST API berbasis Express.js dan MongoDB untuk mengelola data informasi kos dan kontrakan di sekitar kampus. Mendukung operasi CRUD lengkap, validasi skema data, penanganan error terstruktur, dynamic routing (`:id`), serta pencarian dan filter menggunakan query parameter.

## Teknologi yang Digunakan
- **Runtime & Framework:** Node.js & Express.js
- **Database & ODM:** MongoDB & Mongoose
- **Utilities:** Dotenv & CORS
- **API Testing:** Postman

## Struktur Folder (Arsitektur MVC)
```text
├── src/
│   ├── config/
│   │   └── db.js                # Konfigurasi koneksi MongoDB
│   ├── controllers/
│   │   └── kosController.js     # Logika bisnis & CRUD handler
│   ├── models/
│   │   └── Kos.js               # Skema & validasi data Kos (Mongoose)
│   └── routes/
│       └── kosRoutes.js         # Definisi routing endpoint /api/kos
├── .env.example                 # Contoh konfigurasi environment variable
├── .gitignore                   # Daftar file/folder yang diabaikan Git
├── index.js                     # Entry point aplikasi Express
├── package.json                 # Daftar dependencies & script
├── postman_collection.json      # Koleksi request untuk pengujian di Postman
├── Presentasi_Final_Project.pdf # Slide presentasi Final Project
└── README.md                    # Dokumentasi proyek
```

## Cara Instalasi
1. Clone repository ini:
   ```bash
   git clone [Nama Repo Kamu]
   cd NAMA_REPO_KAMU
   ```
2. Install semua package dependencies:
   ```bash
   npm install
   ```

## Konfigurasi Environment Variable
Buat file `.env` di folder root proyek (mengacu pada `.env.example`), lalu isi konfigurasi berikut:
```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/campus_kos_db
```

## Menjalankan Server
- **Mode Development (dengan auto-reload):**
  ```bash
  npm run dev
  ```
- **Mode Production:**
  ```bash
  npm start
  ```
Server akan berjalan di `http://localhost:3000`.

## Daftar Endpoint API

| Method | Endpoint | Deskripsi | Parameter / Request Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/kos` | Menampilkan semua data kos | Query opsional: `?search=nama`, `?type=Putra\|Putri\|Campur`, `?isAvailable=true\|false` |
| `GET` | `/api/kos/:id` | Menampilkan detail 1 kos berdasarkan ID | Path param: `:id` (MongoDB ObjectId) |
| `POST` | `/api/kos` | Menambahkan data kos baru | JSON Body: `kosName` (String), `type` (String), `monthlyPrice` (Number), `distanceMeters` (Number), `isAvailable` (Boolean) |
| `PUT` | `/api/kos/:id` | Mengubah data kos berdasarkan ID | Path param: `:id` & JSON Body field yang ingin diperbarui |
| `DELETE` | `/api/kos/:id` | Menghapus data kos berdasarkan ID | Path param: `:id` |

### Contoh Request Body (`POST /api/kos`)
```json
{
  "kosName": "Kos Putra Pondok Labu Indah",
  "type": "Putra",
  "monthlyPrice": 1350000,
  "distanceMeters": 350,
  "isAvailable": true
}
```

## Pengujian API
Import file `postman_collection.json` yang tersedia pada repository ini ke aplikasi Postman. Variabel `{{baseUrl}}` dan `{{kosId}}` sudah dikonfigurasi di dalam collection untuk mempermudah pengujian seluruh endpoint.
