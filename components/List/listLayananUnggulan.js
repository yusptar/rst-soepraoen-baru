import {
  LuStethoscope,
  LuActivity,
  LuHeartPulse,
  LuScanLine,
  LuMicroscope,
  LuClipboardCheck,
  LuShieldCheck,
  LuUsers,
  LuSearchCheck,
  LuFileSearch,
  LuBadgeCheck,
  LuAward,
  LuBrain,
  LuTarget,
  LuWorkflow,
  LuHeartHandshake,
  LuBuilding2,
  LuClock3,
} from "react-icons/lu";
import { asset } from "../../helpers/asset";

/*
 * Sumber data tunggal untuk Layanan Unggulan.
 *
 * Field lama (id, image, description, subtitle, summary, icon, alt, link)
 * tetap dipertahankan karena dipakai juga oleh components/Slider/Informasi.js.
 *
 * Field tambahan untuk halaman detail:
 *  - slug        : nama folder halaman di pages/fasilitas-layanan/layanan-unggulan
 *  - banner      : gambar utama halaman detail
 *  - intro       : paragraf pembuka
 *  - highlights  : poin singkat di samping gambar utama
 *  - groups      : sub layanan (sub menu) dikelompokkan sesuai brosur
 *                  item.link diisi bila sudah ada halaman detailnya
 *  - keunggulan  : alasan memilih layanan
 *  - doctors     : kode spesialis untuk jadwal dokter (opsional)
 */

const BASE = "/fasilitas-layanan/layanan-unggulan";

export const listLayananUnggulan = [
  /* ------------------------------------------------------------------ */
  {
    id: 1,
    slug: "medical-checkup",
    image: asset("/assets/unggulan/MCU.png"),
    banner: asset("/assets/unggulan/MCU.png"),
    description: "Medical Check Up",
    subtitle: "Pemeriksaan kesehatan menyeluruh untuk deteksi dini",
    summary:
      "Paket pemeriksaan kesehatan untuk umum, seleksi TNI, sekolah unggulan, kedinasan dan ASN, serta penerbitan surat keterangan sehat.",
    icon: <LuStethoscope />,
    alt: "Medical Check Up",
    link: `${BASE}/medical-checkup`,
    intro:
      "Rumah Sakit Tk.II dr. Soepraoen mendukung upaya pencegahan dan deteksi dini penyakit melalui layanan Medical Check Up. Tersedia paket pemeriksaan umum, pemeriksaan untuk seleksi pendidikan dan kepegawaian, hingga penerbitan surat keterangan sehat, bebas narkoba, dan kesehatan jiwa — ditangani tenaga ahli yang berpengalaman.",
    highlights: [
      "Paket Reguler & VVIP",
      "Pra test seleksi TNI, kedinasan & ASN",
      "Surat keterangan sehat, narkoba & jiwa",
    ],
    groups: [
      {
        title: "Paket Medical Check Up",
        items: [
          {
            name: "MCU Reguler",
            icon: <LuClipboardCheck />,
            desc: "Paket pemeriksaan kesehatan dasar hingga lengkap untuk memantau kondisi tubuh secara berkala.",
            link: "/informasi/tarif-pelayanan/medical-checkup",
            linkLabel: "Lihat paket & tarif",
          },
          {
            name: "MCU VVIP",
            icon: <LuAward />,
            desc: "Pemeriksaan menyeluruh dengan ruang tunggu dan alur layanan yang lebih privat dan nyaman.",
            link: "/informasi/tarif-pelayanan/medical-checkup",
            linkLabel: "Lihat paket & tarif",
          },
        ],
      },
      {
        title: "Pemeriksaan Kesehatan Seleksi",
        items: [
          {
            name: "Pra Test Akademi / SEPA TNI",
            icon: <LuShieldCheck />,
            desc: "Pemeriksaan kesehatan persiapan seleksi Akademi TNI dan Sekolah Perwira Prajurit Karier (SEPA).",
          },
          {
            name: "Reguler TNI",
            icon: <LuShieldCheck />,
            desc: "Pemeriksaan kesehatan berkala maupun persiapan seleksi bagi prajurit dan calon prajurit TNI.",
          },
          {
            name: "SMA Unggulan",
            icon: <LuUsers />,
            desc: "Pemeriksaan kesehatan untuk persyaratan masuk SMA unggulan dan sekolah berasrama.",
          },
          {
            name: "Sekolah Kedinasan",
            icon: <LuBuilding2 />,
            desc: "Pemeriksaan kesehatan sesuai persyaratan seleksi sekolah kedinasan.",
          },
          {
            name: "ASN",
            icon: <LuBadgeCheck />,
            desc: "Pemeriksaan kesehatan untuk persyaratan seleksi maupun kenaikan jenjang Aparatur Sipil Negara.",
          },
        ],
      },
      {
        title: "Surat Keterangan",
        items: [
          {
            name: "Surat Keterangan Sehat",
            icon: <LuFileSearch />,
            desc: "Pemeriksaan fisik oleh dokter untuk keperluan administrasi pekerjaan, pendidikan, dan lainnya.",
          },
          {
            name: "Surat Keterangan Bebas Narkoba",
            icon: <LuSearchCheck />,
            desc: "Pemeriksaan urine untuk mendeteksi penggunaan narkotika dan zat terlarang.",
          },
          {
            name: "Surat Keterangan Kesehatan Jiwa",
            icon: <LuBrain />,
            desc: "Pemeriksaan kesehatan jiwa dan psikotes oleh tenaga profesional.",
            link: `${BASE}/keswa`,
            linkLabel: "Lihat detail",
          },
        ],
      },
    ],
    keunggulan: [
      { title: "Satu Tempat", desc: "Pemeriksaan fisik, laboratorium, dan radiologi dalam satu rumah sakit." },
      { title: "Tenaga Berpengalaman", desc: "Ditangani dokter dan tenaga kesehatan yang terbiasa menangani pemeriksaan seleksi." },
      { title: "Hasil Terdokumentasi", desc: "Hasil pemeriksaan tercatat rapi dan dapat dikonsultasikan dengan dokter." },
    ],
    cta: {
      label: "Lihat Paket & Tarif MCU",
      link: "/informasi/tarif-pelayanan/medical-checkup",
    },
    related: [
      { name: "Radiologi", link: `${BASE}/radiologi`, image: asset("/assets/unggulan/radiologi.jpg") },
      { name: "Laboratorium", link: `${BASE}/laboratorium`, image: asset("/assets/unggulan/laboratorium.jpg") },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 2,
    slug: "urologi",
    image: asset("/assets/unggulan/UROLOGI.png"),
    banner: asset("/assets/unggulan/UROLOGI.png"),
    description: "Urologi",
    subtitle: "Penanganan batu ginjal & gangguan saluran kemih",
    summary:
      "Penanganan batu ginjal dan gangguan saluran kemih dengan Laser Urologi dan ESWL, tanpa sayatan besar.",
    icon: <LuActivity />,
    alt: "Urologi",
    link: `${BASE}/urologi`,
    intro:
      "Layanan Urologi menangani gangguan ginjal, saluran kemih, dan prostat oleh dokter spesialis urologi. Untuk batu saluran kemih, tersedia tindakan Laser Urologi dan ESWL yang meminimalkan sayatan sehingga pemulihan lebih cepat.",
    highlights: [
      "Laser Urologi untuk batu & prostat",
      "ESWL tanpa pembedahan",
      "Ditangani dokter spesialis urologi",
    ],
    groups: [
      {
        title: "Tindakan Urologi",
        items: [
          {
            name: "Laser Urologi",
            icon: <LuTarget />,
            desc: "Penghancuran batu saluran kemih menggunakan energi laser melalui endoskopi, tanpa sayatan pada kulit.",
          },
          {
            name: "ESWL",
            icon: <LuActivity />,
            desc: "Extracorporeal Shock Wave Lithotripsy — memecah batu ginjal dari luar tubuh dengan gelombang kejut.",
            link: `${BASE}/eswl`,
            linkLabel: "Lihat detail ESWL",
          },
        ],
      },
    ],
    keunggulan: [
      { title: "Minim Sayatan", desc: "Tindakan dilakukan tanpa luka operasi besar sehingga rasa nyeri lebih ringan." },
      { title: "Pemulihan Cepat", desc: "Pasien umumnya dapat kembali beraktivitas dalam waktu lebih singkat." },
      { title: "Peralatan Modern", desc: "Didukung mesin ESWL dan perangkat laser urologi." },
    ],
    doctors: { codes: ["Sp.U"], limit: 3, allLink: "/informasi/jadwal-dokter/dokter-spesialis-bedah?kd_sps=Sp.U" },
  },

  /* ------------------------------------------------------------------ */
  {
    id: 3,
    slug: "hd-terpadu",
    image: asset("/assets/unggulan/HD.png"),
    banner: asset("/assets/unggulan/HD.png"),
    description: "HD Terpadu",
    subtitle: "Layanan cuci darah dengan teknologi modern",
    summary:
      "Layanan hemodialisis terpadu bersama dokter konsultan ginjal hipertensi, didukung 32 unit mesin HD.",
    icon: <LuActivity />,
    alt: "HD Terpadu",
    link: `${BASE}/hd-terpadu`,
    intro:
      "Rumah Sakit Tk.II dr. Soepraoen melayani pasien cuci darah (hemodialisis) dengan ruangan yang luas, bersih, dan nyaman. Penanganan dilakukan secara terpadu bersama dokter spesialis penyakit dalam konsultan ginjal hipertensi, mulai dari evaluasi fungsi ginjal hingga tindakan hemodialisis rutin.",
    highlights: [
      "32 unit mesin hemodialisa",
      "Konsultan Ginjal Hipertensi",
      "Mesin khusus HBsAg & isolasi",
    ],
    stats: [
      { value: "28", label: "Mesin reguler" },
      { value: "2", label: "Mesin HBsAg" },
      { value: "2", label: "Mesin isolasi" },
    ],
    groups: [
      {
        title: "Layanan HD Terpadu",
        items: [
          {
            name: "Ginjal Hipertensi",
            icon: <LuStethoscope />,
            desc: "Konsultasi dan penanganan penyakit ginjal dan hipertensi oleh dokter spesialis penyakit dalam konsultan ginjal hipertensi (KGH).",
          },
          {
            name: "Unit Hemodialisa",
            icon: <LuActivity />,
            desc: "Tindakan cuci darah rutin dengan mesin modern dan pendampingan perawat terlatih.",
            link: `${BASE}/unit-hemodialisa`,
            linkLabel: "Lihat fasilitas",
          },
        ],
      },
    ],
    gallery: [
      asset("/assets/unit/ruang-tunggu-hemodialisa.png"),
      asset("/assets/unit/mesin-ro-hemodialisa.png"),
      asset("/assets/unit/hemodialisa-1.jpg"),
      asset("/assets/unit/hemodialisa-2.jpg"),
      asset("/assets/unit/hemodialisa-3.jpg"),
    ],
    keunggulan: [
      { title: "Penanganan Terpadu", desc: "Evaluasi ginjal dan tekanan darah dilakukan bersama dokter konsultan." },
      { title: "Ruang Nyaman", desc: "Ruang tindakan luas dan bersih, dilengkapi ruang tunggu keluarga." },
      { title: "Mesin RO", desc: "Sistem pengolahan air Reverse Osmosis untuk kualitas cairan dialisis." },
    ],
    doctors: {
      codes: ["Sp.PD"],
      limit: 2,
      preferKdDokter: ["201706004"],
      allLink: "/informasi/jadwal-dokter/dokter-spesialis-penyakit-dalam?kd_sps=Sp.PD",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: 4,
    slug: "onkologi-terpadu",
    image: asset("/assets/unggulan/ONKOTER.png"),
    banner: asset("/assets/unggulan/ONKOTER.png"),
    description: "Onkologi Terpadu",
    subtitle: "Penanganan kanker secara komprehensif & terpadu",
    summary:
      "Penanganan kanker terpadu: onkologi bedah, kandungan, paru, kemoterapi, hingga radioterapi dalam satu rumah sakit.",
    icon: <LuMicroscope />,
    alt: "Onkologi Terpadu",
    link: `${BASE}/onkologi-terpadu`,
    intro:
      "Layanan Onkologi Terpadu menangani kanker secara menyeluruh — dari diagnosis, pembedahan, kemoterapi, hingga radioterapi — melalui kerja sama tim dokter lintas spesialis sehingga pasien mendapat rencana terapi yang tepat dalam satu rumah sakit.",
    highlights: [
      "Tim dokter lintas spesialis",
      "Kemoterapi & radioterapi",
      "Edukasi dan alur layanan yang jelas",
    ],
    extraLinks: [
      { label: "Edukasi Onkologi Terpadu", link: `${BASE}/onkologi-terpadu/edukasi` },
      { label: "Alur Onkologi Terpadu", link: `${BASE}/onkologi-terpadu/alur` },
    ],
    groups: [
      {
        title: "Spesialisasi Onkologi",
        items: [
          {
            name: "Onkologi Bedah",
            icon: <LuTarget />,
            desc: "Tindakan pembedahan untuk diagnosis dan pengangkatan tumor oleh dokter spesialis bedah onkologi.",
            image: asset("/assets/unggulan/bedah-onkologi-banner.jpg"),
            link: `${BASE}/bedah-onkologi`,
            linkLabel: "Lihat detail",
          },
          {
            name: "Onkologi Kandungan",
            icon: <LuHeartHandshake />,
            desc: "Penanganan kanker organ reproduksi wanita oleh dokter obstetri & ginekologi subspesialis onkologi.",
            image: asset("/assets/unggulan/onkologi-ginekologi-banner.jpg"),
            link: `${BASE}/onkologi-ginekologi`,
            linkLabel: "Lihat detail",
          },
          {
            name: "Onkologi Paru",
            icon: <LuActivity />,
            desc: "Diagnosis dan terapi kanker paru oleh dokter spesialis pulmonologi konsultan onkologi toraks.",
            image: asset("/assets/unggulan/onkologi-paru-banner.jpg"),
            link: `${BASE}/onkologi-paru`,
            linkLabel: "Lihat detail",
          },
        ],
      },
      {
        title: "Terapi Kanker",
        items: [
          {
            name: "Kemoterapi",
            icon: <LuMicroscope />,
            desc: "Pemberian obat antikanker di ruang kemoterapi yang nyaman dengan pemantauan tenaga terlatih.",
            image: asset("/assets/kemoterapi.jpg"),
            link: `${BASE}/unit-kemoterapi`,
            linkLabel: "Lihat detail",
          },
          {
            name: "Radioterapi",
            icon: <LuScanLine />,
            desc: "Terapi radiasi terarah untuk menghancurkan sel kanker dengan meminimalkan dampak pada jaringan sehat.",
            image: asset("/assets/unggulan/radioterapi.jpeg"),
            link: `${BASE}/radioterapi`,
            linkLabel: "Lihat detail",
          },
        ],
      },
    ],
    keunggulan: [
      { title: "Satu Atap", desc: "Diagnosis, operasi, kemoterapi, dan radioterapi dalam satu rumah sakit." },
      { title: "Diskusi Tim", desc: "Rencana terapi disusun bersama oleh dokter lintas spesialis." },
      { title: "Pendampingan", desc: "Edukasi bagi pasien dan keluarga selama proses pengobatan." },
    ],
    doctors: {
      codes: ["Sp.BO"],
      limit: 3,
      allLink: "/informasi/jadwal-dokter/dokter-spesialis-bedah-onkologi?kd_sps=Sp.BO",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: 6,
    slug: "jantung-terpadu",
    image: asset("/assets/unggulan/JANTUNG.png"),
    banner: asset("/assets/unggulan/JANTUNG.png"),
    description: "Jantung",
    subtitle: "Layanan kateterisasi & tindakan jantung modern",
    summary:
      "Jantung intervensi, anak, dan aritmia; CT cardiac, EKG, treadmill; EVLA; serta perawatan intensif CVCU.",
    icon: <LuHeartPulse />,
    alt: "Jantung",
    link: `${BASE}/jantung-terpadu`,
    intro:
      "Layanan Jantung Terpadu menangani penyakit jantung dan pembuluh darah pada dewasa maupun anak — mulai dari pemeriksaan penunjang, tindakan intervensi di Cath Lab, penanganan varises dengan EVLA, hingga perawatan intensif di CVCU.",
    highlights: [
      "Cath Lab untuk kardiologi intervensi",
      "CT Cardiac, EKG & Treadmill",
      "Ruang intensif CVCU",
    ],
    groups: [
      {
        title: "Layanan Klinis Jantung",
        items: [
          {
            name: "Jantung Intervensi",
            icon: <LuHeartPulse />,
            desc: "Kateterisasi, pemasangan ring (PCI), dan tindakan intervensi lain di Cath Lab oleh konsultan kardiologi intervensi.",
            image: asset("/assets/unggulan/JANTUNG.png"),
            link: `${BASE}/cathlab`,
            linkLabel: "Lihat Cath Lab",
          },
          {
            name: "Jantung Anak",
            icon: <LuUsers />,
            desc: "Pemeriksaan dan penanganan kelainan jantung bawaan maupun didapat pada bayi dan anak.",
          },
          {
            name: "Aritmia",
            icon: <LuActivity />,
            desc: "Evaluasi dan penanganan gangguan irama jantung seperti jantung berdebar atau detak tidak teratur.",
          },
        ],
      },
      {
        title: "Pemeriksaan Penunjang",
        items: [
          {
            name: "CT Cardiac",
            icon: <LuScanLine />,
            desc: "Pencitraan CT untuk menilai pembuluh darah koroner dan struktur jantung tanpa tindakan invasif.",
            link: `${BASE}/ct-scan`,
            linkLabel: "Lihat CT Scan",
          },
          {
            name: "EKG",
            icon: <LuActivity />,
            desc: "Perekaman aktivitas listrik jantung untuk mendeteksi gangguan irama dan tanda serangan jantung.",
          },
          {
            name: "Treadmill",
            icon: <LuClock3 />,
            desc: "Uji latih jantung untuk menilai respon jantung saat aktivitas fisik.",
            image: asset("/assets/unggulan/treadmill-banner.jpg"),
            link: `${BASE}/layanan-treadmill`,
            linkLabel: "Lihat detail",
          },
        ],
      },
      {
        title: "Tindakan Vaskular",
        items: [
          {
            name: "EVLA",
            icon: <LuTarget />,
            desc: "Endovenous Laser Ablation — penanganan varises tungkai dengan laser melalui pembuluh vena, tanpa operasi terbuka.",
          },
        ],
      },
      {
        title: "Perawatan Intensif",
        items: [
          {
            name: "CVCU",
            icon: <LuShieldCheck />,
            desc: "Cardiovascular Care Unit — ruang perawatan intensif khusus pasien jantung dengan pemantauan 24 jam.",
          },
        ],
      },
    ],
    keunggulan: [
      { title: "Konsultan Intervensi", desc: "Ditangani dokter jantung konsultan kardiologi intervensi." },
      { title: "Diagnostik Lengkap", desc: "CT Cardiac, EKG, treadmill, dan echocardiography tersedia." },
      { title: "Siaga Intensif", desc: "CVCU untuk pemantauan pasien jantung kondisi kritis." },
    ],
    doctors: {
      codes: ["Sp.JP"],
      limit: 4,
      allLink: "/informasi/jadwal-dokter/dokter-spesialis-jantung?kd_sps=Sp.JP",
    },
    related: [
      { name: "Echocardiography", link: `${BASE}/echocardiography`, image: asset("/assets/unggulan/echocardiography-banner.jpg") },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 10,
    slug: "gigi",
    image: asset("/assets/unggulan/GIGI.png"),
    banner: asset("/assets/unggulan/GIGI.png"),
    description: "Gigi",
    subtitle: "Perawatan kesehatan gigi & mulut untuk semua usia",
    summary:
      "Layanan gigi spesialis: prostodonsia, bedah mulut, gigi anak, periodonsia, dan 3D Dental Panoramic.",
    icon: <LuSearchCheck />,
    alt: "Gigi",
    link: `${BASE}/gigi`,
    intro:
      "Layanan Gigi dan Mulut menyediakan perawatan oleh dokter gigi spesialis untuk segala usia, dari perawatan gigi anak, penanganan gusi, pembuatan gigi tiruan, hingga bedah mulut — didukung pemeriksaan radiografi 3D Dental Panoramic.",
    highlights: [
      "Dokter gigi spesialis",
      "Ramah untuk anak",
      "Radiografi 3D Dental Panoramic",
    ],
    groups: [
      {
        title: "Layanan Gigi Spesialis",
        items: [
          {
            name: "Gigi Prostodonsia",
            icon: <LuBadgeCheck />,
            desc: "Pembuatan gigi tiruan, mahkota (crown), dan jembatan (bridge) untuk mengembalikan fungsi kunyah dan estetika.",
          },
          {
            name: "Gigi Bedah Mulut",
            icon: <LuTarget />,
            desc: "Pencabutan gigi bungsu (impaksi), penanganan kista, dan tindakan bedah di area rongga mulut dan rahang.",
          },
          {
            name: "Gigi Anak",
            icon: <LuUsers />,
            desc: "Perawatan gigi bayi dan anak, pencegahan gigi berlubang, serta pemantauan pertumbuhan gigi.",
          },
          {
            name: "Gigi Periodonsia",
            icon: <LuHeartHandshake />,
            desc: "Perawatan gusi dan jaringan penyangga gigi, seperti radang gusi, karang gigi, dan gigi goyang.",
          },
        ],
      },
      {
        title: "Penunjang Diagnostik",
        items: [
          {
            name: "3D Dental Panoramic",
            icon: <LuScanLine />,
            desc: "Pencitraan rontgen gigi dan rahang secara menyeluruh untuk perencanaan perawatan yang lebih akurat.",
          },
        ],
      },
    ],
    keunggulan: [
      { title: "Spesialis Lengkap", desc: "Prostodonsia, bedah mulut, gigi anak, dan periodonsia." },
      { title: "Diagnosis Akurat", desc: "Didukung pencitraan 3D Dental Panoramic." },
      { title: "Untuk Semua Usia", desc: "Perawatan yang nyaman mulai dari anak hingga lansia." },
    ],
    doctors: {
      codes: ["drg."],
      limit: 4,
      allLink: "/informasi/jadwal-dokter/dokter-spesialis-gigi-dan-mulut?kd_sps=drg.",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: 11,
    slug: "obgyn-anak",
    image: asset("/assets/unggulan/OBGYN ANAK.png"),
    banner: asset("/assets/unggulan/OBGYN ANAK.png"),
    description: "Obgyn Anak",
    subtitle: "Layanan kesehatan ibu, kandungan & anak",
    summary:
      "Layanan ibu dan anak: ETIA, onkologi ginekologi, NICU & PICU, USG 4D, serta histeroskopi.",
    icon: <LuHeartHandshake />,
    alt: "Obgyn Anak",
    link: `${BASE}/obgyn-anak`,
    intro:
      "Layanan Obgyn dan Anak memberikan penanganan kesehatan ibu, kandungan, bayi, dan anak secara berkesinambungan — mulai dari pemeriksaan kehamilan dengan USG 4D, tindakan ginekologi, hingga perawatan intensif bayi dan anak di NICU dan PICU.",
    highlights: [
      "Subspesialis ETIA & Onkologi Ginekologi",
      "Ruang NICU & PICU",
      "USG 4D & Histeroskopi",
    ],
    groups: [
      {
        title: "Layanan Subspesialis",
        items: [
          {
            name: "ETIA",
            icon: <LuShieldCheck />,
            desc: "Emergensi dan Terapi Intensif Anak — penanganan kegawatdaruratan dan perawatan intensif anak oleh dokter spesialis anak subspesialis ETIA.",
          },
          {
            name: "Onkologi Ginekologi",
            icon: <LuMicroscope />,
            desc: "Penanganan tumor dan kanker organ reproduksi wanita oleh dokter obstetri & ginekologi subspesialis onkologi.",
            image: asset("/assets/unggulan/onkologi-ginekologi-banner.jpg"),
            link: `${BASE}/onkologi-ginekologi`,
            linkLabel: "Lihat detail",
          },
        ],
      },
      {
        title: "Perawatan Intensif & Diagnostik",
        items: [
          {
            name: "NICU & PICU",
            icon: <LuHeartPulse />,
            desc: "Ruang perawatan intensif untuk bayi baru lahir (NICU) dan anak (PICU) dengan pemantauan ketat 24 jam.",
          },
          {
            name: "USG 4D",
            icon: <LuScanLine />,
            desc: "Pemeriksaan kehamilan dengan gambaran janin tiga dimensi bergerak untuk memantau tumbuh kembang janin.",
          },
        ],
      },
      {
        title: "Tindakan Ginekologi",
        items: [
          {
            name: "Histeroskopi",
            icon: <LuSearchCheck />,
            desc: "Pemeriksaan dan tindakan pada rongga rahim menggunakan kamera tipis melalui jalan lahir, tanpa sayatan.",
          },
        ],
      },
    ],
    keunggulan: [
      { title: "Ibu & Anak Terpadu", desc: "Penanganan berkesinambungan sejak kehamilan hingga tumbuh kembang anak." },
      { title: "Perawatan Intensif", desc: "NICU dan PICU siaga untuk bayi dan anak kondisi kritis." },
      { title: "Subspesialis", desc: "Didukung dokter subspesialis ETIA, fetomaternal, dan onkologi ginekologi." },
    ],
    doctors: {
      codes: ["Sp.OG", "Sp.A"],
      limit: 4,
      allLink: "/informasi/jadwal-dokter/dokter-spesialis-kandungan?kd_sps=Sp.OG",
    },
  },

  /* ------------------------------------------------------------------ */
  {
    id: 12,
    slug: "tindakan-non-invasif",
    image: asset("/assets/unggulan/TINDAKAN INVASIF.png"),
    banner: asset("/assets/unggulan/TINDAKAN INVASIF.png"),
    description: "Tindakan Non Invasif",
    subtitle: "Pemeriksaan & tindakan tanpa pembedahan",
    summary:
      "Endoskopi, bronkoskopi, FESS THT, laparoskopi, dan cryosurgery — tindakan minim sayatan dengan pemulihan lebih cepat.",
    icon: <LuScanLine />,
    alt: "Tindakan Non Invasif",
    link: `${BASE}/tindakan-non-invasif`,
    intro:
      "Tindakan non invasif dan minimal invasif memungkinkan dokter memeriksa serta menangani gangguan di dalam tubuh tanpa sayatan besar. Pasien merasakan nyeri yang lebih ringan, risiko infeksi lebih rendah, dan masa pemulihan yang lebih singkat.",
    highlights: [
      "Tanpa / minim sayatan",
      "Nyeri lebih ringan",
      "Pemulihan lebih singkat",
    ],
    groups: [
      {
        title: "Endoskopi",
        items: [
          {
            name: "Endoskopi",
            icon: <LuScanLine />,
            desc: "Pemeriksaan saluran cerna atas dan bawah dengan kamera fleksibel untuk diagnosis maupun tindakan.",
            image: asset("/assets/unggulan/endoskopi-new.jpeg"),
            link: `${BASE}/endoskopi`,
            linkLabel: "Lihat detail",
          },
          {
            name: "Bronkoskopi",
            icon: <LuActivity />,
            desc: "Pemeriksaan saluran napas dan paru menggunakan kamera tipis, termasuk pengambilan sampel jaringan.",
          },
        ],
      },
      {
        title: "Bedah Minimal Invasif",
        items: [
          {
            name: "FESS THT",
            icon: <LuTarget />,
            desc: "Functional Endoscopic Sinus Surgery — tindakan sinusitis kronis dan polip hidung dengan endoskop melalui lubang hidung.",
          },
          {
            name: "Laparoskopi",
            icon: <LuWorkflow />,
            desc: "Operasi rongga perut melalui sayatan kecil dengan bantuan kamera, misalnya untuk usus buntu, kandung empedu, dan kista.",
          },
          {
            name: "Cryosurgery",
            icon: <LuShieldCheck />,
            desc: "Tindakan dengan suhu sangat dingin untuk menghancurkan jaringan abnormal, seperti lesi pada kulit atau leher rahim.",
          },
        ],
      },
    ],
    keunggulan: [
      { title: "Minim Sayatan", desc: "Luka tindakan kecil atau tanpa luka sama sekali." },
      { title: "Lebih Nyaman", desc: "Nyeri pasca tindakan lebih ringan dibanding operasi terbuka." },
      { title: "Cepat Pulih", desc: "Lama rawat inap lebih singkat dan pasien lebih cepat beraktivitas." },
    ],
  },
];

export const getLayananUnggulan = (slug) =>
  listLayananUnggulan.find((item) => item.slug === slug);
