import CardData from "../Data/CardData";
import Card from "./card";
import React from "react";
import "../App.css"


const CardList = () => {
  return (
    <div className="parent">
      {CardData.map((item, index) => (
      <Card key={index} {...item} />
      ))}
    </div>
  )
}

export default CardList
