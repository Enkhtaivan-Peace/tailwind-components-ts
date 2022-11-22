import React, { useEffect } from "react";
import { GetStaticProps, NextPage } from "next";
import NextHead from "components/layouts/admin/layout/head/NextHead";
import CategoryFilteredData from "components/material/categoryFilteredData/CategoryFilteredData";
import useProducts from "redux/products/useProducts";

const CategoryFilterMenuPage: NextPage = (props: any) => {
  const { products, categories } = props;
  useProducts(products);
  return (
    <>
      <NextHead
        title={"cat filtered menu"}
        meta={{ name: "adwawd", content: "" }}
      />
      <div>
        <CategoryFilteredData categories={categories} model="products" />
      </div>
      <div>
        <CategoryFilteredData
          categories={categories}
          model="products"
          isSlideredData
        />
      </div>
    </>
  );
};
// SG  - мэдээлэл нь тогтмол байдаг хуудсыг сервэр талд урьдчилан build хийж cache -лээд тэдгээр cache-лэгдсэн хуудсыг client тал руу илгээнэ
export const getStaticProps: GetStaticProps = async (context) => {
  const prods = await fetch("https://dummyjson.com/products");
  const cats = await fetch("https://dummyjson.com/products/categories");
  const products = await prods.json();
  const categories = await cats.json();

  if (!products) {
    return { notFound: true };
  }
  return {
    props: { products, categories },
    // revalidate: 10, // ISR - ийн тохиргоо
  };
};

export default CategoryFilterMenuPage;
