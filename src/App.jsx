import React from "react";
import Props from "./Props.jsx";
import { zomatoFoods } from "./data.js";
import DefaultProps from "./DefaultProps.jsx";


function App() {
  return (
    <DefaultProps name="manish" age={24} mobileNo={8474884857}/>
    // <Props/>
    // <div
    //   style={{
    //     width: "100vw",
    //     height: "100vh",
    //     display: "flex",
    //     flexWrap:"wrap",
    //     gap:"0vw 1vw",
    //     padding:"2vw"
    //   }}
    // >
    //   {zomatoFoods.map((data) => (
    //     <Props
    //       key={data.id}
    //       image={data.image}
    //       foodName={data.foodName}
    //       price={data.price}
    //       rating={data.rating}
    //       deliveryTime={data.deliveryTime}
    //     />
    //   ))}
    // </div>
  );
}

export default App;
