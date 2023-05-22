import Slider from "components/material/swiper/SwiperSlider";
import Flex from "components/ui/flex/Flex";
import { Title } from "components/ui/typography/Typography";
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
      <Flex column gap={50}>
        <Title text="Default slider:" info bold />
        <Slider
          items={products}
          cardName="CARD2"
          slidesPerView={{
            lg: 0,
            md: 0,
            sm: 0,
            xs: 0,
          }}
        />
        <Title text="slidesPerView props slider:" info bold />
        <Slider
          items={products}
          cardName="CARD2"
          slidesPerView={{ lg: 4, md: 3, sm: 1 }}
        />
        <Title text="slidesPerView props slider:" info bold />
        <Slider
          items={products}
          cardName="CARD2"
          slidesPerView={{ lg: 5, md: 3, sm: 1 }}
        />
        <Title text="Single Slider:" info bold />
        <Slider
          items={products}
          cardName="CARD2"
          slidesPerView={{
            lg: 1,
            md: 1,
            sm: 1,
            xs: 1,
          }}
        />
      </Flex>
    </div>
  );
};

export default SwiperPage;
