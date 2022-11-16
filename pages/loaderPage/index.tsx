import Box from "components/ui/box/Box";
import Grid from "components/ui/grid/Grid";
import {
  BarSpinner,
  BeatSpinner,
  BounceSpinner,
  CircleSpinner,
  ClimbingBoxSpinner,
  ClipSpinner,
  ClockSpinner,
  DotSpinner,
  FadeSpinner,
  GridSpinner,
  HashSpinner,
  MoonSpinner,
  PacmanSpinner,
  PropagateSpinner,
  PuffSpinner,
  PulseSpinner,
  RingSpinner,
  RiseSpinner,
  RotateSpinner,
  ScaleSpinner,
  SkewSpinner,
  SquareSpinner,
  SyncSpinner,
} from "components/ui/spinners/Loaders";
import { Title } from "components/ui/typography/Typography";
import { NextPage } from "next";
import React from "react";

const LoaderPage: NextPage = () => {
  return (
    <div>
      <Box>
        <Title text="barSpinner" />
        <BarSpinner />
      </Box>
      <Box>
        <Title text="beatSpinner" />
        <BeatSpinner />
      </Box>
      <Box>
        <Title text="BounceSpinner" />
        <BounceSpinner />
      </Box>
      <Box>
        <Title text="CircleSpinner" />
        <CircleSpinner />
      </Box>
      <Box>
        <Title text="ClimbingBoxSpinner" />
        <ClimbingBoxSpinner />
      </Box>
      <Box>
        <Title text="ClipSpinner" />
        <ClipSpinner />
      </Box>
      <Box>
        <Title text="ClockSpinner" />
        <ClockSpinner />
      </Box>
      <Box>
        <Title text="DotSpinner" />
        <DotSpinner />
      </Box>
      <Box>
        <Title text="FadeSpinner" />
        <FadeSpinner />
      </Box>
      <Box>
        <Title text="GridSpinner" />
        <GridSpinner />
      </Box>
      <Box>
        <Title text="HashSpinner" />
        <HashSpinner />
      </Box>
      <Box>
        <Title text="MoonSpinner" />
        <MoonSpinner />
      </Box>
      <Box>
        <div style={{ height: "200px" }}>
          <Title text="PacmanSpinner" />
          <PacmanSpinner />
        </div>
      </Box>
      <Box>
        <div style={{ height: "200px" }}>
          <Title text="PropagateSpinner" />
          <PropagateSpinner />
        </div>
      </Box>
      <Box>
        <Title text="PuffSpinner" />
        <PuffSpinner />
      </Box>
      <Box>
        <Title text="PulseSpinner" />
        <PulseSpinner />
      </Box>
      <Box>
        <Title text="RingSpinner" />
        <RingSpinner />
      </Box>
      <Box>
        <Title text="RiseSpinner" />
        <RiseSpinner />
      </Box>
      <Box>
        <Title text="RotateSpinner" />
        <RotateSpinner />
      </Box>
      <Box>
        <Title text="ScaleSpinner" />
        <ScaleSpinner />
      </Box>
      <Box>
        <Title text="SkewSpinner" />
        <SkewSpinner />
      </Box>
      <Box>
        <Title text="SquareSpinner" />
        <SquareSpinner />
      </Box>
      <Box>
        <Title text="SyncSpinner" />
        <SyncSpinner />
      </Box>
    </div>
  );
};

export default LoaderPage;
