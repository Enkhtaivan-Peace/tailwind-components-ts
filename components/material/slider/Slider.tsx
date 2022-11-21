import React, { useRef } from "react";
import { ISlider } from "./_interface";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper";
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
  const prevRef = useRef() as React.MutableRefObject<HTMLButtonElement>;
  const nextRef = useRef() as React.MutableRefObject<HTMLButtonElement>;

  const slides =
    items?.length > 0 &&
    items.map((item, idx) => (
      <SwiperSlide key={idx}>
        <Card2 item={item} />
      </SwiperSlide>
    ));

  return (
    <>
      <Swiper
        modules={[Navigation, Scrollbar, A11y]}
        spaceBetween={15}
        draggable
        onSwiper={(swiper) => console.log(swiper)}
        onSlideChange={() => console.log("slide change")}
        navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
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
        {/* <Controllers /> */}
        <SlidePrevBtn ref={prevRef} />
        <SlideNextBtn ref={nextRef} />
      </Swiper>
    </>
  );
}

export default Slider;
