import React from "react";

/**
 * @createdBy Phill Anderson 2022/11/15
 */
export interface ISize {
  xs?: boolean;
  sm?: boolean;
  md?: boolean;
  lg?: boolean;
  xl?: boolean;
  xxl?: boolean;
  xxxl?: boolean;
}

export interface IVariant {
  primary?: boolean;
  secondary?: boolean;
  warning?: boolean;
  danger?: boolean;
  info?: boolean;
  success?: boolean;
  bright?: boolean;
  white?: boolean;
  dark?: boolean;
  disabled?: boolean;
}
export interface IText {
  text?: string;
  italic?: boolean;
}

export interface IFontWeight {
  thin?: boolean;
  extraLight?: boolean;
  light?: boolean;
  normal?: boolean;
  medium?: boolean;
  semiBold?: boolean;
  bold?: boolean;
  extraBold?: boolean;
}

export interface IBorder {
  rounded?: boolean;
  bordered?: boolean;
}
export interface IChildren {
  children?: JSX.Element[] | JSX.Element | React.ReactNode | string;
}

export interface IBackground {
  bgColor?: string;
  bgImage?: string;
}
