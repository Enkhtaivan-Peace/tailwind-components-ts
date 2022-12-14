import React from "react";
import { NextPage } from "next";
import { Marque, Text, Title } from "components/ui/typography/Typography";
import Flex from "components/ui/flex/Flex";

const TypographyPage: NextPage = () => {
  return (
    <div>
      <Title text="Title font sizes: " xxl bold />

      <Title text="xs title" xs />
      <Title text="sm title" sm />
      <Title text="md title" md />
      <Title text="lg title" lg />
      <Title text="xl title" xl />
      <Title text="xxl title" xxl />
      <Title text="custom font size title" fontSize={30} />
      <hr className="my-10" />
      <Title text="Title font weights: " xxl bold />

      <Title text="thin title" thin />
      <Title text="extraLight title" extraLight />
      <Title text="light title" light />
      <Title text="normal title" normal />
      <Title text="medium title" medium />
      <Title text="semiBold title" semiBold />
      <Title text="bold title" bold />
      <Title text="extraBold title" extraBold />
      <hr className="my-10" />
      <Title text="Title colors: " xxl bold />
      <Title text="primary title" primary />
      <Title text="secondary title" secondary />
      <Title text="warning title" warning />
      <Title text="info title" info />
      <Title text="danger title" danger />
      <Title text="bright title" bright />
      <Title text="disabled title" disabled />
      <Title text="none color title" />

      <hr className="my-10" />
      <Title text="Title freestyle usage: " xxl bold />
      <Title text="Title" xs thin primary />
      <Title text="Title" sm extraLight secondary />
      <Title text="Title" md light warning />
      <Title text="Title" lg normal danger />
      <Title text="Title" xl medium info />
      <Title text="Title" xxl semiBold success />
      <Title text="Italic big Title" xxl bold italic bright />
      <Title text="Custom size Title" xxl fontSize={50} disabled />
      <hr className="my-10" />

      <Title text="Tooltip typography:" tooltip="энэ бол tooltip" xxl info />
      <Text
        text="lorem ipsum dolor sit amet consectetur"
        tooltip="энэ бол tooltip текст"
      />
      <Title text="Marquee text:" />
      <Marque direction="right">
        <Flex gap={10}>
          <Text text="текст 1" />
          <Text text="текст 2" />
          <Text text="текст 3" />
          <Text text="текст 4" />
          <Text text="текст 5" />
          <Text text="текст 6" />
        </Flex>
      </Marque>
      <hr className="my-10" />
      <Title text="Text paragraphs: " xxl bold />
      <Text
        xs
        text="  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum numquam cum debitis, tempore ducimus dolores minus doloremque impedit dolor odio quibusdam nostrum illum odit hic alias velit a nam sint."
      />
      <Text
        sm
        semiBold
        text="  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum numquam cum debitis, tempore ducimus dolores minus doloremque impedit dolor odio quibusdam nostrum illum odit hic alias velit a nam sint."
      />
      <Text
        md
        text="  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum numquam cum debitis, tempore ducimus dolores minus doloremque impedit dolor odio quibusdam nostrum illum odit hic alias velit a nam sint."
      />
      <Text
        lg
        text="  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum numquam cum debitis, tempore ducimus dolores minus doloremque impedit dolor odio quibusdam nostrum illum odit hic alias velit a nam sint."
      />
      <Text
        xl
        italic
        text="  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum numquam cum debitis, tempore ducimus dolores minus doloremque impedit dolor odio quibusdam nostrum illum odit hic alias velit a nam sint."
      />
      <Text
        xxl
        text="  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum numquam cum debitis, tempore ducimus dolores minus doloremque impedit dolor odio quibusdam nostrum illum odit hic alias velit a nam sint."
      />
      <Text
        xxl
        fontSize={22}
        text="  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum numquam cum debitis, tempore ducimus dolores minus doloremque impedit dolor odio quibusdam nostrum illum odit hic alias velit a nam sint."
      />
    </div>
  );
};

export default TypographyPage;
