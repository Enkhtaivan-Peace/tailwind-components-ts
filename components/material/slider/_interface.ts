/**
 * @createdBy Phill Anderson 2022/11/21
 */
export interface ISlider {
  items: Array<any>;
  nextPrevIds: {
    next: string;
    prev: string;
  };
}

export interface ISlide {}

export interface IControlsButton {
  id: string;
}
