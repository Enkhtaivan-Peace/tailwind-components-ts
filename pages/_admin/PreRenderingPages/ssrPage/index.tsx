import { GetServerSideProps, NextPage } from "next";
import React from "react";

const SsrPage: NextPage = () => {
  return <div>SsrPage</div>;
};

export default SsrPage;

// req болгон дээр тухайн хуудсыг сервэр талд шинээр build хийгээд client руу илгээнэ.
//
export const getServerSideProps: GetServerSideProps = async (context) => {
  const res = await fetch(`https://.../data`);
  const data = await res.json();

  if (!data) {
    return {
      notFound: true,
    };
  }
  return {
    props: { data },
  };
};
