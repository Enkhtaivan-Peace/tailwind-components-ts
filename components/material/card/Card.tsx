import GradientLayer from "components/ui/gradientLayer/GradientLayer";
import Img from "components/ui/img/Img";
import { Title } from "components/ui/typography/Typography";
import Link from "next/link";
import React from "react";
import { ICard } from "./_interface";

function Card(props: ICard): JSX.Element {
  const { href, colSpan, rowSpan, square } = props;

  const styleObj = {
    gridColumn: `span ${colSpan ? colSpan : 1}`,
    gridRow: `span ${rowSpan ? rowSpan : 1}`,
  };
  return (
    <div style={styleObj} className="w-full h-full rounded overflow-hidden">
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
    </div>
  );
}

export default Card;
