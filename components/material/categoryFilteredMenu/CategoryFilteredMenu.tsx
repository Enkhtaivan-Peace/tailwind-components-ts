import Menu from "components/ui/menu/Menu";
import React from "react";
import { ICatFilterMenu } from "./_interface";

function CategoryFilteredMenu(props: ICatFilterMenu): JSX.Element {
  const { categories } = props;
  console.log(categories);

  return <div className=""></div>;
}

export default CategoryFilteredMenu;
