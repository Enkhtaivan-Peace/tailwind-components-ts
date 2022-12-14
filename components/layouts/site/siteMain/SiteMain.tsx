import { IChildren } from "components/ui/_uiInterfaces";
import React from "react";
interface ISiteMain extends IChildren {}
function SiteMain(props: ISiteMain) {
  const { children } = props;
  return <main>{children}</main>;
}

export default SiteMain;
