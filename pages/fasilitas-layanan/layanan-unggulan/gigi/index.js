import React from "react";
import LayananUnggulanDetail from "../../../../components/LayananUnggulan/LayananUnggulanDetail";
import { getLayananUnggulan } from "../../../../components/List/listLayananUnggulan";

const data = getLayananUnggulan("gigi");

export default function LayananGigi() {
  return <LayananUnggulanDetail data={data} />;
}
