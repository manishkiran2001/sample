import React, { Component } from "react";
import { HotelCards } from "./components/cards/HotelCards";
import { hotelCards } from "./data";

function Props() {
  console.log(hotelCards);
  return (
    <>
      {/* <div
        style={{
          width: "20vw",
          height: "20vw",
          backgroundColor: "lightgray",
          borderRadius: "30px",
          display:"flex",
          flexDirection:"column",
          alignItems:"center",
          margin:"20px",
          overflow:"hidden",
          boxShadow:"0px 0px 10px gray,inset 0px 0px 5px black",
          fontSize:"1.3vw",
          fontWeight:"bold",
        }}
      >
        <img src={props.image} alt="" style={{ width: "100%" }} />
        <span>FoodName : {props.foodName}</span>
        <span>Price : {props.price}</span>
        <span>Rating : {props.rating}</span>
        <span>Time : {props.deliveryTime}</span>
      </div> */}

      <div
        style={{
          width: "100vw",
          height: "100vh",
          padding: "3vw",
          display: "flex",
          flexWrap: "wrap",
          gap:"4vw 2vw",
        }}
      >
          {hotelCards.map((card) => (
            <HotelCards
              title={card.title}
              description={card.description}
              price={card.pricePerNight}
              src={card.imgSrc}
              rating={card.rating}
              location={card.location}
              amenities={card.amenities}
              key={card.id}
            />
          ))}
      </div>
    </>
  );
}

export default Props;
