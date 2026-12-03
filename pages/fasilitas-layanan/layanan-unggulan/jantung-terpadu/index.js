import React from "react";
import LayananUnggulanDetail from "../../../../components/LayananUnggulan/LayananUnggulanDetail";
import { getLayananUnggulan } from "../../../../components/List/listLayananUnggulan";

const data = getLayananUnggulan("jantung-terpadu");

export default function LayananJantungTerpadu() {
  return <LayananUnggulanDetail data={data} />;
}
