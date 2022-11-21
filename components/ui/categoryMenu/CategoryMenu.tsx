import React from "react";
import { useDispatch } from "react-redux";
import { useAppDispatch } from "redux/hooks";
import { fetchProducts } from "redux/products/productSlice";
import { Title } from "../typography/Typography";
import { checkCatMenuProps } from "./_helpers";
import { ICatMenu } from "./_interface";

function CategoryMenu(props: ICatMenu): JSX.Element {
  const { items } = props;
  const dispatch = useAppDispatch();

  const handleClick = (item: string) => {
    dispatch(fetchProducts("/products/category/" + item));
  };
  return (
    <ul className={checkCatMenuProps(props)}>
      {items?.length > 0 &&
        items.map((item, idx) => (
          <li
            key={item + "-" + idx}
            className=" cursor-pointer"
            onClick={() => handleClick(item)}
          >
            <Title text={item} primary />
          </li>
        ))}
    </ul>
  );
}

export default CategoryMenu;
