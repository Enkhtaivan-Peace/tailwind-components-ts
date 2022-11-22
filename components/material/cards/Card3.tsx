import IconButton from "components/ui/button/IconButton";
import Card from "components/ui/card/Card";
import Circle from "components/ui/circle/Circle";
import Flex from "components/ui/flex/Flex";
import Img from "components/ui/img/Img";
import { Text, Title } from "components/ui/typography/Typography";
import Link from "next/link";
import React from "react";
import { AiOutlineHeart, AiOutlineLike } from "react-icons/ai";
import { ICustomCard } from "./_interface";
// тухайн card - ны дизайнд тохируулж үүсгэдэг
function Card3(props: ICustomCard) {
  const { item, href } = props;
  return (
    <Card {...props} bordered>
      <div className="overflow-hidden">
        <Link href={href!}>
          <Img src={item.thumbnail} alt={item.id + " " + item.title} />
        </Link>
      </div>
      <Flex column className={"px-4"}>
        {/* card middle */}
        <Flex between className="py-2 border-b border-slate-400">
          <div className="text-left">
            <Title text={item.title} />
            <Text text={item.brand} />
          </div>
          <div className="text-right">
            <Title text={item.rating} />
            <Text text={item.stock} />
          </div>
        </Flex>
        {/* card footer */}
        <Flex between className=" py-2">
          <Flex className=" items-center" gap={10}>
            <Circle dark width={50}>
              <Circle info width={44}>
                <Img
                  src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  alt="dwd"
                  width={50}
                  height={50}
                />
              </Circle>
            </Circle>
            <Title text="Fwdawfag" />
          </Flex>
          <Flex gap={10} className="items-center">
            <Flex>
              <IconButton icon={<AiOutlineLike />} />
              <Text text="10" />
            </Flex>
            <Flex>
              <IconButton icon={<AiOutlineHeart />} />
              <Text text="20" />
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Card>
  );
}

export default Card3;
