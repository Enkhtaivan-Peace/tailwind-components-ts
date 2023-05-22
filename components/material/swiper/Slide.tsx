import React from "react";
import { SwiperSlide } from "swiper/react";
import { ISlide } from "./_interface";
function Slide(props: ISlide): JSX.Element {
  const {} = props;
  return (
    <SwiperSlide>
      <div className="p-10">Slide</div>
    </SwiperSlide>
  );
}

export default Slide;
