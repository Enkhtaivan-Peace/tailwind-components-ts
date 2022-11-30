import React, { useState, useRef, useEffect, useId } from "react";
import { ISlider } from "./_interface";
import { Navigation, Pagination, Scrollbar, A11y, Grid } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import Card2 from "../cards/Card2";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { SlidePrevBtn, SlideNextBtn } from "./controlButtons";
import Card1 from "../cards/Card1";
import Card3 from "../cards/Card3";

function renderSlide(item: any, id: number, cardName: string): JSX.Element {
  const Components: any = {
    CARD1: <Card1 item={item} />,
    CARD2: <Card2 item={item} />,
    CARD3: (
      <Card3 item={item} href={"/_admin/categoryFilterMenuPage/" + item.id} />
    ),
  };
  return <>{Components[cardName]}</>;
}

function Slider(props: ISlider): JSX.Element {
  const { items, cardName, slidesPerView } = props;
  const { lg, md, sm, xs } = slidesPerView;
  const [swiper, setSwiper] = React.useState<any>();
  const prevRef = React.useRef() as React.MutableRefObject<any>;
  const nextRef = React.useRef() as React.MutableRefObject<any>;

  const slides =
    items?.length > 0 &&
    items.map((item, idx) => (
      <SwiperSlide key={idx}>{renderSlide(item, idx, cardName)}</SwiperSlide>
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
        // slidesPerView={1}
        breakpoints={{
          480: {
            slidesPerView: xs ? xs : 1,
          },
          768: {
            slidesPerView: sm ? sm : 2,
          },
          920: {
            slidesPerView: md ? md : 3,
          },
          1280: {
            slidesPerView: lg ? lg : 4,
          },
        }}
      >
        {slides}
      </Swiper>
      {
        swiper &&
        <>
          <SlidePrevBtn ref={prevRef} />
          <SlideNextBtn ref={nextRef} />
        </>
      }
    </div>
  );
}

export default Slider;
