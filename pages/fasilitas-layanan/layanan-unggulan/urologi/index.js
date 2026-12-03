import React from "react";
import LayananUnggulanDetail from "../../../../components/LayananUnggulan/LayananUnggulanDetail";
import { getLayananUnggulan } from "../../../../components/List/listLayananUnggulan";

const data = getLayananUnggulan("urologi");

export default function LayananUrologi() {
  return <LayananUnggulanDetail data={data} />;
}
