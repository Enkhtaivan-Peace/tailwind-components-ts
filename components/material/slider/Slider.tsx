import React, { useRef } from "react";
import { ISlider } from "./_interface";
import SwiperCore, { Navigation, Pagination, Scrollbar, A11y } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import Card2 from "../cards/Card2";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import Controllers from "./Controllers";
import { SlidePrevBtn, SlideNextBtn } from "./controlButtons";

function Slider(props: ISlider): JSX.Element {
  const {
    items,
    nextPrevIds: { prev, next },
  } = props;

  const slides =
    items?.length > 0 &&
    items.map((item, idx) => (
      <SwiperSlide key={idx}>
        <Card2 item={item} />
      </SwiperSlide>
    ));
  console.log(prev, next);
  return (
    <div className="swiperWrapper">
      <Swiper
        modules={[Navigation, Scrollbar, A11y]}
        spaceBetween={15}
        draggable
        onSwiper={(swiper) => console.log(swiper)}
        onSlideChange={() => console.log("slide change")}
        navigation={{ prevEl: prev, nextEl: next }}
        slidesPerView={1}
        breakpoints={{
          768: {
            slidesPerView: 2,
          },
          1280: {
            slidesPerView: 3,
          },
        }}
      >
        {slides}
      </Swiper>
      <SlidePrevBtn id={prev} />
      <SlideNextBtn id={next} />
    </div>
  );
}

export default Slider;
