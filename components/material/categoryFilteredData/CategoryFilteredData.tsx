import CategoryMenu from "components/material/categoryMenu/CategoryMenu";
import React from "react";
import FilteredResults from "./FilteredResults";
import { ICatFilterMenu } from "./_interface";

function CategoryFilteredData(props: ICatFilterMenu): JSX.Element {
  const { categories, model } = props;

  return (
    <div className="">
      <CategoryMenu categories={categories} model={model} />
      <FilteredResults />
    </div>
  );
}

export default CategoryFilteredData;
