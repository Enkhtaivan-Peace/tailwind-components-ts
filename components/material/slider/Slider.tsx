import React, { useState, useRef, useEffect } from "react";
import { ISlider } from "./_interface";
import SwiperCore, {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  EffectFlip,
} from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import Card2 from "../cards/Card2";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import Controllers from "./Controllers";
import { SlidePrevBtn, SlideNextBtn } from "./controlButtons";

function Slider(props: ISlider): JSX.Element {
  const { items } = props;
  const [swiper, setSwiper] = React.useState<any>();
  const prevRef = React.useRef() as React.MutableRefObject<any>;
  const nextRef = React.useRef() as React.MutableRefObject<any>;

  const slides =
    items?.length > 0 &&
    items.map((item, idx) => (
      <SwiperSlide key={idx}>
        <Card2 item={item} />
      </SwiperSlide>
    ));

  useEffect(() => {
    if (swiper && swiper.navigation) {
      swiper.navigation.prevEl = prevRef?.current;
      swiper.navigation.nextEl = nextRef?.current;
      swiper.navigation.init();
      swiper.navigation.update();
    }
    console.log(swiper);
  }, [swiper]);
  return (
    <div className="swiperWrapper">
      <Swiper
        modules={[Navigation, Scrollbar, A11y]}
        spaceBetween={15}
        draggable
        onSwiper={(swiper) => setSwiper(swiper)}
        onSlideChange={() => console.log("slide change")}
        navigation={{ prevEl: prevRef?.current, nextEl: nextRef?.current }}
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
      <SlidePrevBtn ref={prevRef} />
      <SlideNextBtn ref={nextRef} />
    </div>
  );
}

export default Slider;
