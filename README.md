# Simple RESTful API - User Management

Web service sederhana menggunakan Node.js dan Express untuk operasi CRUD (Create, Read, Update, Delete) pada data user.

## 📋 Fitur

- ✅ **CREATE** - Tambah user baru (POST)
- ✅ **READ** - Lihat semua user dan detail user (GET)
- ✅ **UPDATE** - Edit data user (PUT)
- ✅ **DELETE** - Hapus user (DELETE)
- ✅ UI HTML sederhana dengan JavaScript Fetch API

## 🛠️ Teknologi

- **Backend**: Node.js + Express
- **Frontend**: HTML, CSS, JavaScript (Vanilla JS + Fetch API)
- **Storage**: In-memory (array JavaScript)

## 📁 Struktur Project

```
webservice/
│
├── server.js           # Backend API
├── package.json        # Dependencies
├── public/
│   └── index.html     # Frontend UI
└── README.md          # Dokumentasi
```

## 🚀 Cara Menjalankan

### 1. Install Dependencies

```bash
npm install
```

### 2. Jalankan Server

```bash
npm start
```

Server akan berjalan di: `http://localhost:3000`

### 3. Akses Aplikasi

- **UI/Frontend**: http://localhost:3000/index.html
- **API Endpoint**: http://localhost:3000/api/users

## 📡 API Endpoints

### 1. GET All Users
```
GET http://localhost:3000/api/users
```

**Response:**
```json
{
  "success": true,
  "message": "Data users berhasil diambil",
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "age": 25
    }
  ]
}
```

### 2. GET Single User
```
GET http://localhost:3000/api/users/:id
```

**Response:**
```json
{
  "success": true,
  "message": "User ditemukan",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "age": 25
  }
}
```

### 3. POST Create User
```
POST http://localhost:3000/api/users
Content-Type: application/json

{
  "name": "New User",
  "email": "newuser@example.com",
  "age": 28
}
```

**Response:**
```json
{
  "success": true,
  "message": "User berhasil dibuat",
  "data": {
    "id": 4,
    "name": "New User",
    "email": "newuser@example.com",
    "age": 28
  }
}
```

### 4. PUT Update User
```
PUT http://localhost:3000/api/users/:id
Content-Type: application/json

{
  "name": "Updated Name",
  "email": "updated@example.com",
  "age": 30
}
```

**Response:**
```json
{
  "success": true,
  "message": "User berhasil diupdate",
  "data": {
    "id": 1,
    "name": "Updated Name",
    "email": "updated@example.com",
    "age": 30
  }
}
```

### 5. DELETE User
```
DELETE http://localhost:3000/api/users/:id
```

**Response:**
```json
{
  "success": true,
  "message": "User berhasil dihapus",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "age": 25
  }
}
```

## 🧪 Contoh Testing dengan cURL

### Create User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","age":25}'
```

### Read All Users
```bash
curl http://localhost:3000/api/users
```

### Read Single User
```bash
curl http://localhost:3000/api/users/1
```

### Update User
```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated User","email":"updated@example.com","age":30}'
```

### Delete User
```bash
curl -X DELETE http://localhost:3000/api/users/1
```

## 💻 Cara Menggunakan UI

1. Buka browser dan akses: `http://localhost:3000/index.html`
2. **Tambah User**: Isi form "Tambah User Baru" dan klik "Tambah User"
3. **Lihat Daftar User**: Tabel akan menampilkan semua user
4. **Update User**: Klik tombol "✏️ Update" pada user yang ingin diubah
5. **Hapus User**: Klik tombol "🗑️ Hapus" pada user yang ingin dihapus

## 📝 Catatan

- Data disimpan di memory (array), sehingga akan hilang saat server direstart
- Untuk production, gunakan database seperti MongoDB, PostgreSQL, atau MySQL
- Port default: 3000 (bisa diubah di server.js)

## 👨‍🎓 Untuk Keperluan Tugas Kuliah

Project ini dibuat dengan struktur sederhana dan mudah dipahami untuk keperluan pembelajaran:
- Backend menggunakan Express.js dengan routing yang jelas
- Frontend menggunakan Vanilla JavaScript tanpa framework
- Semua operasi CRUD terimplementasi lengkap
- UI interaktif untuk demonstrasi UPDATE data

---

**Dibuat untuk tugas Automation Testing - Semester 5**
# WebserviceAT
