import CategoryMenu from "components/material/categoryMenu/CategoryMenu";
import React from "react";
import FilteredResults from "./FilteredResults";
import SlideredResults from "./SlideredResults";
import { ICatFilterMenu } from "./_interface";

const Components = [<FilteredResults />, <SlideredResults />];

function CategoryFilteredData(props: ICatFilterMenu): JSX.Element {
  const { categories, model, isSlideredData } = props;
  let renderComponentId = isSlideredData ? 1 : 0;
  return (
    <div className="">
      <CategoryMenu categories={categories} model={model} />
      {Components[renderComponentId]}
    </div>
  );
}

export default CategoryFilteredData;
