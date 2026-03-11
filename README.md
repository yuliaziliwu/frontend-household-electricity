# Household Electricity Usage Monitoring System

## Deskripsi Sistem

Household Electricity Usage Monitoring System adalah aplikasi web yang digunakan untuk membantu pengguna memantau dan memperkirakan penggunaan listrik di rumah. Sistem ini memungkinkan pengguna mencatat perangkat elektronik yang dimiliki beserta konsumsi daya (watt), lalu melakukan pelaporan penggunaan listrik harian.

Data yang dimasukkan pengguna akan direkap oleh sistem dan ditampilkan dalam bentuk grafik dan tabel pivot. Di akhir bulan, sistem juga akan melakukan perhitungan estimasi biaya listrik berdasarkan penggunaan listrik yang telah dicatat.

Selain itu, sistem juga menyediakan edukasi terkait penghematan listrik dan rencana pengembangan fitur rekomendasi penghematan listrik berbasis AI.

---

## Tujuan Sistem

* Membantu pengguna mengetahui estimasi penggunaan listrik rumah tangga.
* Memberikan gambaran konsumsi listrik melalui visualisasi data.
* Membantu pengguna mengontrol penggunaan listrik agar lebih hemat.
* Memberikan estimasi biaya listrik bulanan.

---

## Alur Penggunaan Sistem

1. **Registrasi User**
   User membuat akun menggunakan email pribadi.

2. **Login User**
   User login ke sistem menggunakan akun yang telah dibuat.

3. **Input Ampere Listrik Rumah**
   User memasukkan kapasitas listrik rumah (misalnya 900VA, 1300VA, dll).

4. **Mendaftarkan Barang Elektronik**
   User memilih kategori perangkat elektronik yang tersedia di sistem lalu memasukkan besar watt perangkat tersebut.
   Setiap perangkat hanya perlu didaftarkan satu kali, tetapi dapat diedit atau ditambah kapan saja.

5. **Pelaporan Harian Penggunaan Listrik**
   Setiap hari user melakukan input perkiraan penggunaan listrik berdasarkan perangkat yang digunakan pada hari sebelumnya.

6. **Rekapitulasi Data**
   Sistem akan merekap data penggunaan listrik dan menampilkan:

   * Grafik penggunaan listrik
   * Tabel pivot penggunaan listrik

7. **Perhitungan Bulanan**
   Di akhir bulan sistem akan menghitung estimasi total penggunaan listrik dan memperkirakan biaya listrik bulanan.

---

## Fitur Sistem

### Autentikasi

* Registrasi akun
* Login
* Lupa password
* Edit profil

### Manajemen Elektronik

* Input kapasitas listrik rumah (CRUD)
* Input daftar perangkat elektronik dan watt (CRUD)
* Check harian penggunaan listrik (CRUD)

### Dashboard

* Edukasi penghematan listrik
* Chart penggunaan listrik
* Pivot data penggunaan listrik
* Prediksi pembayaran listrik bulanan
* Rekomendasi penghematan listrik (tentative)

---

## Teknologi yang Digunakan

* Frontend: React.js
* Template UI: Matx React
* Backend: REST API
* Database: SQL Database
* Chart Visualization: Chart Library

---

## Cara Instalasi Project

### 1. Clone Repository

```bash
git clone https://github.com/username/repository-name.git
```

### 2. Masuk ke Folder Project

```bash
cd frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Jalankan Aplikasi

```bash
npm start
```

Aplikasi akan berjalan di:

```
http://localhost:3000
```

---

## Struktur Fitur Utama Sistem

* Authentication Module
* Electronic Device Management
* Daily Electricity Usage Report
* Dashboard Analytics
* Monthly Electricity Cost Prediction

---

## Pengembangan Selanjutnya

Beberapa fitur yang direncanakan untuk pengembangan selanjutnya:

* Sistem rekomendasi penghematan listrik berbasis AI
* Pengiriman laporan penggunaan listrik bulanan melalui email
* Analisis penggunaan listrik berdasarkan pola penggunaan perangkat

---

## Penulis

Project ini dibuat sebagai tugas akhir pengembangan sistem monitoring penggunaan listrik rumah tangga.
