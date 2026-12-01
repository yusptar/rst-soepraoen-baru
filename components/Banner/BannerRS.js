import React from "react";
import PropTypes from "prop-types";
import Image from "next/image";
import { asset } from "../../helpers/asset";

function BannerRS({ title, subtitle }) {
  return (
    <div className="mx-auto mt-3 w-full md:w-11/12 2xl:w-4/5">
      <div className="relative isolate flex min-h-[10rem] items-center overflow-hidden bg-blue-950 sm:min-h-[12rem] md:min-h-[14rem] md:rounded-2xl lg:min-h-[16rem]">
        {/* background image */}
        <Image
          src={asset("/assets/bg-rssoepraoen-senja.png")}
          alt="Rumah Sakit dr Soepraoen"
          fill
          priority
          sizes="(min-width: 768px) 92vw, 100vw"
          className="-z-30 object-cover object-[center_75%]"
        />

        {/* overlay: gelap di kiri agar judul terbaca, memudar ke kanan */}
        <div className="absolute inset-0 -z-20 bg-gradient-to-r from-blue-950/90 via-blue-900/70 to-blue-900/30" />

        {/* aksen cahaya lembut */}
        <div
          className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-blue-400/25 blur-3xl"
          aria-hidden="true"
        />

        {/* content */}
        <div className="w-full px-6 py-8 text-center sm:px-10 md:px-14 md:text-center lg:px-16">
          <h1 className="text-2xl font-bold leading-tight tracking-tight text-white drop-shadow-md sm:text-3xl lg:text-5xl">
            {title}
          </h1>
          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-white/80 md:mx-0" />
          {subtitle && (
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-blue-100 md:mx-0 md:text-base">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

BannerRS.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
};

export default BannerRS;