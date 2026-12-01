import React from "react";
import Image from "next/image";
import Link from "next/link";
import BannerRS from "../../../components/Banner/BannerRS";
import { listLayananUnggulan } from "../../../components/List/listLayananUnggulan";

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export default function LayananUnggulan() {
  return (
    <>
      <BannerRS title="Layanan Unggulan Rumah Sakit" />

      <section className="bg-white">
        <div className="mx-auto w-11/12 2xl:w-4/5 max-w-7xl py-10 md:py-16">
          {/* heading */}
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-blue-900">
              Layanan Unggulan Rumah Sakit
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
              Fasilitas modern dan tim dokter berpengalaman, siap memberikan
              layanan kesehatan yang sesuai dengan kebutuhan Anda.
            </p>
          </div>

          {/* grid */}
          <div className="mt-10 md:mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {listLayananUnggulan.map((information, index) => (
              <Link
                key={index}
                href={information.link}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-900/30 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
              >
                {/* image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={information.image}
                    alt={information.alt}
                    fill
                    priority={index < 3}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                  />
                </div>

                {/* content */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h2 className="text-lg sm:text-xl font-semibold leading-snug text-blue-900">
                    {information.title ?? information.description}
                  </h2>

                  {/* opsional: isi field "summary" di listLayananUnggulan */}
                  {information.summary && (
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                      {information.summary}
                    </p>
                  )}

                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-blue-900">
                    More details
                    <ArrowIcon />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}