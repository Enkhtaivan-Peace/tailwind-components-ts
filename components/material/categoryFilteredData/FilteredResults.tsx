import Grid from "components/ui/grid/Grid";
import React from "react";
import { useAppSelector } from "redux/hooks";
import { selectProductStore } from "redux/products/productSlice";
import Card2 from "../cards/Card2";

function FilteredResults(): JSX.Element {
  const { products } = useAppSelector(selectProductStore);
  return (
    <Grid gap={10}>
      {products &&
        products!.length > 0 &&
        products?.map((product, idx) => (
          <Card2 key={"product" + idx} item={product} />
        ))}
    </Grid>
  );
}

export default FilteredResults;
