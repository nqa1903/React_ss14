import { Component } from "react";

interface State {
  name: string;
}

export default class Ex1 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: "Ngo Quang Anh",
    };
  }

  render() {
    return (
      <div>
        <h4>Họ và tên : {this.state.name}</h4>
      </div>
    );
  }
}
