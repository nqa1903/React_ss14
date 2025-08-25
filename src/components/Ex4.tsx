import { Component } from "react";

type MessageState = {
  message: string;
};

export default class Ex4 extends Component<{}, MessageState> {
  constructor(props: object) {
    super(props);
    this.state = {
      message: "Học code để đi làm",
    };
  }

  componentDidMount() {
    console.log("Component đã được mount!");
  }

  shouldComponentUpdate(): boolean {
    console.log("shouldComponentUpdate được gọi");
    return false;
  }

  changeMessage = () => {
    this.setState({
      message: "Học code sẽ thành công. Cố lên!!!",
    });
    console.log("State đã thay đổi:", this.state.message);
  };

  render() {
    console.log(
      "render: Component đang render với message =",
      this.state.message
    );
    return (
      <div>
        <p>{this.state.message}</p>
        <button onClick={this.changeMessage}>Đổi nội dung</button>
      </div>
    );
  }
}
