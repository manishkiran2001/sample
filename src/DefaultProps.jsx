import React, { Component } from "react";

export default class DefaultProps extends Component {
  constructor(props) {
    super(props);
  }
  static defaultProps = {
    email: "manish@gmail.com",
    gender: "Male",
  };
  render() {
    console.log(this.props);
    console.log(this.props.age);
    console.log(this.props.email);
    return (
      <div>
        Name:{this.props.name}
        <br />
        Age:{this.props.age}
        <br />
        Email:{this.props.email}
        <br />
        MobileNo:{this.props.mobileNo}
      </div>
    );
  }
}
