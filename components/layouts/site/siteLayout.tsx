import { IChildren } from "components/ui/_uiInterfaces";
import React from "react";
import SiteFooter from "./siteFooter/SiteFooter";
import SiteHeader from "./siteHeader/SiteHeader";
import SiteMain from "./siteMain/SiteMain";
import SiteSidebar from "./siteSidebar/SiteSidebar";
interface ISiteLayout extends IChildren {}
function SiteLayout(props: ISiteLayout) {
  const { children } = props;
  return (
    <>
      <SiteHeader />
      <SiteSidebar />
      <SiteMain />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}

export default SiteLayout;
