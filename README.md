# Perbandingan ConvNeXt, DeiT III, dan Swin V2 pada Klasifikasi Golongan Kendaraan Gerbang Tol

**Ujian Akhir Semester · Advanced Computer Vision · Magister Teknik Informatika, Universitas Pamulang**

| | |
|---|---|
| Penyusun | **AHMAD MUZANNI** |
| NIM | **251012000041** |
| Dosen | Dr. Arya Adhyaksa Waskita |
| Dataset | InaTRC (Chasanah dkk., 2025), CC BY 4.0 |

**Halaman hasil interaktif:** https://Muzanni23.github.io/UAS-ACV_Perbandingan-ConvNeXt-DeiT-III-Swin-V2_InaTRC_AHMAD_MUZANNI-251012000041/

## Isi repositori (sesuai persyaratan dosen)

| No | Berkas yang diminta | Lokasi |
|---|---|---|
| 1 | Notebook lengkap yang sudah dijalankan | [`notebooks/UAS_ACV_InaTRC.ipynb`](notebooks/UAS_ACV_InaTRC.ipynb) |
| 2 | Laporan akademik resmi UNPAM | [`laporan/`](laporan/) |
| 3 | Dataset yang dipakai | [`data/`](data/) (zip penuh pada [Releases](https://github.com/Muzanni23/UAS-ACV_Perbandingan-ConvNeXt-DeiT-III-Swin-V2_InaTRC_AHMAD_MUZANNI-251012000041/releases)) |
| 4 | File presentasi (PPT) | [`presentasi/`](presentasi/) |

Tambahan: [`hasil/`](hasil/) (tabel hasil dalam CSV), [`docs/`](docs/) (sumber halaman interaktif GitHub Pages).

## Ringkasan temuan

Tiga arsitektur dari tiga keluarga (konvolusi, transformer biasa, transformer hierarkis) dilatih dengan satu resep yang sama pada 34.408 crop kendaraan, dengan tiga seed. Protokol utama memakai **split blok** karena frame bertetangga pada split resmi hampir identik.

| Model | Macro-F1 uji (CI 95% cluster bootstrap) | Parameter | Latensi (ms/gambar) |
|---|---|---|---|
| DeiT III-S | 0,806 [0,747 ; 0,847] | 21,7 juta | 1,03 |
| ConvNeXt-T | 0,801 [0,741 ; 0,842] | 27,8 juta | 1,57 |
| SwinV2-T | 0,783 [0,722 ; 0,830] | 27,6 juta | 3,65 |
| Random Forest (ukuran kotak) | 0,291 [0,270 ; 0,314] | — | — |

1. **Tidak ada model yang terbukti lebih baik.** Interval kepercayaan ketiga selisih berpasangan memuat nol (ConvNeXt−DeiT −0,005; ConvNeXt−Swin +0,018; DeiT−Swin +0,023). Pembeda yang tersisa adalah biaya komputasi, yang bercampur dengan ukuran input (Swin V2: 256 px; lainnya 224 px).
2. **Ketiganya jauh di atas baseline ukuran kotak** (selisih +0,512; CI 95% 0,449 ; 0,564).
3. **Pembobotan kelas menurunkan macro-F1** ConvNeXt-T dari 0,801 ke 0,770 (selisih −0,031; CI 95% −0,056 ; −0,008).
4. **Kesalahan terbesar ada di antara golongan truk bertetangga**, terutama G3 yang diprediksi sebagai G2. Recall G3 naik seiring ukuran crop (0,37 pada 16–31 px menjadi 0,80 pada ≥64 px untuk ConvNeXt-T), konsisten dengan resolusi sebagai pembatas, tetapi belum membuktikannya.
5. **Pengaruh kebocoran frame terhadap skor tidak terdeteksi** (split resmi 0,786 vs blok 0,796, rata-rata tiga model), tetapi interval kepercayaan tiap skor selebar sekitar 0,10 dan G4 hanya 37 crop pada data uji blok, sehingga selisih kecil tidak dapat dibedakan dari derau.

### Batasan

Hanya klasifikasi crop dari kotak anotasi (deteksi tidak diteliti); satu dataset dari satu kamera; tiga model berukuran kecil dengan bobot awal ImageNet-1k; satu resep latih tanpa penyetelan hiperparameter. Bobot hasil latih tidak disimpan, sehingga demo prediksi memerlukan pelatihan ulang.

## Cara menjalankan

1. Unduh dataset (lihat [`data/README.md`](data/README.md)).
2. Buka notebook di Google Colab dengan GPU: [![Buka di Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Muzanni23/UAS-ACV_Perbandingan-ConvNeXt-DeiT-III-Swin-V2_InaTRC_AHMAD_MUZANNI-251012000041/blob/main/notebooks/UAS_ACV_InaTRC.ipynb)
3. Jalankan semua sel. Konfigurasi tetap: `SEEDS = [0, 1, 2]`, 8 epoch, batch 64, AdamW (lr 1e-4, weight decay 0,05), `SPLIT_SEED = 2026`, 1.000 resampel bootstrap.

Notebook di repositori ini adalah hasil eksekusi nyata (Google Colab, Tesla T4, python 3.13, torch 2.14.1, timm 1.0.31); semua keluaran sel sudah tersimpan dan bisa dibaca langsung di GitHub. Jalur di dalam notebook mengacu pada Google Drive penyusun (`/content/drive/MyDrive/UNPAM/...`) dan perlu disesuaikan bila dijalankan di tempat lain.

## Model

| Model | Checkpoint (timm) | Lisensi bobot |
|---|---|---|
| ConvNeXt-T | `convnext_tiny.fb_in1k` | Apache-2.0 |
| DeiT III-S | `deit3_small_patch16_224.fb_in1k` | Apache-2.0 |
| SwinV2-T | `swinv2_tiny_window8_256.ms_in1k` | MIT |

## Sitasi

Dataset: Chasanah dkk. (2025). InaTRC. Mendeley Data, V1. [doi:10.17632/kddgphck3b.1](https://doi.org/10.17632/kddgphck3b.1) (CC BY 4.0).

Repositori ini: lihat [`CITATION.cff`](CITATION.cff).

## Lisensi

Kode dan hasil analisis: MIT ([`LICENSE`](LICENSE)). Dataset: CC BY 4.0 oleh penulis aslinya.
