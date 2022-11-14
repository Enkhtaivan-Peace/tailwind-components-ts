import React from "react";
import Head from "next/head";
import { ILayout } from "./_interface";
import Header from "./header/Header";
import Footer from "./footer/Footer";
import Sidebar from "./sidebar/Sidebar";
function Layout(props: ILayout): JSX.Element {
  const { children } = props;
  return (
    <div className="flex flex-col ">
      <Head>
        <title>tailwind components for LsWare team</title>
        <meta
          name="description"
          content="using typescript and tailwind nextjs"
        />
        <link rel="icon" href="./ico.png" />
      </Head>
      <Header />
      <Sidebar />
      <div>{children}</div>
      <Footer />
    </div>
  );
}

export default Layout;
