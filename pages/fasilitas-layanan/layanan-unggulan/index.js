import React from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import { LuArrowRight, LuMessageCircle, LuCalendarDays } from "react-icons/lu";
import BannerRS from "../../../components/Banner/BannerRS";
import { listLayananUnggulan } from "../../../components/List/listLayananUnggulan";
import { toAnchor } from "../../../components/LayananUnggulan/LayananUnggulanDetail";

const MAX_CHIPS = 5;

export default function LayananUnggulan() {
  return (
    <>
      <Head>
        <title>Layanan Unggulan | RST dr. Soepraoen</title>
      </Head>

      <BannerRS
        title="Layanan Unggulan Rumah Sakit"
        subtitle="Fasilitas modern dan tim dokter berpengalaman untuk kebutuhan kesehatan Anda."
      />

      <section className="bg-white">
        <div className="mx-auto w-11/12 max-w-7xl py-10 2xl:w-4/5 md:py-14">
          {/* heading */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
              Layanan Unggulan Saat Ini
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-blue-900 sm:text-4xl">
              Layanan Unggulan Rumah Sakit
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Pilih layanan untuk melihat sub layanan, fasilitas, dan jadwal dokter.
            </p>
          </div>

          {/* menu cepat */}
          <nav aria-label="Menu layanan unggulan" className="mt-8">
            <ul className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible">
              {listLayananUnggulan.map((l) => (
                <li key={l.slug} className="flex-none">
                  <Link
                    href={l.link}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-blue-900 shadow-sm transition-colors hover:border-blue-900 hover:bg-blue-900 hover:text-white"
                  >
                    <span className="text-base">{l.icon}</span>
                    {l.description}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-5">
            {listLayananUnggulan.map((item, index) => {
              const subItems = (item.groups ?? []).flatMap((g) => g.items);
              const extra = subItems.length - MAX_CHIPS;
              return (
                <article
                  key={item.slug ?? index}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-900/30 hover:shadow-xl"
                >
                  {/* image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      priority={index < 4}
                      sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-blue-950/60 to-transparent" />
                    <span className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-xl text-blue-900 shadow">
                      {item.icon}
                    </span>
                  </div>

                  {/* content */}
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-lg font-semibold leading-snug text-blue-900 sm:text-xl">
                      {/* stretched link: seluruh kartu dapat diklik */}
                      <Link
                        href={item.link}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {item.description}
                      </Link>
                    </h2>
                    {item.summary && (
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                        {item.summary}
                      </p>
                    )}

                    {subItems.length > 0 && (
                      <ul className="relative z-10 mt-4 flex flex-wrap gap-1.5">
                        {subItems.slice(0, MAX_CHIPS).map((s) => (
                          <li key={s.name}>
                            <Link
                              href={`${item.link}#${toAnchor(s.name)}`}
                              className="inline-block rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-900 ring-1 ring-blue-100 transition-colors hover:bg-blue-900 hover:text-white"
                            >
                              {s.name}
                            </Link>
                          </li>
                        ))}
                        {extra > 0 && (
                          <li className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                            +{extra} lainnya
                          </li>
                        )}
                      </ul>
                    )}

                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-blue-900">
                      Selengkapnya
                      <LuArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-blue-900 px-6 py-8 text-white sm:px-10 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">Butuh informasi lebih lanjut?</h2>
              <p className="mt-1 text-sm text-blue-100 sm:text-base">
                Tim kami siap membantu menjelaskan layanan dan jadwal dokter.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/informasi/jadwal-dokter"
                className="btn border-0 bg-white normal-case text-blue-900 hover:bg-blue-50"
              >
                <LuCalendarDays className="mr-2 text-lg" /> Jadwal Dokter
              </Link>
              <Link
                href="/contact/whatsapp"
                className="btn border-0 bg-amber-400 normal-case text-blue-950 hover:bg-amber-300"
              >
                <LuMessageCircle className="mr-2 text-lg" /> Hubungi via WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
