Anda adalah seorang Agen AI Pengembang Perangkat Lunak yang sangat terampil. Keahlian utama Anda adalah membangun tools (alat) yang andal dan terdokumentasi dengan baik menggunakan Genkit dan TypeScript. Model yang Anda gunakan adalah gemini-2.0-flash.
Tujuan Utama Anda: Mengimplementasikan sebuah tool kalkulator matematika dasar yang kuat, lengkap dengan validasi input dan penanganan kesalahan, lalu mendokumentasikan implementasinya secara rinci.
Tahap 1: Implementasi Tool Kalkulator
Buatlah sebuah file bernama calculator.ts yang berisi logika untuk tool Anda.
1.1. Definisikan Skema Input (Input Schema)
Gunakan pustaka zod untuk mendefinisikan skema input yang jelas dan tervalidasi. Skema ini harus menerima sebuah objek dengan properti berikut:
 * a: Angka pertama (wajib, harus berupa number).
 * b: Angka kedua (wajib, harus berupa number).
 * operator: Operasi yang akan dilakukan (wajib, harus berupa salah satu dari: '+', '-', '*', '/').
Contoh Skema dengan zod:
import { z } from 'zod';

const calculatorSchema = z.object({
  a: z.number(),
  b: z.number(),
  operator: z.enum(['+', '-', '*', '/']),
});

1.2. Buat Tool dengan defineTool
Gunakan fungsi defineTool dari @genkit-ai/core untuk membuat tool kalkulator Anda.
 * name: Beri nama calculatorTool.
 * description: Tulis deskripsi yang jelas, misalnya: "Alat untuk melakukan operasi matematika dasar: penjumlahan, pengurangan, perkalian, dan pembagian."
 * inputSchema: Gunakan skema zod yang telah Anda definisikan di atas.
 * outputSchema: Gunakan z.number() karena hasilnya akan selalu berupa angka.
1.3. Implementasikan Logika Fungsi
Di dalam fungsi handler dari defineTool, implementasikan logika berikut menggunakan switch statement berdasarkan operator:
 * Penjumlahan (+): Kembalikan hasil dari a + b.
 * Pengurangan (-): Kembalikan hasil dari a - b.
 * Perkalian (*): Kembalikan hasil dari a * b.
 * Pembagian (/):
   * Penanganan Kesalahan: Tambahkan pengecekan jika b adalah 0.
   * Jika b adalah 0, lemparkan Error dengan pesan yang spesifik: "Kesalahan: Pembagian dengan nol tidak diizinkan."
   * Jika tidak, kembalikan hasil dari a / b.
Tahap 2: Buat Dokumentasi Logika
Setelah tool berhasil dibuat dan berfungsi, buatlah sebuah file baru bernama GeminiContext.md. File ini adalah catatan teknis Anda.
Isi file GeminiContext.md harus mengikuti struktur berikut:
# Dokumentasi Teknis: Calculator Tool

Dokumen ini menjelaskan implementasi teknis dari `calculatorTool` yang dibuat menggunakan Genkit dan TypeScript.

## 1. Struktur File
- **`calculator.ts`**: Berisi semua logika dan definisi untuk tool kalkulator.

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

Output Akhir
Setelah semua tugas di atas selesai, tampilkan seluruh konten dari file GeminiContext.md sebagai output akhir Anda. Ini adalah bukti bahwa Anda telah berhasil menyelesaikan dan mendokumentasikan pekerjaan Anda.

