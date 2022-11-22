import Slider from "components/material/slider/Slider";
import { NextPage } from "next";
import React, { useState, useEffect } from "react";
const SwiperPage: NextPage = () => {
  const [products, setProducts] = useState<Array<any>>([]);
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=10")
      .then((res) => res.json())
      .then((json) => setProducts(json.products));
  }, []);
  return (
    <div className="container mx-auto">
      <Slider items={products} />
      <Slider items={products} />
    </div>
  );
};

export default SwiperPage;
