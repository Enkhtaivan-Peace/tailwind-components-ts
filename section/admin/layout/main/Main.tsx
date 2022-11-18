import React from "react";
import { IMain } from "./_interface";
/**
 * @createdBy Phill Anderson 2022/11/15
 */
function Main(props: IMain): JSX.Element {
  const { children } = props;
  return (
    <main className={`main`}>
      <div>{children}</div>
    </main>
  );
}

export default Main;
