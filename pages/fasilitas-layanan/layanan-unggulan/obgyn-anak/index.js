import React from "react";
import LayananUnggulanDetail from "../../../../components/LayananUnggulan/LayananUnggulanDetail";
import { getLayananUnggulan } from "../../../../components/List/listLayananUnggulan";

const data = getLayananUnggulan("obgyn-anak");

export default function LayananObgynAnak() {
  return <LayananUnggulanDetail data={data} />;
}
