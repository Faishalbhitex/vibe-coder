
# Dokumentasi Teknis: Calculator Tool

Dokumen ini menjelaskan implementasi teknis dari `calculatorTool` yang dibuat menggunakan Genkit dan TypeScript.

## 1. Struktur File
- **`src/index.ts`**: Menginisialisasi Genkit dan mengekspor instance `ai`.
- **`src/calculator.ts`**: Berisi semua logika dan definisi untuk tool kalkulator.
- **`src/calculator.test.ts`**: Berisi tes untuk `calculatorTool`.

## 2. Skema Input (`inputSchema`)
Tool ini menggunakan `zod` untuk validasi input yang ketat. Skema input (`calculatorSchema`) didefinisikan untuk menerima objek dengan properti berikut:
- `a` (`number`): Angka pertama untuk operasi.
- `b` (`number`): Angka kedua untuk operasi.
- `operator` (`enum`): String yang mewakili operasi matematika (`+`, `-`, `*`, `/`).

## 3. Logika Operasi
Logika utama berada di dalam fungsi *handler* dari `defineTool`. Sebuah `switch` statement digunakan untuk memilih operasi berdasarkan nilai `operator`:
- **Kasus `+`**: Menjumlahkan `a` dan `b`.
- **Kasus `-`**: Mengurangkan `b` dari `a`.
- **Kasus `*`**: Mengalikan `a` dan `b`.
- **Kasus `/`**: Membagi `a` dengan `b`.

## 4. Penanganan Kesalahan (Error Handling)
Satu-satunya penanganan kesalahan khusus yang diimplementasikan adalah untuk mencegah pembagian dengan nol.
- **Kondisi**: Sebelum melakukan operasi pembagian, ada pengecekan `if (b === 0)`.
- **Aksi**: Jika kondisi terpenuhi, sebuah `Error` dilemparkan dengan pesan: "Kesalahan: Pembagian dengan nol tidak diizinkan." Ini memastikan tool tidak akan gagal secara tak terduga dan memberikan umpan balik yang jelas.

## 5. Pengujian
Pengujian dilakukan menggunakan `vitest`. File `src/calculator.test.ts` berisi tes untuk setiap operasi dan untuk kasus pembagian dengan nol. Tes dijalankan dengan memanggil fungsi `run` pada `calculatorTool` dan memeriksa hasilnya.
