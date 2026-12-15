# Dataset InaTRC

Eksperimen memakai dataset **InaTRC Indonesia Toll Road Vehicle Classification Dataset**, bukan data baru. Dataset ini karya orang lain, sehingga berkas penuhnya tidak diubah dan sumber aslinya harus dikutip.

| | |
|---|---|
| Sumber asli | Mendeley Data V1, DOI [10.17632/kddgphck3b.1](https://doi.org/10.17632/kddgphck3b.1) |
| Penulis | Chasanah dkk., dipublikasikan 22 April 2025 |
| Lisensi | CC BY 4.0 (boleh disebarkan ulang dengan atribusi) |
| Isi | 3.250 frame kamera lalu lintas, 34.408 kotak anotasi, label format YOLO |
| Kelas | G1 non-truk · G2 truk 2 gandar · G3 truk 3 gandar · G4 truk 4 gandar · G5 truk ≥5 gandar |
| Split resmi | 2.600 latih / 325 validasi / 325 uji (dipakai sebagai protokol pembanding) |

## Cara memperoleh

1. **Dari repositori ini:** unduh `InaTRC_Indonesia_Toll_Road_Vehicle_Classification_Dataset.zip` pada halaman **Releases** repositori (`https://github.com/Muzanni23/UAS-ACV_Perbandingan-ConvNeXt-DeiT-III-Swin-V2_InaTRC_AHMAD_MUZANNI-251012000041/releases`). Berkas ini sama dengan yang dipakai notebook.
2. **Dari sumber asli:** unduh dari Mendeley Data (tautan DOI di atas).

Berkas `InaTRC_Indonesia_Toll_Road_Vehicle_Classification_Dataset.zip` berukuran 222 MB (3.250 gambar `.jpg` + 3.250 label `.txt`), struktur `train/ val/ test/` masing-masing berisi `images/` dan `labels/`.

SHA-256: `98ca8df90167a525eb60e123f8b31c33d16486b13d9f13a812dc3af9eb39b860`

Letakkan zip di `/content` (Colab) atau di folder Drive proyek. Notebook mencari berkas `*.zip` di dua lokasi itu dan meminta unggah bila tidak ada.

## Isi folder ini

- `README.md` — berkas ini.

## Atribusi

> Chasanah dkk. (2025). InaTRC. Mendeley Data, V1. https://doi.org/10.17632/kddgphck3b.1 (CC BY 4.0)

