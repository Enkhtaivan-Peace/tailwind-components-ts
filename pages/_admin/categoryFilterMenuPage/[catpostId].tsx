import { Text, Title } from "components/ui/typography/Typography";
import { GetStaticPaths, GetStaticProps, NextPage } from "next";
import Image from "next/image";
import React from "react";

const CatPostdetailPage: NextPage = ({ product }: any) => {
  const { title, description, thumbnail } = product;
  return (
    <div>
      <Title text={title} info bold />
      <Text text={description} primary />
    </div>
  );
};

export const getStaticProps: GetStaticProps = async (context) => {
  console.log(`context:`, context.params);
  const id = context?.params?.catpostId;
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product = await res.json();

  if (!product) {
    return { notFound: true };
  }
  return {
    props: { product },
  };
};
// боломжит бүх url - үүдийг гаргаж өгдөг функц
export const getStaticPaths: GetStaticPaths = async () => {
  const res = await fetch(`https://dummyjson.com/products`);
  const products = await res.json();

  const data = products.products.map((product: any) => ({
    params: {
      catpostId: product.id.toString(),
    },
  }));
  return {
    paths: data,
    fallback: false, // paths - д байгаагаас өөр cid - тэй зам орж ирвэл 404 хуудсыг үзүүлнэ
  };
};

export default CatPostdetailPage;
