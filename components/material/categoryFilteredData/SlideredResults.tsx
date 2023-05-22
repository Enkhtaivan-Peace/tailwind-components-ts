import React from "react";
import { useAppSelector } from "redux/hooks";
import { selectProductStore } from "redux/products/productSlice";
import Slider from "../swiper/SwiperSlider";

function SlideredResults(): JSX.Element {
  const { products } = useAppSelector(selectProductStore);
  return (
    <div className="">
      {/* slide дээр ямар дизайнтай card - ийг харуулахыг cardname props - оор зааж өгдөг */}
      <Slider
        items={products!}
        cardName="CARD3"
        slidesPerView={{
          lg: 4,
          md: 3,
          sm: 2,
          xs: 1,
        }}
      />
    </div>
  );
}

export default SlideredResults;
