import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import {
  LuArrowRight,
  LuCheckCircle2,
  LuCalendarDays,
  LuMessageCircle,
  LuClipboardCheck,
  LuBadgeCheck,
} from "react-icons/lu";
import BannerRS from "../Banner/BannerRS";
import JadwalDokter from "../Schedule/JadwalDokter";
import { HTTP } from "../../services/NetworkServices";
import { listLayananUnggulan } from "../List/listLayananUnggulan";

const BASE = "/fasilitas-layanan/layanan-unggulan";

/* id anchor yang aman untuk URL, mis. "Gigi Bedah Mulut" -> "gigi-bedah-mulut" */
export const toAnchor = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function SectionHeading({ eyebrow, title, desc, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-1 text-2xl font-bold tracking-tight text-blue-900 sm:text-3xl">
        {title}
      </h2>
      {desc && (
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          {desc}
        </p>
      )}
    </div>
  );
}

SectionHeading.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string.isRequired,
  desc: PropTypes.string,
  center: PropTypes.bool,
};

/* Kartu sub layanan */
function SubLayananCard({ item, showImage = true }) {
  const content = (
    <>
      {showImage && item.image && (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-900 ring-1 ring-blue-100 transition-colors group-hover:bg-blue-900 group-hover:text-white">
            {item.icon}
          </span>
          <h4 className="pt-2 text-base font-semibold leading-snug text-blue-900 sm:text-lg">
            {item.name}
          </h4>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.desc}</p>
        {item.link && (
          <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-blue-900">
            {item.linkLabel ?? "Lihat detail"}
            <LuArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        )}
      </div>
    </>
  );

  const base =
    "group flex h-full scroll-mt-40 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 md:scroll-mt-56";

  return item.link ? (
    <Link
      id={toAnchor(item.name)}
      href={item.link}
      className={`${base} hover:-translate-y-1 hover:border-blue-900/30 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300`}
    >
      {content}
    </Link>
  ) : (
    <div id={toAnchor(item.name)} className={`${base} hover:border-blue-900/20 hover:shadow-md`}>
      {content}
    </div>
  );
}

SubLayananCard.propTypes = { item: PropTypes.object.isRequired, showImage: PropTypes.bool };

/* Jadwal dokter: ambil dari API per kode spesialis, aman bila gagal */
function DoctorSection({ config }) {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const results = await Promise.all(
          config.codes.map((code) =>
            HTTP.GET(`/spesialis/${code}`)
              .then((res) => res?.data?.result?.dokter ?? [])
              .catch(() => [])
          )
        );
        let list = results.flat();
        if (config.preferKdDokter?.length) {
          const prefer = list.filter((d) => config.preferKdDokter.includes(String(d.kd_dokter)));
          const rest = list.filter((d) => !config.preferKdDokter.includes(String(d.kd_dokter)));
          list = [...prefer, ...rest];
        }
        if (active) setDoctors(list.slice(0, config.limit ?? 3));
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [config]);

  if (!loading && doctors.length === 0) return null;

  return (
    <section id="jadwal-dokter" className="scroll-mt-40 md:scroll-mt-56">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading eyebrow="Tim Dokter" title="Jadwal Dokter" />
        {config.allLink && (
          <Link
            href={config.allLink}
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-900 hover:underline"
          >
            Lihat semua jadwal <LuArrowRight />
          </Link>
        )}
      </div>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-gray-50 p-4 sm:p-6">
        {loading ? (
          <div className="space-y-4" aria-busy="true">
            {[0, 1].map((i) => (
              <div key={i} className="flex animate-pulse items-center gap-4">
                <div className="h-16 w-16 rounded-lg bg-slate-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-1/2 rounded bg-slate-200" />
                  <div className="h-3 w-1/3 rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          doctors.map((doctor, index) => (
            <JadwalDokter key={`${doctor.kd_dokter}-${index}`} doctor={doctor} />
          ))
        )}
      </div>
    </section>
  );
}

DoctorSection.propTypes = { config: PropTypes.object.isRequired };

export default function LayananUnggulanDetail({ data, children }) {
  const subItems = data.groups.flatMap((g) => g.items);
  const others = listLayananUnggulan.filter((l) => l.slug !== data.slug);

  const scrollTo = (e, id) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    if (window.history?.replaceState) window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      <Head>
        <title>{`${data.description} | Layanan Unggulan RST dr. Soepraoen`}</title>
        <meta name="description" content={data.summary} />
      </Head>

      <BannerRS title={`Layanan ${data.description}`} subtitle={data.subtitle} />

      <div className="mx-auto w-11/12 max-w-7xl 2xl:w-4/5">
        {/* breadcrumb */}
        <nav aria-label="Breadcrumb" className="mt-5 text-xs text-slate-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-blue-900">Beranda</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={BASE} className="hover:text-blue-900">Layanan Unggulan</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-blue-900" aria-current="page">
              {data.description}
            </li>
          </ol>
        </nav>

        {/* hero */}
        <section className="mt-6 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-lg ring-1 ring-slate-900/5">
              <Image
                src={data.banner ?? data.image}
                alt={data.alt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 92vw"
                className="object-cover"
              />
            </div>
            <div
              className="absolute -bottom-4 -right-4 -z-10 hidden h-40 w-40 rounded-2xl bg-blue-100 lg:block"
              aria-hidden="true"
            />
          </div>

          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900 ring-1 ring-blue-100">
              <span className="text-base">{data.icon}</span> Layanan Unggulan
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-blue-900 sm:text-4xl">
              {data.description}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {data.intro}
            </p>

            {data.highlights?.length > 0 && (
              <ul className="mt-6 grid gap-3 sm:grid-cols-1">
                {data.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
                    <LuCheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-blue-700" />
                    {h}
                  </li>
                ))}
              </ul>
            )}

            {data.stats?.length > 0 && (
              <div className="mt-6 grid grid-cols-3 gap-3">
                {data.stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-slate-200 bg-white p-3 text-center shadow-sm"
                  >
                    <p className="text-2xl font-bold text-blue-900 sm:text-3xl">{s.value}</p>
                    <p className="mt-1 text-xs text-slate-500">{s.label}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {data.cta && (
                <Link
                  href={data.cta.link}
                  className="btn border-0 bg-blue-900 normal-case text-white hover:bg-blue-800"
                >
                  <LuClipboardCheck className="mr-2 text-lg" /> {data.cta.label}
                </Link>
              )}
              {data.doctors && (
                <a
                  href="#jadwal-dokter"
                  onClick={(e) => scrollTo(e, "jadwal-dokter")}
                  className={`btn normal-case ${
                    data.cta
                      ? "border-blue-900 bg-white text-blue-900 hover:border-blue-900 hover:bg-blue-50"
                      : "border-0 bg-blue-900 text-white hover:bg-blue-800"
                  }`}
                >
                  <LuCalendarDays className="mr-2 text-lg" /> Jadwal Dokter
                </a>
              )}
              <Link
                href="/contact/whatsapp"
                className="btn border-blue-900 bg-white normal-case text-blue-900 hover:border-blue-900 hover:bg-blue-50"
              >
                <LuMessageCircle className="mr-2 text-lg" /> Konsultasi via WhatsApp
              </Link>
            </div>

            {data.extraLinks?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {data.extraLinks.map((l) => (
                  <Link
                    key={l.link}
                    href={l.link}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-900 underline-offset-4 hover:underline"
                  >
                    {l.label} <LuArrowRight />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* sub menu (sesuai brosur layanan unggulan) */}
        <nav
          aria-label={`Sub layanan ${data.description}`}
          className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Sub Layanan {data.description}
          </p>
          <ul className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible">
            {subItems.map((item) => {
              const id = toAnchor(item.name);
              return (
                <li key={id} className="flex-none">
                  <a
                    href={`#${id}`}
                    onClick={(e) => scrollTo(e, id)}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-blue-900 shadow-sm transition-colors hover:border-blue-900 hover:bg-blue-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <span className="text-base">{item.icon}</span>
                    {item.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* daftar sub layanan per kelompok */}
        <section className="mt-12 space-y-12">
          <SectionHeading
            eyebrow="Jenis Layanan"
            title={`Layanan ${data.description}`}
            desc={
              subItems.some((i) => i.link)
                ? "Klik kartu yang memiliki tautan untuk melihat informasi layanan secara lebih rinci."
                : undefined
            }
          />
          {data.groups.map((group) => (
            <div key={group.title}>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-6 w-1.5 rounded-full bg-blue-900" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-slate-800 sm:text-xl">{group.title}</h3>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {/* gambar hanya tampil bila semua kartu di kelompok punya gambar, agar tinggi kartu seragam */}
                {group.items.map((item) => (
                  <SubLayananCard
                    key={item.name}
                    item={item}
                    showImage={group.items.every((i) => i.image)}
                  />
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* konten tambahan khusus halaman */}
        {children}

        {/* galeri */}
        {data.gallery?.length > 0 && (
          <section className="mt-16">
            <SectionHeading eyebrow="Fasilitas" title="Galeri" />
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
              {data.gallery.map((src, i) => (
                <div
                  key={src}
                  className={`relative overflow-hidden rounded-xl bg-slate-100 ${
                    i === 0 ? "col-span-2 aspect-[16/9] md:col-span-1 md:row-span-2 md:aspect-auto" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Fasilitas ${data.description} RST dr. Soepraoen`}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* keunggulan */}
        {data.keunggulan?.length > 0 && (
          <section className="mt-16 overflow-hidden rounded-3xl bg-blue-900 px-6 py-10 text-white sm:px-10 sm:py-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">
                Mengapa memilih kami
              </p>
              <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                Keunggulan Layanan {data.description}
              </h2>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.keunggulan.map((k) => (
                <div key={k.title} className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur-sm">
                  <LuBadgeCheck className="h-7 w-7 text-amber-300" />
                  <h3 className="mt-3 text-lg font-semibold">{k.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-blue-100">{k.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* layanan penunjang terkait */}
        {data.related?.length > 0 && (
          <section className="mt-16">
            <SectionHeading eyebrow="Penunjang" title="Layanan Terkait" />
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {data.related.map((r) => (
                <Link
                  key={r.link}
                  href={r.link}
                  className="group relative flex aspect-[16/9] items-end overflow-hidden rounded-2xl bg-slate-200 shadow-sm"
                >
                  <Image
                    src={r.image}
                    alt={r.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/85 via-blue-950/20 to-transparent" />
                  <span className="relative flex w-full items-center justify-between p-4 text-lg font-semibold text-white">
                    {r.name}
                    <LuArrowRight className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* jadwal dokter */}
        {data.doctors && (
          <div className="mt-16">
            <DoctorSection config={data.doctors} />
          </div>
        )}

        {/* layanan unggulan lainnya */}
        <section className="mb-14 mt-16">
          <SectionHeading eyebrow="Jelajahi" title="Layanan Unggulan Lainnya" />
          <div className="-mx-1 mt-6 flex snap-x gap-4 overflow-x-auto px-1 pb-3 lg:grid lg:grid-cols-4 lg:overflow-visible">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={o.link}
                className="group flex w-64 flex-none snap-start items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-900/30 hover:shadow-md lg:w-auto"
              >
                <div className="relative h-14 w-14 flex-none overflow-hidden rounded-xl bg-slate-100">
                  <Image src={o.image} alt={o.alt} fill sizes="56px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-blue-900">{o.description}</p>
                  <p className="line-clamp-1 text-xs text-slate-500">{o.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

LayananUnggulanDetail.propTypes = {
  data: PropTypes.object.isRequired,
  children: PropTypes.node,
};
