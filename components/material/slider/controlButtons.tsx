/**
 * @createdBy Phill Anderson 2022/11/21
 */
import React, { forwardRef } from "react";
import { Text } from "components/ui/typography/Typography";
import { useSwiper, useSwiperSlide } from "swiper/react";
import { GrPrevious, GrNext } from "react-icons/gr";
import Circle from "components/ui/circle/Circle";

export const SlideNextBtn = forwardRef(
  (props: any, ref: React.ForwardedRef<HTMLButtonElement>): JSX.Element => {
    return (
      <button ref={ref} className="nextBtn">
        <Circle info>
          <GrNext color="#fff" />
        </Circle>
      </button>
    );
  }
);
export const SlidePrevBtn = forwardRef(
  (props: any, ref: React.ForwardedRef<HTMLButtonElement>) => {
    return (
      <button ref={ref} className="prevBtn">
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
