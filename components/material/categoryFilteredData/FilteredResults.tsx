import Grid from "components/ui/grid/Grid";
import React from "react";
import { useAppSelector } from "redux/hooks";
import { selectProductStore } from "redux/products/productSlice";
import Card2 from "../cards/Card2";
import Card3 from "../cards/Card3";

function FilteredResults(): JSX.Element {
  const { products } = useAppSelector(selectProductStore);
  return (
    <Grid gap={10} minmax={350}>
      {products &&
        products!.length > 0 &&
        products?.map((product, idx) => (
          // <Card2 key={"product" + idx} item={product} />
          <Card3
            key={"product" + idx}
            item={product}
            href={"/_admin/categoryFilterMenuPage/" + product.id}
          />
        ))}
    </Grid>
  );
}

export default FilteredResults;
