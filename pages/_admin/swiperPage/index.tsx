import Slider from "components/material/slider/Slider";
import { NextPage } from "next";
import React, { useState, useEffect } from "react";
import SwiperCore, { Navigation } from "swiper";
SwiperCore.use([Navigation]);
const SwiperPage: NextPage = () => {
  const [products, setProducts] = useState<Array<any>>([]);
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=10")
      .then((res) => res.json())
      .then((json) => setProducts(json.products));
  }, []);
  return (
    <div className="container mx-auto">
      <Slider
        items={products}
        nextPrevIds={{ next: "slider_1_nextBtn", prev: "slider_1_prevBtn" }}
      />
    </div>
  );
};

export default SwiperPage;
