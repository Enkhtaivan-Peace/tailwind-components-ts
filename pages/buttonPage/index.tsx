import { NextPage } from "next";
import React from "react";
import Button from "components/ui/button/Button";
import Box from "components/ui/box/Box";
const ButtonPage: NextPage = () => {
  return (
    <div>
      <Box>
        <Button text="primary button" primary xs btnTextColor="#fff" />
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
    </div>
  );
};

export default ButtonPage;
