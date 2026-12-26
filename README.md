# SplitBill Mini — Studi Kasus CI/CD

[![CI/CD Pipeline](https://github.com/Adibmaros/studi-kasus-ci-cd/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/Adibmaros/studi-kasus-ci-cd/actions/workflows/ci-cd.yml)

Aplikasi kalkulator patungan sederhana (*zero-dependency*) menggunakan HTML, CSS, dan Vanilla JavaScript (ES Modules) sebagai studi kasus nyata penerapan **CI/CD (Continuous Integration & Continuous Deployment)** dengan **GitHub Actions** dan **GitHub Pages**.

> **Live Demo:** [https://adibmaros.github.io/studi-kasus-ci-cd/](https://adibmaros.github.io/studi-kasus-ci-cd/)

---

## Alur Pipeline CI/CD

```mermaid
flowchart LR
    A["Push / PR ke main"] --> B["Job 1: test (CI)<br/>node --test"]
    B -- "Gagal" --> C["Deploy di-skip & Merge PR diblokir<br/>Situs live tetap aman"]
    B -- "Lolos & Push ke main" --> D["Job 2: deploy (CD)<br/>Kemas file publik & Deploy ke Pages"]
    B -- "Lolos & Pull Request" --> E["PR siap di-merge<br/>(Belum deploy)"]
```

1. **Continuous Integration (`test`)**: Setiap ada `push` atau `pull_request` ke branch `main`, GitHub Actions menjalankan unit test bawaan Node.js (`node --test`) di runner `ubuntu-latest`.
2. **Continuous Deployment (`deploy`)**: Job `deploy` memiliki aturan `needs: test` dan `if: github.event_name == 'push' && github.ref == 'refs/heads/main'`. Hanya file web publik (`index.html`, `style.css`, `src/`) yang dikemas dan diunggah ke GitHub Pages.

---

## Menjalankan Tes Secara Lokal

Pastikan Node.js (v18+) terpasang, lalu jalankan:

```bash
npm test
```

---

## 4 Skenario Simulasi Studi Kasus

Berikut 4 skenario yang disimulasikan pada repository ini menggunakan **GitHub Actions** dan **GitHub Pages** (Source: **GitHub Actions**):

1. **Deploy Awal (Hijau)**
   Push ke `main` memicu job `test` lalu `deploy` sehingga aplikasi langsung tayang.
2. **Branch Protection & PR Gagal (Merah)**
   Aktifkan *Branch Protection / Ruleset* pada `main` (wajib lewat PR + wajib lolos status check `Run Unit Tests`). Buat branch baru, ubah logika di `src/calculator.js` hingga bug muncul, lalu buka PR—tombol merge akan terkunci otomatis.
3. **Perbaiki Bug & Auto-Deploy (Hijau)**
   Perbaiki kode pada PR yang sama. Setelah `test` lolos dan PR di-merge ke `main`, `deploy` berjalan otomatis memperbarui Live Demo.
4. **Simulasi Bug Lolos + Rollback Cepat (Revert)**
   Buat PR yang memutus fungsi UI (misalnya mengubah ID tombol di `index.html` sehingga unit test tetap lolos), merge ke `main`, lalu gunakan tombol **Revert** di halaman PR GitHub untuk memulihkan aplikasi melalui pipeline CI/CD yang sama.

---

## Inspirasi

Studi kasus ini terinspirasi dari video YouTube [Give Me 27 Minutes, I'll Make CI/CD Click Forever](https://www.youtube.com/watch?v=ySw7u7Zn_P4&t=133s) dan diadaptasi menjadi implementasi nyata.
