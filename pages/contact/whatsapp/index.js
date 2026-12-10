import React from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { FiChevronRight, FiArrowUpRight } from "react-icons/fi";

const listMenu = [
  {
    id: 1,
    title: "WA IGD",
    description: "Layanan gawat darurat 24 jam",
    link: "https://wa.me/6282330769738",
    accent: "from-emerald-500 to-green-600",
  },
  {
    id: 2,
    title: "WA Humas",
    description: "Informasi umum dan layanan rumah sakit",
    link: "https://wa.me/628113277303",
    accent: "from-sky-500 to-blue-600",
  },
  {
    id: 3,
    title: "WA MCU",
    description: "Pendaftaran dan informasi Medical Check Up",
    link: "https://wa.me/628113277265",
    accent: "from-violet-500 to-indigo-600",
  },
  {
    id: 4,
    title: "WA BROMPIT",
    description: "Pelayanan Ambulans Brompit (Pelayanan publik secara online dengan mudah dan cepat)",
    link: "https://wa.me/628113277300",
    accent: "from-red-500 to-white-600",
  },
];

export default function Whatsapp() {
  return (
    <section className="flex justify-center px-4 py-6 md:py-10">
      <div className="w-full max-w-5xl">
        {/* breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1 text-xs text-gray-500"
        >
          <Link href="/" className="transition hover:text-blue-900">
            Beranda
          </Link>
          <FiChevronRight className="h-3 w-3" />
          <Link
            href="/contact/whatsapp"
            className="font-medium text-blue-900"
          >
            Kontak WhatsApp
          </Link>
        </nav>

        {/* header */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-blue-900 to-blue-700 px-6 py-8 text-center text-white shadow-lg md:py-12">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/15 backdrop-blur">
            <FaWhatsapp className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-bold md:text-4xl">Hubungi Kami</h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-blue-100 md:text-base">
            Pilih layanan di bawah ini untuk terhubung langsung dengan tim kami
            melalui WhatsApp.
          </p>
        </div>

        {/* list contact */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listMenu.map((contact) => (
            <Link
              key={contact.id}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            >
              {/* garis aksen atas */}
              <span
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${contact.accent}`}
              />

              {/* icon */}
              <div
                className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${contact.accent} text-white shadow-md transition duration-300 group-hover:scale-110`}
              >
                <FaWhatsapp className="h-8 w-8" />
              </div>

              <h2 className="text-lg font-semibold text-gray-900 md:text-xl">
                {contact.title}
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {contact.description}
              </p>

              {/* CTA */}
              <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-green-50 px-4 py-1.5 text-sm font-medium text-green-700 transition group-hover:bg-green-600 group-hover:text-white">
                Chat Sekarang
                <FiArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}