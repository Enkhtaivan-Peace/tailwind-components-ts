import React, { useEffect, useState } from "react";
import NextHead from "components/layouts/admin/layout/head/NextHead";
import CategoryFilteredMenu from "components/material/categoryFilteredMenu/CategoryFilteredMenu";
import { NextPage } from "next";

const CategoryFilterMenuPage: NextPage = () => {
  const [categories, setCategories] = useState<Array<any>>([]);
  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((json) => setCategories(json));
  }, []);
  console.log("PROCESS.ENV++++++", process.env.NEXTAUTH_URL);

  return (
    <>
      <NextHead
        title={"cat filtered menu"}
        meta={{ name: "adwawd", content: "" }}
      />
      <div>
        <CategoryFilteredMenu categories={categories} />
      </div>
    </>
  );
};

export default CategoryFilterMenuPage;
