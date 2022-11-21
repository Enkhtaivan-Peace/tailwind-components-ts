import { Title } from "components/ui/typography/Typography";
import { GetStaticProps, NextPage } from "next";
import Link from "next/link";
import React from "react";

const PreRenderingPage: NextPage = (props: any) => {
  const { posts } = props;
  return (
    <div>
      <Title text="Static Generation page:" semiBold info />
      <Link
        href="/_admin/preRenderingPages/ssrPage"
        className=" px-2 py-1 rounded text-white bg-green-200"
      >
        go to ssr page
      </Link>
      {/* <pre> {JSON.stringify(posts, undefined, 2)}</pre> */}
    </div>
  );
};
// SG  - мэдээлэл нь тогтмол байдаг хуудсыг сервэр талд урьдчилан build хийж cache -лээд тэдгээр cache-лэгдсэн хуудсыг client тал руу илгээнэ
export const getStaticProps: GetStaticProps = async (context) => {
  console.log(`context:`, context);
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await res.json();

  if (!posts) {
    return { notFound: true };
  }
  return {
    props: { posts },
    // revalidate: 10, // ISR - ийн тохиргоо
  };
};
export default PreRenderingPage;
