/**
 * @createdBy Phill Anderson 2022/11/15
 */
import React from "react";
import Marquee from "react-fast-marquee";
import { checkTypographyProps } from "./_helpers";
import { IMarquee, ITypography } from "./_interface";

export const Title = (props: ITypography): JSX.Element => {
  const { text, fontSize, tooltip } = props;
  const styleObject = {
    fontSize: fontSize && `${fontSize}px`,
  };
  return (
    <h4
      className={checkTypographyProps(props)}
      style={styleObject}
      title={tooltip}
    >
      {text}
    </h4>
  );
};

export const Text = (props: ITypography): JSX.Element => {
  const { text, tooltip } = props;
  return (
    <p className={checkTypographyProps(props)} title={tooltip}>
      {text}
    </p>
  );
};

export const Marque = (props: IMarquee): JSX.Element => {
  const { children, direction } = props;
  return (
    <Marquee
      direction={direction}
      pauseOnHover
      speed={50}
      delay={1}
      loop={0}
      gradient={false}
    >
      {children}
    </Marquee>
  );
};
