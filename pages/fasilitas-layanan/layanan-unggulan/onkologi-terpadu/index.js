import React from "react";
import LayananUnggulanDetail from "../../../../components/LayananUnggulan/LayananUnggulanDetail";
import { getLayananUnggulan } from "../../../../components/List/listLayananUnggulan";

const data = getLayananUnggulan("onkologi-terpadu");

export default function LayananOnkologiTerpadu() {
  return <LayananUnggulanDetail data={data} />;
}
