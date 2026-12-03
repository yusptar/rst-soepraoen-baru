import React from "react";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import LayananUnggulanDetail from "../../../../components/LayananUnggulan/LayananUnggulanDetail";
import { getLayananUnggulan } from "../../../../components/List/listLayananUnggulan";
import { listPaket } from "../../../../components/List/listPaket";
import { rupiah } from "../../../../helpers/CurrencyFormatter";

const data = getLayananUnggulan("medical-checkup");
const TARIF_LINK = "/informasi/tarif-pelayanan/medical-checkup";

const alurMCU = [
  { title: "Pendaftaran", desc: "Datang ke loket MCU atau hubungi kami untuk memilih paket pemeriksaan." },
  { title: "Persiapan", desc: "Ikuti petunjuk persiapan, misalnya puasa sebelum pemeriksaan laboratorium." },
  { title: "Pemeriksaan", desc: "Pemeriksaan fisik, laboratorium, dan penunjang sesuai paket yang dipilih." },
  { title: "Hasil & Konsultasi", desc: "Hasil pemeriksaan dijelaskan oleh dokter beserta saran tindak lanjut." },
];

export default function LayananMedicalCheckup() {
  const paketTampil = listPaket.slice(0, 4);

  return (
    <LayananUnggulanDetail data={data}>
      {/* paket & tarif singkat */}
      {paketTampil.length > 0 && (
        <section className="mt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">Tarif</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-blue-900 sm:text-3xl">
                Paket Medical Check Up
              </h2>
            </div>
            <Link
              href={TARIF_LINK}
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-900 hover:underline"
            >
              Lihat semua paket <LuArrowRight />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {paketTampil.map((paket) => (
              <Link
                key={paket.nama}
                href={TARIF_LINK}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-900/30 hover:shadow-lg"
              >
                <p className="text-sm font-semibold text-blue-700">{paket.nama}</p>
                <p className="mt-1 min-h-[2.5rem] text-sm text-slate-600">{paket.keterangan}</p>
                <p className="mt-4 text-xl font-bold text-blue-900">
                  {paket.biaya === "-" ? "-" : rupiah(paket.biaya)}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-900">
                  Detail paket
                  <LuArrowRight className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* alur */}
      <section className="mt-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">Alur Layanan</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-blue-900 sm:text-3xl">
          Langkah Medical Check Up
        </h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {alurMCU.map((step, i) => (
            <li key={step.title} className="relative rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-900 text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-3 font-semibold text-blue-900">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.desc}</p>
            </li>
          ))}
        </ol>
      </section>
    </LayananUnggulanDetail>
  );
}
