import Card from "components/ui/card/Card";
import Circle from "components/ui/circle/Circle";
import Img from "components/ui/img/Img";
import { Text, Title } from "components/ui/typography/Typography";
import Image from "next/image";
import React from "react";
import { ICustomCard } from "./_interface";
function Card2(props: ICustomCard): JSX.Element {
  const {
    item: { brand, category, descirption, id, thumbnail, title, images },
  } = props;
  return (
    <Card {...props} bordered>
      <div className=" h-2/3 overflow-hidden">
        <Img src={thumbnail} alt={id + " " + title} />
      </div>
      <div className=" h-1/3 py-10 relative text-center bg-black ">
        <div className="  absolute -top-7 left-[50%] -translate-x-[50%] bg-white p-[2px] rounded-full overflow-hidden">
          <Circle dark width={50}>
            <Image src="/img/user.png" alt="alt" width={100} height={100} />
          </Circle>
        </div>
        <Text text={brand} semiBold white />
        <Title text={title} white />
      </div>
    </Card>
  );
}

export default Card2;
