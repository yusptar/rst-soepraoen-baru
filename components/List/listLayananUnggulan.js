import {
  LuStethoscope,
  LuActivity,
  LuHeartPulse,
  LuScanLine,
  LuBrain,
  LuMicroscope,
} from "react-icons/lu";
import { asset } from "../../helpers/asset";

export const listLayananUnggulan = [
  {
    id: 1,
    image: asset("/assets/mcu.jpg"),
    description: "Medical Checkup",
    subtitle: "Pemeriksaan kesehatan menyeluruh untuk deteksi dini",
    summary:
      "Paket pemeriksaan kesehatan lengkap untuk mengetahui kondisi tubuh Anda sejak dini, sehingga risiko penyakit dapat dicegah atau ditangani lebih awal.",
    icon: <LuStethoscope />,
    alt: "Medical Checkup",
    link: "/informasi/tarif-pelayanan/medical-checkup",
  },
  {
    id: 2,
    image: asset("/assets/unggulan/eswl.jpg"),
    description: "Urologi Terpadu",
    subtitle: "Penanganan batu ginjal & gangguan saluran kemih",
    summary:
      "Layanan pemeriksaan dan penanganan batu ginjal serta gangguan saluran kemih, termasuk tindakan ESWL tanpa pembedahan.",
    icon: <LuActivity />,
    alt: "Urologi Terpadu",
    link: "/fasilitas-layanan/layanan-unggulan/eswl",
  },
  {
    id: 3,
    image: asset("/assets/unggulan/hemodialisa.jpg"),
    description: "Unit Hemodialisa",
    subtitle: "Layanan cuci darah dengan teknologi modern",
    summary:
      "Layanan cuci darah bagi pasien gangguan fungsi ginjal, dilakukan dengan peralatan modern dan didampingi tenaga kesehatan terlatih.",
    icon: <LuActivity />,
    alt: "Unit Hemodialisa",
    link: "/fasilitas-layanan/layanan-unggulan/unit-hemodialisa",
  },
  {
    id: 4,
    image: asset("/assets/kemoterapi.jpg"),
    description: "Onkologi Terpadu",
    subtitle: "Penanganan kanker secara komprehensif & terpadu",
    summary:
      "Penanganan kanker secara menyeluruh, mulai dari diagnosis hingga kemoterapi, dengan kerja sama tim dokter dan tenaga kesehatan.",
    icon: <LuMicroscope />,
    alt: "Onkologi Terpadu",
    link: "/fasilitas-layanan/layanan-unggulan/onkologi-terpadu",
  },
  {
    id: 5,
    image: asset("/assets/banner-3.jpg"),
    description: "CT Scan",
    subtitle: "Pencitraan detail untuk diagnosis yang akurat",
    summary:
      "Pemeriksaan pencitraan yang menghasilkan gambar detail organ dalam, membantu dokter menegakkan diagnosis dengan lebih akurat.",
    icon: <LuScanLine />,
    alt: "CT Scan",
    link: "/fasilitas-layanan/layanan-unggulan/ct-scan",
  },
  {
    id: 6,
    image: asset("/assets/unggulan/cath-lab.jpg"),
    description: "Jantung Terpadu",
    subtitle: "Layanan kateterisasi & tindakan jantung modern",
    summary:
      "Layanan jantung dan pembuluh darah, mulai dari pemeriksaan hingga kateterisasi di ruang cath lab untuk diagnosis dan tindakan lanjutan.",
    icon: <LuHeartPulse />,
    alt: "Jantung Terpadu",
    link: "/fasilitas-layanan/layanan-unggulan/jantung-terpadu",
  },
  {
    id: 10,
    image: asset("/assets/unggulan/keswa-thumb.jpg"),
    description: "Test Kesehatan Jiwa & Psikotest",
    subtitle: "Pemeriksaan psikologis untuk kebutuhan klinis & umum",
    summary:
      "Pemeriksaan kondisi kejiwaan dan psikotes untuk kebutuhan klinis maupun keperluan umum, seperti pendidikan dan pekerjaan.",
    icon: <LuBrain />,
    alt: "Test Kesehatan Jiwa & Psikotest",
    link: "/fasilitas-layanan/layanan-unggulan/keswa",
  },
  {
    id: 11,
    image: asset("/assets/unggulan/endoskopi-new.jpeg"),
    description: "Endoskopi",
    subtitle: "Pemeriksaan organ dalam tanpa tindakan bedah besar",
    summary:
      "Pemeriksaan organ dalam, seperti saluran pencernaan, menggunakan alat berkamera sehingga tidak memerlukan pembedahan besar.",
    icon: <LuScanLine />,
    alt: "Endoskopi",
    link: "/fasilitas-layanan/layanan-unggulan/endoskopi",
  },
];