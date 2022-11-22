import Card from "components/ui/card/Card";
import Flex from "components/ui/flex/Flex";
import Img from "components/ui/img/Img";
import { Text, Title } from "components/ui/typography/Typography";
import Link from "next/link";
import React from "react";
import { ICustomCard } from "./_interface";

function Card3(props: ICustomCard) {
  const {
    item: {
      brand,
      category,
      description,
      id,
      thumbnail,
      title,
      images,
      rating,
      stock,
    },
    href,
  } = props;
  return (
    <Card {...props} bordered>
      <div className=" h-2/3 overflow-hidden">
        <Link href={href!}>
          <Img src={thumbnail} alt={id + " " + title} />
        </Link>
      </div>
      <div className=" h-1/3 pt-4 relative">
        <Flex between className={"px-4 pb-10"}>
          <div className="text-left">
            <Title text={title} />
            <Text text={brand} />
          </div>
          <div className="text-right">
            <Title text={rating} />
            <Text text={stock} />
          </div>
        </Flex>
      </div>
    </Card>
  );
}

export default Card3;
