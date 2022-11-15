import React from "react";
import { IMain } from "./_interface";

function Main(props: IMain): JSX.Element {
  const { children } = props;
  return (
    <main className={`main`}>
      <div>{children}</div>
    </main>
  );
}

export default Main;
