/**
 * @createdBy Phill Anderson 2022/11/21
 */
import React, { forwardRef } from "react";
import { Text } from "components/ui/typography/Typography";
import { useSwiper, useSwiperSlide } from "swiper/react";
import { GrPrevious, GrNext } from "react-icons/gr";
import Circle from "components/ui/circle/Circle";
import { IControlsButton } from "./_interface";

export const SlideNextBtn = forwardRef(
  (
    props: IControlsButton,
    ref: React.ForwardedRef<HTMLButtonElement>
  ): JSX.Element => {
    return (
      <button id={props.id} ref={ref} className="nextBtn -right-10">
        <div className=" bg-blue-400 rounded-full p-4 text-white">
          <GrNext color="#fff" />
        </div>
      </button>
    );
  }
);
export const SlidePrevBtn = forwardRef(
  (props: IControlsButton, ref: React.ForwardedRef<HTMLButtonElement>) => {
    return (
      <button id={props.id} ref={ref} className="prevBtn -left-10">
        <div className=" bg-blue-400 rounded-full p-4 text-white">
          <GrPrevious color="#fff" />
        </div>
      </button>
    );
  }
);

export function SlideTitle(): JSX.Element {
  const swiperSlide = useSwiperSlide();
  const text = swiperSlide.isActive ? "active" : "not active";
  return <Text text={text} />;
}
