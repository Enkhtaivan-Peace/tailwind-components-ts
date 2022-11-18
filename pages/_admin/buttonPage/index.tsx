import { NextPage } from "next";
import React from "react";
import Button from "components/ui/button/Button";
import Box from "components/ui/box/Box";
import { Title } from "components/ui/typography/Typography";
import LeftIconButton from "components/ui/button/LeftIconButton";
import {
  BiCaretRightCircle,
  BiChevronRight,
  BiDownArrowCircle,
} from "react-icons/bi";
import RightIconButton from "components/ui/button/RightIconButton";
import Grid from "components/ui/grid/Grid";
import IconButton from "components/ui/button/IconButton";
const ButtonPage: NextPage = () => {
  return (
    <div>
      <Box>
        <Button
          text="primary button"
          primary
          xs
          btnTextColor="#fff"
          onClick={() => console.log("button is clicked")}
        />
      </Box>
      <Box>
        <Button text="secondary button" secondary sm />
      </Box>
      <Box>
        <Button text="warning button" warning md />
      </Box>
      <Box>
        <Button text="info lg rounded button" info lg rounded />
      </Box>
      <Box>
        <Button text="danger button" danger xl />
      </Box>
      <Box>
        <Button text="bright button" bright xxl />
      </Box>
      <Box>
        <Button text="disabled button" disabled xxl />
      </Box>
      <hr className="py-10" />

      <Title text="Icon Buttons: " medium />
      <Grid minmax={100}>
        <Box>
          <Title text="Left Icon button" sm info />
          <LeftIconButton
            text="Left Icon button"
            icon={<BiCaretRightCircle fontSize={40} />}
            danger
            lg
            btnTextColor="#fff"
            onClick={() => console.log("clicked left icon button")}
          />
          <LeftIconButton
            text="Left Icon button"
            icon={<BiCaretRightCircle fontSize={20} />}
            info
            sm
            btnTextColor="#fff"
            onClick={() => console.log("clicked left icon button")}
          />
        </Box>
        <Box>
          <Title text="Right Icon button" sm info />

          <RightIconButton
            icon={<BiChevronRight fontSize={40} />}
            text="Right Icon button"
            info
            medium
            lg
            btnTextColor="#fff"
            onClick={() => console.log("clicked right icon button")}
          />
        </Box>
        <Box>
          <Title text="Only Icon button" sm info />
          <IconButton
            icon={
              <BiDownArrowCircle
                color="red"
                fontSize={25}
                onClick={() => console.log("icon button is clicked ..")}
              />
            }
          />
        </Box>
      </Grid>
    </div>
  );
};

export default ButtonPage;
