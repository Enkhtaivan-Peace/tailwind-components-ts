import React from "react";
import { checkTypographyProps } from "../_helpers";
import { ITypography } from "./_interface";
/**
 * @createdBy Phill Anderson 2022/11/15
 */
export const Title = (props: ITypography): JSX.Element => {
  const { text, fontSize } = props;
  const styleObject = {
    fontSize: fontSize && `${fontSize}px`,
  };
  return (
    <h4 className={checkTypographyProps(props)} style={styleObject}>
      {text}
    </h4>
  );
};

export const Text = (props: ITypography): JSX.Element => {
  const { text } = props;
  return <p className={checkTypographyProps(props)}>{text}</p>;
};
