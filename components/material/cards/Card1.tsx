import Card from "components/ui/card/Card";
import GradientLayer from "components/ui/gradientLayer/GradientLayer";
import Img from "components/ui/img/Img";
import { Title } from "components/ui/typography/Typography";
import Link from "next/link";
import React from "react";
import { ICustomCard } from "./_interface";

function Card1(props: ICustomCard): JSX.Element {
  const { href, square } = props;

  return (
    <Card {...props}>
      <Link href={href ? href : ""} className="relative">
        <GradientLayer />
        <Img
          src="https://images.nightcafe.studio/jobs/zR7c5fiymyKAO2Q28qer/zR7c5fiymyKAO2Q28qer_4x.jpg?tr=w-1600,c-at_max"
          alt="alt"
          square={square}
        />
        <div className=" absolute bottom-1 left-2 z-[99]">
          <Title text="TamTam" bright />
        </div>
      </Link>
    </Card>
  );
}

export default Card1;
