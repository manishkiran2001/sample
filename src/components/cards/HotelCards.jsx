import { Component } from "react";

export class HotelCards extends Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <>
        <div
          key={this.props.key}
          style={{
            width: "23%",
            height: "68%",
            backgroundColor: "lightgray",
            borderRadius: "50px",
            overflow: "hidden",
            textAlign: "center",
            boxShadow: "0px 0px 10px gray,inset 0px 0px 10px gray",
            cursor:"pointer",
          }}
        >
          <img
            src={this.props.src}
            alt=""
            style={{ width: "100%", height: "50%" }}
          />
          <h1>{this.props.title}</h1>
          <strong>{this.props.description}</strong>
          <strong>{this.props.location}</strong>
          <h2>{"💲" + this.props.price}</h2>
          <strong>{"⭐".repeat(this.props.rating)}</strong>
          <br />
          <h2>Amenities</h2>
          <ol style={{ fontSize: "1.2vw", fontWeight: "bold" }}>
            {this.props.amenities.map((amenitie) => (
              <li>{amenitie}</li>
            ))}
          </ol>
        </div>
      </>
    );
  }
}

