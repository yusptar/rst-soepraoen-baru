import React from "react";
import Link from "next/link";
import BannerRS from "../../components/Banner/BannerRS";
import MapWidget from "../../components/Map/Map";
import { listContact } from "../../components/List/ListContact";
import { FaMapMarkedAlt } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

const MAPS_URL = "https://goo.gl/maps/J7HFRPjREchDrxae7";
const ADDRESS =
  "Jl. S. Supriadi No.22, Sukun, Kec. Sukun, Kota Malang, Jawa Timur 65112";

export default function Contact() {
  return (
    <>
      {/* image banner */}
      <BannerRS title="Hubungi Kami" url="/profil/denah-rumah-sakit" />
      {/* image banner */}

      {/* content */}
      <section className="mx-auto max-w-6xl px-4 py-10 md:py-14">
        {/* intro */}
        <header className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Kami siap membantu
          </h1>
          <p className="mt-2 text-sm text-gray-500 md:text-base">
            Hubungi layanan yang Anda butuhkan, atau kunjungi langsung rumah
            sakit kami.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
          {/* daftar kontak */}
          <ul className="grid grid-cols-1 content-start gap-3 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
            {listContact.map((contact) => {
              const isExternal = contact.link.startsWith("http");
              // viewBox ada = ikon SVG berwarna (Email, Instagram, YouTube)
              const isBrandSvg = Boolean(contact.viewBox);

              return (
                <li key={contact.id}>
                  <Link
                    href={contact.link}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={`group flex h-full items-center gap-4 rounded-2xl p-4 text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2 ${contact.color}`}
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                        isBrandSvg ? "bg-white shadow-sm" : "bg-white/25"
                      }`}
                    >
                      {isBrandSvg ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox={contact.viewBox}
                          className="h-7 w-7"
                          aria-hidden="true"
                        >
                          {contact.icon}
                        </svg>
                      ) : (
                        contact.icon
                      )}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold md:text-base">
                        {contact.title}
                      </span>
                      <span className="mt-0.5 block break-words text-sm leading-snug text-white/90">
                        {contact.content}
                      </span>
                    </span>

                    <FiArrowUpRight className="h-5 w-5 shrink-0 text-white/80 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* alamat + peta */}
          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white lg:sticky lg:top-24">
              <div className="h-[280px] sm:h-[360px] lg:h-[420px]">
                <MapWidget className="h-full w-full" />
              </div>

              <div className="flex flex-col gap-4 border-t border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between md:p-5">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-900 text-white">
                    <FaMapMarkedAlt size={20} />
                  </span>
                  <div>
                    <h2 className="text-base font-semibold text-gray-900">
                      Alamat
                    </h2>
                    <p className="text-sm leading-snug text-gray-500">
                      {ADDRESS}
                    </p>
                  </div>
                </div>

                <Link
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-blue-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2"
                >
                  Buka di Maps
                  <FiArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* content */}
    </>
  );
}