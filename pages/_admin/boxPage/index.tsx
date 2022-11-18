import Box from "components/ui/box/Box";
import Flex from "components/ui/flex/Flex";
import { NextPage } from "next";
import React from "react";

const BoxPage: NextPage = () => {
  return (
    <Flex column gap={2}>
      <Box bgColor="#fff" shadow>
        1
      </Box>
      <Box bgColor="grey" shadow>
        2
      </Box>
      <Box shadow>3</Box>
      <Box shadow>4</Box>
    </Flex>
  );
};

export default BoxPage;
