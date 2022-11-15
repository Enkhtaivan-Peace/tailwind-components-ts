import React from "react";
import Head from "next/head";
import { IHead } from "./_interface";
function NextHead(props: IHead): JSX.Element {
  const {} = props;
  return (
    <Head>
      <title>tailwind components for LsWare team</title>
      <meta name="description" content="using typescript and tailwind nextjs" />
      <link rel="icon" href="./ico.png" />
    </Head>
  );
}

export default NextHead;
