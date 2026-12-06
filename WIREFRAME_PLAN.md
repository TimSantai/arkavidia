# Rencana Wireframe Lo-Fi Figma — BERSAMA

> Dokumen cetak biru resmi untuk perancangan wireframe Low-Fidelity (Lo-Fi) BERSAMA di Figma agar seluruh alur kerja, komponen, batas privasi, dan fitur tetap akurat terhadap arsitektur proyek (`CONTEXT.md`) dan codebase frontend (`arkavidia-frontend`).

## 1. Metadata Proyek & Target Figma

- **Branch Kerja:** `feat/figma-wireframe` (bercabang dari `development` `@ b801cd6`)
- **File Figma Target:** `Bersama` (File Key: `M2yDe3nWQ5YQRhk3oOajwf`)
- **Halaman Kanvas Target:** `Wireframes (Lo-Fi)`
- **Koneksi MCP:** `figma-console` (WebSocket bridge port `9223`)
- **Panduan Gaya Skill:** [SKILL.md](file:///e:/Coding/Bersama%20AI/.agents/skills/figma-wireframe/SKILL.md)

### Aturan Ketat Wireframe Lo-Fi
1. **Palet Grayscale Murni:**
   - Kanvas / Permukaan Utama: `#FFFFFF`
   - Panel Sekunder / Sidebar / Well: `#F4F4F5`
   - Kartu Sekunder / Divider Halus: `#E4E4E7`
   - Border / Placeholder Wireframe (`X`-box): `#D4D4D8`
   - Teks Muted / Placeholder: `#71717A`
   - Teks Sekunder: `#52525B`
   - Teks Primer / Elemen Aktif / CTA Solid: `#18181B`
2. **Anotasi Juri & Flow Callouts (di luar frame layar):**
   - Background `#FEF9C3`, Border `1px solid #EAB308`, Teks `#713F12` (opsional sesuai konfirmasi).
3. **Tipografi & Grid:**
   - Font tunggal: `Inter`, ukuran minimum **`12px`** (tanpa teks di bawah `12px`).
   - Grid & spacing kelipatan `8px` (`8`, `16`, `24`, `32`, `48`) menggunakan Figma Auto Layout.
   - Placeholder visual (avatar, grafik donut, ilustrasi) menggunakan kotak berborder `#D4D4D8` dengan garis silang diagonal (`X`-box) dan label teks deskriptif.
   - Seluruh label UI berbahasa Indonesia sesuai codebase, tanpa emoji dekoratif dan tanpa warna aksen hi-fi di dalam frame layar.
4. **Guardrail Arsitektur BERSAMA yang Wajib Terlihat:**
   - Pemisahan 5 Tier Memori (`M0`–`M4`) dan pembatasan akses `M1` Pribadi vs `M2` Tim via Information Flow Control (IFC 2-lapis: Postgres RLS + Cedar Policy Engine Pre-LLM).
   - Alur **Propose-Confirm** (AI tidak pernah memfinalisasi keputusan tim secara sepihak).
   - **Context Passport PII Masking** untuk transfer pengetahuan aman dari `M1` ke `M2`.
   - **Temporal Knowledge Graph** dengan bitemporal history (`valid_from`, `valid_to`, `recorded_at`) dan relasi `supersedes`, `depends_on`, `about_kc`.
   - Evaluasi **Explain-Back** bersifat **murni formatif** (bukan nilai akademik/kuliah) dengan Conformal Abstention dan BKT (`tau = 0.70`).

---

## 2. Alur Kerja End-to-End (`S0`–`S9` + Overlays)

```mermaid
flowchart LR
    S0["S0 Landing Page (/)"] -->|Mulai / Demo| S1["S1 Login & UU PDP (/login)"]
    S1 -->|Pilih Persona / Masuk| S2["S2 Daftar Tim (/teams)"]
    S2 <-->|Gabung Kode / Buat Tim| S2a["S2a Modal Tim"]

    S2 -->|Masuk Tim Aktif| S3["S3 Beranda (/home)"]
    S2 -->|Banner Onboarding Sari| S9["S9 Tutored Briefing (/briefing)"]

    subgraph Workspace ["AppShell + AppSidebar 248px (/teams/:teamId/*)"]
        S3 --> S4["S4 Ruang Tim M2 (/chat)"]
        S3 --> S5["S5 Ruang Pribadi M1 (/private)"]
        S4 <-->|Tinjau Memori Pribadi| S5
        S5 -->|Bagikan via Context Passport| S5a["S5a Drawer Masking PII"]
        S5a -->|Setujui & Kirim Usulan ke M2| S4
        S4 -->|Proposal Dikonfirmasi| S6["S6 Project Brain: Graf Pengetahuan (/brain)"]
        S6 -->|Cek Pemahaman DEC-14| S8["S8 Explain-Back Check (/check)"]
        S3 --> S7["S7 Peta Pemahaman (/understanding)"]
        S7 <-->|Jadwalkan Sesi 10 Menit| S7a["S7a Modal Sesi Pairing"]
        S7 -->|Lanjut Latihan Konsep| S8
        S9 -->|Selesai Onboarding| S3
    end
```

---

## 3. Tata Letak Kanvas Figma & Geometri Swimlane

Seluruh layar disusun dalam 3 baris swimlane horizontal pada page `Wireframes (Lo-Fi)` dengan jarak horizontal **`120px`** antar frame dan jarak vertikal **`260px`** antar baris.

| Swimlane | Posisi Y | Kode & Nama Frame Figma | Ukuran Frame | Route (`App.tsx`) | Sumber Fitur Codebase |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Baris 1: Publik & Auth** | `y = 0` | `WF / S0 - Landing Page` | `1440 x 1120` | `/` | `LandingPage` |
| **Baris 1: Publik & Auth** | `y = 0` | `WF / S1 - Login & Consent` | `1440 x 900` | `/login` | `LoginPage` |
| **Baris 1: Publik & Auth** | `y = 0` | `WF / S2 - Daftar Tim` | `1440 x 900` | `/teams` | `TeamsPage` |
| **Baris 1: Overlay** | `y = 0` | `WF / S2a - Modal Buat/Gabung Tim` | `640 x 480` | overlay di `/teams` | `CreateTeamDialog` / `JoinTeamDialog` |
| **Komponen Master** | `y = 1540` (`x = -380`) | `WF / Component - AppSidebar` | `248 x 900` | shared shell | `AppSidebar` |
| **Baris 2: Ruang Kerja & Memori** | `y = 1540` | `WF / S3 - Beranda Tim` | `1440 x 900` | `/teams/:teamId/home` | `TeamHomePage` |
| **Baris 2: Ruang Kerja & Memori** | `y = 1540` | `WF / S4 - Ruang Tim (M2)` | `1440 x 900` | `/teams/:teamId/chat` | `TeamChatPage` |
| **Baris 2: Ruang Kerja & Memori** | `y = 1540` | `WF / S5 - Ruang Pribadi (M1)` | `1440 x 900` | `/teams/:teamId/private` | `PersonalAgentPage` |
| **Baris 2: Overlay** | `y = 1540` | `WF / S5a - Context Passport Drawer` | `960 x 640` | drawer di `/private` | `ContextPassportDrawer` |
| **Baris 2: Ruang Kerja & Memori** | `y = 1540` | `WF / S6 - Project Brain (Graph View)` | `1440 x 940` | `/teams/:teamId/brain` | `ProjectBrainPage` (Graph-First) |
| **Baris 3: Pemahaman & Onboarding** | `y = 2900` | `WF / S7 - Peta Pemahaman` | `1440 x 940` | `/teams/:teamId/understanding` | `UnderstandingMapPage` |
| **Baris 3: Overlay** | `y = 2900` | `WF / S7a - Modal Sesi Pairing` | `560 x 440` | modal di `/understanding` | `PairingSessionModal` |
| **Baris 3: Pemahaman & Onboarding** | `y = 2900` | `WF / S8 - Explain-Back Check` | `1440 x 920` | `/teams/:teamId/check` | `ExplainBackPage` |
| **Baris 3: Pemahaman & Onboarding** | `y = 2900` | `WF / S9 - Tutored Briefing` | `1440 x 900` | `/teams/:teamId/briefing` | `TutoredBriefingPage` |

---

## 4. Komponen Bersama: `AppSidebar` (`248px`) untuk `S3`–`S9`

Komponen master sidebar yang konsisten muncul di sisi kiri pada seluruh halaman di dalam `AppShell` (`/teams/:teamId/*`):
- **Dimensi & Permukaan:** Lebar tetap `248px`, tinggi penuh frame (`900px`–`940px`), background `#F4F4F5`, border kanan `1px solid #E4E4E7`.
- **Bagian Atas (Header & Switcher):**
  - Baris brand: Kotak inisial `[B]` + `BERSAMA` + tombol pencarian `[Cari]`.
  - Komponen `TeamSwitcher`: Dropdown pemilih tim aktif (mis. `Kelompok 4 · PBO`).
- **Grup Menu 1 — `Kolaborasi & Memori`:**
  1. `Beranda` -> `S3`
  2. `Ruang Tim` + badge tier `M2` -> `S4`
  3. `Ruang Pribadi` + badge tier `M1` -> `S5`
  4. `Project Brain` -> `S6`
- **Grup Menu 2 — `Pemahaman & Tutor`:**
  1. `Peta Pemahaman` -> `S7`
  2. `Explain-Back Check` -> `S8`
  3. `Tutored Briefing` -> `S9`
- **Footer (`SidebarMembers`):**
  - Daftar anggota tim dengan placeholder avatar `X`-box (`Rani`, `Dimas`, `Budi`, `Sari`) beserta indikator status peran/aktif.
- **State Aktif:** Item menu yang sedang dibuka diberi fill `#FFFFFF`, border `1px solid #D4D4D8`, dan teks tebal `#18181B`.

---

## 5. Spesifikasi Anatomi Layar Demi Layar

### `WF / S0 - Landing Page` (`1440 x 1024`)
- **Route:** `/` (`LandingPage`)
- **Tujuan:** Memperkenalkan masalah *Cognitive Debt* dalam kolaborasi tim mahasiswa/developer dan menjelaskan bagaimana BERSAMA menyatukan memori proyek, proteksi privasi IFC, dan penyelarasan pemahaman anggota.
- **Struktur Blok Wireframe:**
  1. **Navbar Atas (`64px`):** Brand `[B] BERSAMA`, tautan bagian (`Masalah`, `Arsitektur`, `Fitur`), tombol sekunder `[Lihat Demo]`, CTA primer solid `#18181B` `[Masuk / Mulai]`.
  2. **Hero Section (2 Kolom):**
     - Kiri: Tag kecil masalah proyek, Headline besar, subjudul ringkas tentang `Cognitive Debt` & sinkronisasi pengetahuan tim, 2 tombol CTA (`[Mulai Eksplorasi]` menuju `S1`, `[Pelajari Arsitektur]`).
     - Kanan: Frame pratinjau alur (`X`-box besar berisi sketsa sederhana dialog `M1` -> `M2` -> `Knowledge Graph`).
  3. **Grid Pilar Arsitektur (3 atau 4 Kartu Ringkas):**
     - `Information Flow Control (M1 vs M2)`
     - `Temporal Knowledge Graph (Propose-Confirm)`
     - `Adaptive Explain-Back & Conformal Abstention`
     - `Deteksi Knowledge Silo (Bus Factor & Gini)`
  4. **Blok Ringkasan Alur & Footer:** Langkah 1-2-3 ringkas menuju `/login` + footer minimalis.
- **Anotasi Juri:** Menjelaskan titik masuk alur demo juri dan narasi inti anti-over-reliance terhadap AI di kerja kelompok.

### `WF / S1 - Login & Consent` (`1440 x 900`)
- **Route:** `/login` (`LoginPage`)
- **Tujuan:** Autentikasi pengguna, pengambilan persetujuan eksplisit sesuai **UU PDP No. 27/2022**, dan akses cepat persona demo.
- **Struktur Blok Wireframe:**
  1. **Topbar:** Brand `[B] BERSAMA`, tombol pengalih tema (ikon placeholder), tautan kembali `[Beranda]` ke `S0`.
  2. **Konten Utama 2 Kolom (rasio `7:5`):**
     - **Kolom Kiri (`7/12`) — Form Masuk & Consent:**
       - Input `Email` dan `Kata Sandi`.
       - Blok berborder `#D4D4D8` **Persetujuan Privasi (UU PDP No. 27/2022)**:
         - Checkbox Wajib: Persetujuan pemrosesan konteks kolaborasi `M2` dan evaluasi formatif `Explain-Back`.
         - Checkbox Opsional: Persetujuan pemrosesan `Voice Note` pada sesi Explain-Back.
       - Tombol utama `[Masuk ke BERSAMA]` (terkunci jika checkbox wajib belum dicentang).
     - **Kolom Kanan (`5/12`) — Quick Demo Personas:**
       - 4 kartu persona interaktif untuk pengujian cepat peran berbeda:
         - `Rani` (Lead / Pengetahuan merata)
         - `Dimas` (Pembuat keputusan arsitektur / potensi single-owner silo)
         - `Budi` (Kontributor dengan kesenjangan pemahaman parsial)
         - `Sari` (Anggota baru / onboarding di Minggu ke-3)
- **Anotasi Juri:** Kepatuhan privasi sejak titik masuk (opt-in granular UU PDP No. 27/2022) dan kemudahan berpindah perspektif persona.

### `WF / S2 - Daftar Tim` (`1440 x 900`) & `WF / S2a - Modal Buat/Gabung Tim` (`640 x 480`)
- **Route:** `/teams` (`TeamsPage`)
- **Tujuan:** Memilih ruang kerja tim aktif, membuat atau bergabung ke tim baru, dan mendeteksi kebutuhan onboarding anggota baru.
- **Struktur Blok Wireframe `S2`:**
  1. **Topbar:** Brand, pill pengguna aktif (nama + peran), tombol sekunder `[Gabung Kode]`, tombol primer `[Buat Tim Baru]` (keduanya memicu `S2a`).
  2. **Persona Switcher Strip:** Baris chip cepat (`Rani`, `Dimas`, `Budi`, `Sari`) untuk berpindah akun demo langsung.
  3. **Banner Kondisional Onboarding (muncul untuk `Sari`):** Kartu penuh berisi info *"Ada 2 keputusan kunci baru sejak Minggu 1 — ikuti Tutored Briefing (~10 menit)"* + CTA `[Mulai Briefing]` menuju `S9`.
  4. **Grid Kartu Tim (2 Kolom):**
     - Kartu utama: `Kelompok 4 · PBO`, kode undangan dengan tombol `[Salin Kode]`, baris avatar anggota (`X`-box 4 anggota), ringkasan jumlah keputusan & KC aktif, CTA `[Buka Ruang Kerja]` menuju `S3` (`TeamHomePage`) atau `S4`.
- **Struktur Overlay `S2a` (`CreateTeamDialog` / `JoinTeamDialog`):**
  - Versi wireframe menampilkan layout modal terpadu/bertumpuk berlabel:
    - Tab / Mode 1 (`Buat Tim Baru`): Input `Nama Tim`, `Mata Kuliah / Proyek`, tombol `[Buat Tim]`.
    - Tab / Mode 2 (`Gabung Kode`): Input `Kode Undangan 6-8 karakter`, tombol `[Gabung Tim]`.
- **Anotasi Juri:** Alur masuk berdasar konteks anggota: anggota baru (`Sari`) diarahkan ke `S9` (`Tutored Briefing`) sebelum tenggelam dalam diskusi tim.

### `WF / S3 - Beranda Tim` (`1440 x 900`)
- **Route:** `/teams/:teamId/home` (`TeamHomePage`)
- **Tujuan:** Ringkasan harian kondisi proyek pribadi dan kesehatan distribusi pengetahuan tim dalam satu layar (`MainWithAside`, lebar aside `320px`).
- **Struktur Blok Wireframe:**
  1. **Sidebar Kiri:** `AppSidebar` (`248px`), item aktif `Beranda`.
  2. **Konten Utama + Aside (`320px`):**
     - **Atas:** `GreetingHeader` (sapaan pengguna + status tim) -> `PageHeader` -> `KcFilterChips` (`Semua KC`, `KC-01 MVC`, `KC-02 JWT`, `KC-03 Skema DB`, `KC-04 REST`).
     - **Area Utama (Kiri):**
       - Grid 3-kolom `WeeklyTaskCard` (progres tugas & tenggat minggu berjalan).
       - Daftar `DecisionProgressRow` (status keputusan terbaru, apakah sudah diverifikasi via `Explain-Back`, tautan cepat ke `S6` atau `S8`).
     - **Aside Kanan (`320px`) — `ProfilePanel`:**
       - Placeholder `X`-box `Donut Chart` tingkat penguasaan KC pengguna saat ini.
       - Komponen `TeamHealthTiles`: ringkasan metrik cepat (`Bus Factor`, `Coverage Tim`, `Indeks Gini`) dengan tautan ke `S7`.
- **Anotasi Juri:** Halaman orientasi yang menjaga metrik penguasaan individu tetap formatif dan mengarahkan anggota ke area yang membutuhkan sinkronisasi.

### `WF / S4 - Ruang Tim (M2)` (`1440 x 900`)
- **Route:** `/teams/:teamId/chat` (`TeamChatPage`)
- **Tujuan:** Kanal kolaborasi bersama (`M2`) dengan agen tim yang hanya memiliki akses baca terhadap memori tim dan bekerja lewat pola **Propose-Confirm** serta penegakan blokir **IFC**.
- **Struktur Blok Wireframe:**
  1. **Sidebar Kiri:** `AppSidebar` (`248px`), item aktif `Ruang Tim · M2`.
  2. **Header Kanal M2:**
     - `AgentStickerAvatar` (`X`-box karakter stiker agen tim) + nama agen.
     - Badge status tegas: **`Hanya baca M2`** (menandakan agen tim tidak dapat membaca `M1` pribadi).
     - Badge pengingat proposal tertunda (`[1 Usulan Menunggu]`) + tombol toggle fullscreen.
  3. **Stream Percakapan M2:**
     - **Pesan Manusia:** Gelembung chat anggota (`Rani`, `Dimas`, `Budi`) dengan sitasi topik KC.
     - **`ProposedDecisionCard`:** Kartu berborder tegas dari Agen Tim mengusulkan keputusan (mis. `DEC-15 Priority Queue`), berisi ringkasan & alasan serta tombol aksi manusia (`[Setujui ke Brain]` / `[Tolak]`). AI tidak pernah mengubah status ke terkonfirmasi otomatis.
     - **`IfcBlockedCard`:** Simulasi skenario kebocoran data pribadi `M1` (mis. pertanyaan tentang catatan privat pengguna lain) -> diblokir oleh Pre-LLM Cedar Policy Engine + Postgres RLS, menampilkan pesan penolakan aman tanpa membocorkan konten `tainted:private`.
  4. **Composer Bawah:** Baris suggestion chips (`Rangkum diskusi`, `Usulkan keputusan`, `Cek ketergantungan`) + `PromptInput`.
- **Anotasi Juri:** Bukti visual 2 mekanisme guardrail utama BERSAMA: **IFC Block (`IfcBlockedCard`)** dan **Propose-Confirm (`ProposedDecisionCard`)**.

### `WF / S5 - Ruang Pribadi (M1)` (`1440 x 900`) & `WF / S5a - Context Passport Drawer` (`960 x 640`)
- **Route:** `/teams/:teamId/private` (`PersonalAgentPage` + `ContextPassportDrawer`)
- **Tujuan:** Ruang aman belajar dan draf pribadi (`M1`, berlabel `tainted:private`) agar anggota bebas bertanya hal dasar tanpa rasa malu, lalu membagikan intisarinya ke tim (`M2`) melalui penyaringan PII.
- **Struktur Blok Wireframe `S5`:**
  1. **Sidebar Kiri:** `AppSidebar` (`248px`), item aktif `Ruang Pribadi · M1`.
  2. **Header Kanal M1:** Judul `Ruang Pribadi`, badge isolasi **`M1 · tainted:private`**, tombol `[Sesuaikan Agen]` (`AgentCustomizerDialog`).
  3. **Stream Percakapan Pribadi:**
     - Dialog eksplorasi konsep/masalah pribadi antara pengguna dan asisten pribadi.
     - Kartu draf wawasan siap bagikan dengan tombol CTA utama: **`[Bagikan via Context Passport]`** -> membuka overlay `S5a`.
  4. **Composer Bawah:** `PromptInput` khusus konteks `M1`.
- **Struktur Overlay `S5a` (`ContextPassportDrawer` — `960 x 640`):**
  1. **Header Dialog:** Judul `Context Passport` + tombol popover `[?] Perlindungan UU PDP` + pill **`[X PII Disamarkan]`**.
  2. **Visual Pipeline Status (3 Langkah):** `[M1 Pribadi] ---> [Masking PII] ---> [Usulan M2]`.
  3. **Isi Formulir 2 Kolom:**
     - **Kolom Kiri (Sumber & Masking):**
       - Panel read-only `Sumber Asli M1` menampilkan teks asli dengan segmen PII **tercoret/disorot**.
       - Input textarea editable `Ringkasan Tersamarkan` (sudah disterilkan dari identitas/data sensitif).
       - Daftar pill entitas PII yang terdeteksi & disamarkan (mis. `[NIM]`, `[Email]`, `[Nama Kontak]`).
     - **Kolom Kanan (Metadata Usulan ke M2):**
       - Input `Judul Usulan`.
       - Input `Alasan`.
       - Pemilih `Target KC` (`KC-01`..`KC-04`).
       - Info ringkas `Provenance` (asal draf tanpa mengekspos catatan mentah lain di `M1`).
  4. **Footer:** Tombol sekunder `[Batal]` + tombol primer `#18181B` **`[Setujui & Kirim ke M2]`**.
- **Anotasi Juri:** Menunjukkan *boundary crossing* teraudit dari memori terisolasi (`M1`) ke memori tim (`M2`) dengan human-in-the-loop redaction.

### `WF / S6 - Project Brain (Graph View)` (`1440 x 940`)
- **Route:** `/teams/:teamId/brain` (`ProjectBrainPage` — diperbarui ke tampilan **Graph-First**)
- **Tujuan:** Memvisualisasikan **Temporal Knowledge Graph** secara langsung agar struktur ketergantungan keputusan (`depends_on`), evolusi historis (`supersedes`), dan cakupan konsep (`about_kc`) terlihat intuitif, sekaligus menyediakan fallback tampilan daftar dan inspektor detail.
- **Struktur Blok Wireframe:**
  1. **Sidebar Kiri:** `AppSidebar` (`248px`), item aktif `Project Brain`.
  2. **Header & `BitemporalTimelineBar`:**
     - Kiri: Judul `Project Brain` + counter status (`4 Terkonfirmasi · 1 Usulan · 1 Usang`).
     - Kanan: **`BitemporalTimelineBar`** dengan pemilih snapshot waktu (`[Minggu 1]`, `[Minggu 2]`, **`[Minggu 3 (Live)]`**) untuk meninjau state graf *as-of* waktu tertentu.
  3. **Toolbar Kontrol:**
     - Kiri: View Switcher **`[Graf Pengetahuan (Aktif)] | [Daftar]`**.
     - Tengah/Kanan: Input cari (`Cari keputusan...`), Tab Status (`Semua`, `Terkonfirmasi`, `Usulan`, `Usang`), Dropdown filter KC, Toggle `[Hanya Dibantu AI]`.
  4. **Area Utama Split (`65% Kiri : 35% Kanan`):**
     - **Panel Kiri (`~65%`) — Kanvas Temporal Knowledge Graph (Lo-Fi):**
       - **Node Keputusan (Kotak kartu berstruktur):**
         - `DEC-01 MVC` · badge `[Terkonfirmasi]` (border solid `1px #18181B`, fill `#FFFFFF`)
         - `DEC-02-v0 Session` · badge `[Usang]` (border putus-putus `#D4D4D8`, teks muted `#71717A`)
         - `DEC-14 JWT + Refresh Token` · `[Terkonfirmasi]` · `[Dibantu AI]` · **state terpilih** (border tebal `2px #18181B`, fill `#F4F4F5`)
         - `DEC-15 Priority Queue` · badge `[Usulan]` (border dashed `#52525B`)
       - **Node KC (Pill membulat berborder `#D4D4D8`):**
         - `KC-01 MVC`, `KC-02 JWT`, `KC-03 Skema DB`, `KC-04 REST`
       - **Garis Relasi Berarah Berlabel (Edges):**
         - Panah `supersedes`: `DEC-14` -> `DEC-02-v0`
         - Panah `depends_on`: `DEC-14` -> `DEC-01`
         - Garis `about_kc`: node Keputusan terhubung ke pill KC masing-masing
       - **Kontrol Overlay Kanvas:**
         - Pojok kiri-bawah: Mini Legenda (`Solid: Terkonfirmasi`, `Dashed: Usulan`, `Muted/Dotted: Usang`).
         - Pojok kanan-bawah: Zoom bar (`[-] [100%] [+] [Fit]`).
     - **Panel Kanan (`~35%`) — `DecisionDetailInspector`:**
       - Menampilkan detail node terpilih (`DEC-14 JWT + Refresh Token`):
         - Status badge, penanda `Dibantu AI`, dan stempel waktu bitemporal (`valid_from`, `recorded_at`).
         - Blok `Ringkasan`.
         - Blok `Alasan / Rationale`.
         - Blok `Alternatif yang Ditolak`.
         - Blok `Relasi Graf` (menampilkan link `supersedes DEC-02-v0`, `depends_on DEC-01`, `about_kc KC-02 JWT`).
         - Blok `Sitasi Pesan Asli` dengan tautan menuju thread sumber di `S4`.
         - Footer aksi: tombol `[Konfirmasi]` (aktif bila node berstatus `Usulan`) dan tautan `[Cek Explain-Back]` ke `S8`.
  5. **Perilaku Mode `[Daftar]`:** Jika toggle diganti ke `[Daftar]`, area kiri beralih menjadi daftar vertikal `DecisionRecordCard`, sementara panel kanan `DecisionDetailInspector` tetap tampil konsisten.
- **Anotasi Juri:** Alasan arsitektural **Graph-First**: Temporal Knowledge Graph adalah pembeda utama BERSAMA (riwayat `supersedes` dan dependensi antar-keputusan tidak hilang saat revisi arsitektur terjadi).

### `WF / S7 - Peta Pemahaman` (`1440 x 940`) & `WF / S7a - Modal Sesi Pairing` (`560 x 440`)
- **Route:** `/teams/:teamId/understanding` (`UnderstandingMapPage` + `PairingSessionModal`)
- **Tujuan:** Memetakan risiko **Knowledge Silo** tim secara agregat dan menjadwalkan *peer pairing* 10 menit tanpa mempublikasikan skor individu orang lain.
- **Struktur Blok Wireframe `S7`:**
  1. **Sidebar Kiri:** `AppSidebar` (`248px`), item aktif `Peta Pemahaman`.
  2. **`PageHeader` + Banner Privasi:**
     - Judul `Peta Pemahaman` + pill wajib **`Murni formatif · Bukan nilai kuliah`**.
     - **Privacy Strip:** Menegaskan bahwa nilai probabilitas `P(L)` bersifat privat bagi masing-masing mahasiswa; untuk rekan tim hanya ditampilkan status bantu sosial (**`Bisa Membantu`** / **`Sesi Bareng`**).
  3. **Baris 3 Kartu KPI:**
     - `BusFactorGauge` (indikator angka & status risiko silo tim).
     - `Coverage tim` (`50%` · `8/16 slot` · `Ambang 0.70`).
     - `Indeks Gini` (indikator ketimpangan distribusi pemahaman antar anggota).
  4. **Area Bawah 2 Kolom:**
     - **Kiri — `CoverageMatrix` (Tabel Anggota x KC):**
       - Baris: `Rani`, `Dimas`, `Budi`, `Sari`. Kolom: `KC-01`..`KC-04`.
       - Sel milik user sendiri menampilkan status/persentase BKT pribadi; sel rekan tim hanya menampilkan label non-menghakimi (`Bisa Membantu`, `Sesi Bareng`, `Dalam Progres`) — **tidak pernah menampilkan skor angka rekan**.
     - **Kanan — `KcDetailCard` & `SiloPairingPanel`:**
       - `KcDetailCard`: Ringkasan KC yang dipilih dari matriks.
       - `SiloPairingPanel`: Rekomendasi pasangan peer-learning berbasis optimasi submodular (mis. `Dimas + Sari` pada `KC-02 JWT`) + tombol **`[Jadwalkan Sesi 10 Menit]`** -> membuka `S7a`.
- **Struktur Overlay `S7a` (`PairingSessionModal` — `560 x 440`):**
  - Header `Jadwalkan Sesi Pairing 10 Menit`.
  - Ringkasan pasangan (`Dimas` sebagai *Mentor/Bisa Membantu* + `Sari` sebagai *Rekan Sesi Bareng*) + topik target KC + fokus keputusan terkait (mis. `DEC-14`).
  - Pilihan jadwal singkat & agenda terstruktur 10 menit (5 menit konteks keputusan + 5 menit tanya jawab).
  - Tombol `[Batal]` dan `[Konfirmasi Sesi]`.
- **Anotasi Juri:** Menunjukkan guardrail anti-pengawasan akademik: mahasiswa tidak bisa melihat skor angka milik teman, dan dosen pada fase lanjut hanya melihat agregat tanpa skor individu.

### `WF / S8 - Explain-Back Check` (`1440 x 920`)
- **Route:** `/teams/:teamId/check` (`ExplainBackPage`)
- **Tujuan:** Verifikasi pemahaman aktif atas keputusan tim (terutama yang dibantu AI) secara adaptif (**IRT 2PL**) dengan jaring pengaman ketidakpastian (**Conformal Abstention**).
- **Struktur Blok Wireframe:**
  1. **Sidebar Kiri:** `AppSidebar` (`248px`), item aktif `Explain-Back Check`.
  2. **Header Halaman:**
     - Judul `Explain-Back Check` + pill **`Formatif · Bukan nilai`**.
     - Kanan: Tautan ke `Peta Pemahaman` (`S7`) + tombol `[Tunda]`.
  3. **Konten Utama (`MainWithAside`, lebar aside `360px`):**
     - **Panel Kiri (Kartu Pertanyaan & Input Jawaban):**
       - Baris metadata atas: Badge keputusan `[DEC-14]`, badge tingkat Bloom (mis. `C4 Analisis`), badge **`[Dibantu AI]`**, dan tombol popover **`[? Seleksi Adaptif IRT 2PL]`**.
       - Blok Tutor: Avatar Tutor (`X`-box) + pertanyaan berbasis konteks keputusan (`DEC-14 JWT + Refresh Token`).
       - Poin rubrik ringkas (poin kunci yang diharapkan muncul dalam penjelasan).
       - Tab mode jawaban: **`[Tulis Jawaban] | [Rekam Suara]`**.
       - Textarea jawaban (atau panel rekaman audio bila tab suara aktif) + baris **chip simulasi cepat** untuk demo skenario jawaban + CTA `[Kirim Penjelasan]`.
     - **Aside Kanan (`360px`) — `GradingResultCard` & `ConformalGaugeBar`:**
       - Status hasil evaluasi formatif: `Lulus Pemahaman` / `Perlu Penguatan` / **`Abstain (Ditinjau / Tidak Memaksa Skor)`**.
       - **`ConformalGaugeBar`**: Visualisasi skala ketidakpastian penilai LLM terhadap ambang konformal (`Abstain` vs `Pass/Fail`).
       - Umpan balik konstruktif spesifik poin rubrik dan tombol lanjut (`[Soal Berikutnya]` / `[Kembali ke Peta Pemahaman]`).
- **Anotasi Juri:** Menjelaskan mengapa BERSAMA tidak mempercayai LLM Grader mentah-mentah: Conformal Abstention mencegah false-fail atau penilaian ngawur saat jawaban ambigu.

### `WF / S9 - Tutored Briefing` (`1440 x 900`)
- **Route:** `/teams/:teamId/briefing` (`TutoredBriefingPage`)
- **Tujuan:** Onboarding terpandu (*Socratic scaffolding*) bagi anggota yang tertinggal atau baru bergabung (`Sari Wulandari`) di Minggu ke-3 tanpa harus membaca ratusan chat dari nol.
- **Struktur Blok Wireframe:**
  1. **Sidebar Kiri:** `AppSidebar` (`248px`), item aktif `Tutored Briefing`.
  2. **Header Briefing:**
     - Judul `Tutored Briefing` + subinfo **`Sari Wulandari · Minggu ke-3`** + estimasi **`~10 menit`**.
     - Progress bar netral + Stepper 2 langkah bernomor:
       - Langkah 1 (aktif/selesai): `DEC-01 MVC Pattern`
       - Langkah 2: `DEC-14 JWT Auth`
  3. **Area Utama 2 Kolom:**
     - **Kiri — `SocraticChatCard`:**
       - Percakapan Socratic dengan tutor AI yang menuntun Sari memahami alasan di balik keputusan langkah aktif melalui pertanyaan pemantik, bukan sekadar ringkasan pasif.
       - Input respons cepat / kotak jawaban singkat + tombol `[Lanjut ke Langkah Berikutnya]`.
     - **Kanan — `DecisionContextPanel` & `BriefingCompletionCard`:**
       - `DecisionContextPanel`: Konteks ringkas keputusan yang sedang dibahas (`Ringkasan`, `Alasan`, `KC terkait`, `Pemilik konteks`).
       - `BriefingCompletionCard`: Muncul pada akhir sesi setelah 2 langkah rampung, menampilkan ringkasan kesiapan gabung diskusi dan CTA menuju `S3` (`Beranda`) atau `S4` (`Ruang Tim`).
- **Anotasi Juri:** Menyelesaikan masalah anggota tertinggal (`Sari`) melalui pemahaman kausalitas keputusan, selaras dengan narasi `TeamsPage` (`S2`).

---

## 6. Checklist Eksekusi 4 Batch di Figma (`figma-console`)

Eksekusi gambar di file `Bersama` (`M2yDe3nWQ5YQRhk3oOajwf`), halaman `Wireframes (Lo-Fi)`, dilakukan bertahap dan divalidasi dengan `figma_capture_screenshot` setiap selesai satu batch:

- [x] **Batch 1 — Fondasi & Fase 1 (Publik, Auth, Daftar Tim):**
  - Buat halaman `Wireframes (Lo-Fi)` (`3:2`).
  - Bangun komponen master `WF / Component - AppSidebar` (`3:301`, `248px`).
  - Gambar `WF / S0 - Landing Page` (`3:6`), `WF / S1 - Login & Consent` (`3:81`), `WF / S2 - Daftar Tim` (`3:166`), dan `WF / S2a - Modal Buat/Gabung Tim` (`3:269`) pada baris `y = 0`.
  - QA Visual via `figma_capture_screenshot` (`S0`, `S1`, `S2`) + audit otomatis (`minFont: 12`, `0` overflow, `0` non-grayscale).
- [x] **Batch 2 — Fase 2a (Beranda & Batas Privasi M1/M2):**
  - Gambar `WF / S3 - Beranda Tim` (`3:372`), `WF / S4 - Ruang Tim (M2)` (`3:556`), `WF / S5 - Ruang Pribadi (M1)` (`3:703`), dan `WF / S5a - Context Passport Drawer` (`3:825`) pada baris `y = 1540`.
  - Pastikan `AppSidebar` terpasang di `S3`, `S4`, `S5` dengan active state yang tepat.
  - QA Visual via `figma_capture_screenshot` (`S4`, `S5a`) + audit otomatis (`0` overflow).
- [x] **Batch 3 — Fase 2b & Fase 3a (Project Brain Graph-First & Peta Pemahaman):**
  - Gambar `WF / S6 - Project Brain (Graph View)` (`3:890`) pada ujung kanan baris `y = 1540` lengkap dengan node Keputusan (`DEC-01`, `DEC-02-v0`, `DEC-14`, `DEC-15`), node KC (`KC-01`..`KC-04`), edge berlabel (`supersedes`, `depends_on`, `about_kc`), `BitemporalTimelineBar`, view switcher `[Graf Pengetahuan | Daftar]`, dan `DecisionDetailInspector`.
  - Gambar `WF / S7 - Peta Pemahaman` (`3:1125`) dan `WF / S7a - Modal Sesi Pairing` (`3:1341`) pada baris `y = 2900`.
  - Audit bounding-box graf & seluruh node (`0` overflow, `0` non-grayscale, `minFont: 12`).
- [x] **Batch 4 — Fase 3b, Konektor Alur & Final Polish:**
  - Gambar `WF / S8 - Explain-Back Check` (`4:1373`) dan `WF / S9 - Tutored Briefing` (`4:1521`) pada baris `y = 2900`.
  - Tambahkan 10 konektor panah alur antar-frame (`FlowArrow:*`) dan 13 kotak anotasi juri `#FEF9C3` di bawah masing-masing frame.
  - Final audit seluruh 14 frame (`0` overflow, `0` warna non-grayscale, `minFont: 12px`).
