import React from "react";
import { IMain } from "./_interface";

function Main(props: IMain): JSX.Element {
  const { children } = props;
  return <main className={`main`}>{children}</main>;
}

export default Main;
