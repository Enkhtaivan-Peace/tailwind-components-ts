/**
 * @createdBy Phill Anderson 2022/11/21
 */
export interface ISlider {
  items: Array<any>;
  cardName: "CARD1" | "CARD2" | "CARD3";
  slidesPerView: {
    lg?: number;
    md?: number;
    sm?: number;
    xs?: number;
  };
}

export interface ISlide {}

export interface IControlsButton {
  id?: string;
}
