import React from "react";
import { ILayout } from "./_interface";
import Header from "./header/Header";
import Footer from "./footer/Footer";
import Sidebar from "./sidebar/Sidebar";
import MobileMenu from "./mobileMenu/MobileMenu";
import NextHead from "./head/NextHead";
import Main from "./main/Main";

function Layout(props: ILayout): JSX.Element {
  const { children } = props;

  return (
    <div className="appContainer">
      <NextHead
        title={"tailwind code base"}
        meta={{ name: "dwad", content: "this is meta content" }}
      />
      <Header />
      <Sidebar />
      <MobileMenu />
      <Main children={children} />
      <Footer />
    </div>
  );
}

export default Layout;
