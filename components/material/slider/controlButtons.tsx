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
      <button id={props.id} ref={ref} className="nextBtn">
        <Circle info>
          <GrNext color="#fff" />
        </Circle>
      </button>
    );
  }
);
export const SlidePrevBtn = forwardRef(
  (props: IControlsButton, ref: React.ForwardedRef<HTMLButtonElement>) => {
    return (
      <button id={props.id} ref={ref} className="prevBtn">
        <Circle info>
          <GrPrevious />
        </Circle>
      </button>
    );
  }
);

export function SlideTitle(): JSX.Element {
  const swiperSlide = useSwiperSlide();
  const text = swiperSlide.isActive ? "active" : "not active";
  return <Text text={text} />;
}
