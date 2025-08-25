import { Component } from "react";

export default class Ex2 extends Component {
  componentDidMount() {
    console.log("Component đã được mount!");
  }
  render() {
    return (
      <div>
        <p>Component này sẽ in ra thông báo khi được mount</p>
      </div>
    );
  }
}
