import Box from "components/ui/box/Box";
import { NextPage } from "next";
import React from "react";

const BoxPage: NextPage = () => {
  return (
    <div>
      <Box bgColor="#fff" shadow>
        1
      </Box>
      <Box bgColor="grey" shadow>
        2
      </Box>
      <Box shadow>3</Box>
      <Box shadow>4</Box>
    </div>
  );
};

export default BoxPage;
