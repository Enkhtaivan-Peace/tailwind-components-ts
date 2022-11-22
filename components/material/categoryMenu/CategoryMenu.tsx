import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useAppDispatch } from "redux/hooks";
import { fetchProducts } from "redux/products/productSlice";
import { Title } from "../../ui/typography/Typography";
import { checkCatMenuProps } from "./_helpers";
import { ICatMenu } from "./_interface";

function CategoryMenu(props: ICatMenu): JSX.Element {
  const { categories, model } = props;
  const dispatch = useAppDispatch();

  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const handleClick = (idx: number, all: boolean, item?: string) => {
    let resUrl = all ? "/" + model : model + "/category/" + item;
    dispatch(fetchProducts(resUrl));
    let id = all ? -1 : idx;
    setActiveIndex(id);
  };
  return (
    <ul className={checkCatMenuProps(props)}>
      <li
        className={`category-menu ${
          activeIndex === -1 ? "catmenu-active" : ""
        }`}
        onClick={() => handleClick(1, true)}
      >
        <Title text="All" />
      </li>
      {categories?.length > 0 &&
        categories.map((category, idx) => (
          <li
            key={category + "-" + idx}
            className={`category-menu ${
              idx === activeIndex ? "catmenu-active" : ""
            }`}
            onClick={() => handleClick(idx, false, category)}
          >
            <Title text={category} />
          </li>
        ))}
    </ul>
  );
}

export default CategoryMenu;
