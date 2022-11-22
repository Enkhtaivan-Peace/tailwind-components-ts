import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "redux/hooks";
import { selectProductStore, setProducts } from "./productSlice";

function useProducts(productsData: Array<any>) {
  const dispatch = useAppDispatch();
  const { products } = useAppSelector(selectProductStore);
  useEffect(() => {
    dispatch(setProducts({ data: productsData }));
  }, []);
  return { products };
}

export default useProducts;
