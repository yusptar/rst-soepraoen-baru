import React from "react";
import LayananUnggulanDetail from "../../../../components/LayananUnggulan/LayananUnggulanDetail";
import { getLayananUnggulan } from "../../../../components/List/listLayananUnggulan";

const data = getLayananUnggulan("tindakan-non-invasif");

export default function LayananTindakanNonInvasif() {
  return <LayananUnggulanDetail data={data} />;
}
