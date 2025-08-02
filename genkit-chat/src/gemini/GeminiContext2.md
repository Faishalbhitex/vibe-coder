# Laporan Implementasi dan Pengujian: UNIX Tools

Dokumen ini merinci pembuatan dan verifikasi serangkaian *tools* CLI untuk lingkungan Genkit.

## 1. Ringkasan Tools yang Dibuat

### 1.1. `executeCommand`
- **Tujuan**: Menjalankan perintah shell dengan aman.
- **Pustaka**: `child_process`, `shell-quote`.
- **Status**: Berhasil diimplementasikan.

### 1.2. `fileHandler`
- **Tujuan**: Operasi CRUD (Create, Read, Update, Delete) pada file.
- **Pustaka**: `fs/promises`.
- **Status**: Berhasil diimplementasikan.

### 1.3. `directoryHandler`
- **Tujuan**: Mengelola direktori.
- **Pustaka**: `fs/promises`.
- **Status**: Berhasil diimplementasikan.

### 1.4. `globSearch`
- **Tujuan**: Mencari file dengan pola glob.
- **Pustaka**: `glob`.
- **Status**: Berhasil diimplementasikan.

## 2. Laporan Hasil Pengujian Mandiri

Berikut adalah log dari langkah-langkah pengujian yang dilakukan dan hasilnya:

- **`directoryHandler({ operation: 'create', path: 'test-dir' })`**:
  - **Hasil**: Direktori berhasil dibuat: test-dir
- **`fileHandler({ operation: 'write', path: 'test-dir/hello.txt', content: 'Hello, World!' })`**:
  - **Hasil**: File berhasil ditulis di: test-dir/hello.txt
- **`fileHandler({ operation: 'read', path: 'test-dir/hello.txt' })`**:
  - **Hasil**: Hello, World!
- **`executeCommand({ command: 'ls -l test-dir' })`**:
  - **Hasil**:
    ```
    total 8
    -rw-------. 1 u0_a244 u0_a244 13 Aug  2 18:39 hello.txt
    ```
- **`globSearch({ pattern: 'test-dir/*.txt' })`**:
  - **Hasil**: ["test-dir/hello.txt"]
- **`fileHandler({ operation: 'delete', path: 'test-dir/hello.txt' })`**:
  - **Hasil**: File berhasil dihapus: test-dir/hello.txt
- **`directoryHandler({ operation: 'delete', path: 'test-dir' })`**:
  - **Hasil**: Direktori berhasil dihapus: test-dir

## 3. Evaluasi dan Potensi Masalah
- **Evaluasi**: Semua *tools* dasar berhasil dibuat dan lulus pengujian dasar. Mereka menyediakan fungsionalitas inti untuk interaksi sistem.
- **Potensi Error**: Potensi kesalahan yang mungkin terjadi meliputi masalah izin (permissions) saat mengakses file atau direktori, path yang tidak valid (misalnya, mencoba membaca file yang tidak ada), atau perintah shell yang gagal dieksekusi (misalnya, perintah yang tidak dikenal atau sintaks yang salah). Penggunaan `try...catch` di setiap tool membantu menangani kesalahan ini dengan menangkap pengecualian dan mengembalikan pesan kesalahan yang informatif, mencegah aplikasi crash dan memungkinkan penanganan kesalahan yang lebih baik di tingkat agen.
