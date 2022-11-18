import Box from "components/ui/box/Box";
import Grid from "components/ui/grid/Grid";
import { NextPage } from "next";
import React from "react";

const GridPage: NextPage = () => {
  return (
    <Grid gap={4} minmax={350}>
      <Box bgColor="#fff">1</Box>
      <Box bgColor="#fff">2</Box>
      <Box bgColor="#fff">3</Box>
      <Box bgColor="#fff">4</Box>
      <Box bgColor="#fff">5</Box>
      <Box bgColor="#fff">6</Box>
      <Box bgColor="#fff">7</Box>
      <Box bgColor="#fff">8</Box>
      <Box bgColor="#fff">9</Box>
      <Box bgColor="#fff">10</Box>
    </Grid>
  );
};

export default GridPage;
