import { Component } from 'react';

type StateType = {
  gender: string;
  submittedGender: string;
};

export default class Ex6 extends Component<object, StateType> {
  constructor(props: object) {
    super(props);
    this.state = {
      gender: '',
      submittedGender: ''
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ gender: event.target.value });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.setState({ submittedGender: this.state.gender });
  };

  render() {
    return (
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <form onSubmit={this.handleSubmit} style={{ margin: '20px auto' }}>
          <p>Giới tính:</p>

          <label>
            <input type="radio" value="Nam" checked={this.state.gender === 'Nam'} onChange={this.handleChange} />
            Nam
          </label>
          <br />

          <label>
            <input type="radio" value="Nữ" checked={this.state.gender === 'Nữ'} onChange={this.handleChange} />
            Nữ
          </label>
          <br />

          <label>
            <input type="radio" value="Khác" checked={this.state.gender === 'Khác'} onChange={this.handleChange} />
            Khác
          </label>
          <br />

          <button type="submit" style={{ marginTop: '10px' }}>
            Submit
          </button>
        </form>

        {this.state.submittedGender && (
          <div>
            <h3>Giới tính đã chọn: {this.state.submittedGender}</h3>
          </div>
        )}
      </div>
    );
  }
}