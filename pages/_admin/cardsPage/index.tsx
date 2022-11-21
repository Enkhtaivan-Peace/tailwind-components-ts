import React from "react";
import Card1 from "components/material/cards/Card1";
import { Title } from "components/ui/typography/Typography";
function CardsPage() {
  return (
    <div className=" container mx-auto">
      <Title text="Square shaped cards :" bold info />
      <div className=" grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        <Card1 href={`/_admin/cardsPage/${1}`} colSpan={2} rowSpan={2} square />
        <Card1 href={`/_admin/cardsPage/${1}`} square />
        <Card1 href={`/_admin/cardsPage/${1}`} square />
        <Card1 href={`/_admin/cardsPage/${1}`} square />
        <Card1 href={`/_admin/cardsPage/${1}`} square />
        <Card1 href={`/_admin/cardsPage/${1}`} square />
        <Card1 href={`/_admin/cardsPage/${1}`} square />
      </div>
      <hr className=" py-8 " />
      <Title text="9/16 shaped cards  / by default/ :" bold info />
      <div className=" grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        <Card1 href={`/_admin/cardsPage/${1}`} colSpan={2} rowSpan={2} />
        <Card1 href={`/_admin/cardsPage/${1}`} />
        <Card1 href={`/_admin/cardsPage/${1}`} />
        <Card1 href={`/_admin/cardsPage/${1}`} />
        <Card1 href={`/_admin/cardsPage/${1}`} />
        <Card1 href={`/_admin/cardsPage/${1}`} />
        <Card1 href={`/_admin/cardsPage/${1}`} />
      </div>
    </div>
  );
}

export default CardsPage;
