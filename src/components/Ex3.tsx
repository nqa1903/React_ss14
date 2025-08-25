import { Component } from "react";

type message = {
  message: string;
};

export default class Ex3 extends Component<{}, message> {
  constructor(props: {}) {
    super(props);
    this.state = {
      message: "Ngo Quang Anh",
    };
  }

  componentDidMount() {
    console.log("Component đã được mount!");
  }
  changeMessage = () => {
    this.setState({
      message: "Quang Anh",
    });
  };
  render() {
    return (
      <div>
        <p>{this.state.message}</p>
        <button onClick={this.changeMessage}>Đổi nội dung</button>
      </div>
    );
  }
}
