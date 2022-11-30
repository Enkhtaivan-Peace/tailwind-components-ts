import SkeletonLoader from "components/ui/skeletonLoader/SkeletonLoader";
import { Title } from "components/ui/typography/Typography";
import { NextPage } from "next";
import React from "react";

const SkeletonLoaderPage: NextPage = () => {
  return (
    <div>
      <Title text="Skeleton Loaders: " secondary />
      <SkeletonLoader />
      <Title text="circle skeleton" />
      <div className="w-[50px] h-[60px]">
        <SkeletonLoader circle />
      </div>

      <Title text="passing count props" />
      <SkeletonLoader count={3} />
    </div>
  );
};

export default SkeletonLoaderPage;
