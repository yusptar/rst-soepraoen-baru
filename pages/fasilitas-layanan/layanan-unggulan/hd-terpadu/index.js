import React from "react";
import LayananUnggulanDetail from "../../../../components/LayananUnggulan/LayananUnggulanDetail";
import { getLayananUnggulan } from "../../../../components/List/listLayananUnggulan";

const data = getLayananUnggulan("hd-terpadu");

export default function LayananHdTerpadu() {
  return <LayananUnggulanDetail data={data} />;
}
