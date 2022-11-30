import React from "react";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { ISkeletonLoader } from "./_interface";
function SkeletonLoader({ count, circle }: ISkeletonLoader): JSX.Element {
  return (
    // <SkeletonTheme baseColor="#202020" highlightColor="#fff">
    <Skeleton count={count} circle={circle} />
    // </SkeletonTheme>
  );
}

export default SkeletonLoader;
