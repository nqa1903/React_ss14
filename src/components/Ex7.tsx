import React, { Component } from 'react';

type State = {
  username: string;
  email: string;
  password: string;
};

export default class Ex7 extends Component<object, State> {
  state: State = {
    username: '',
    email: '',
    password: ''
  };

  usernameRef = React.createRef<HTMLInputElement>();

  componentDidMount() {
    if (this.usernameRef.current) {
      this.usernameRef.current.focus();
    }
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ [e.target.name]: e.target.value } as Pick<State, keyof State>);
  };

  handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`Username: ${this.state.username}\nEmail: ${this.state.email}\nPassword: ${this.state.password}`);
  };

  render() {
    return (
      <div style={{ maxWidth: '400px', margin: '0 auto' }}>
        <h2>Register</h2>
        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: '10px' }}>
            <label>Username: </label>
            <input type="text" name="username" ref={this.usernameRef} value={this.state.username} onChange={this.handleChange} />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label>Email: </label>
            <input type="email" name="email" value={this.state.email} onChange={this.handleChange} />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label>Password: </label>
            <input type="password" name="password" value={this.state.password} onChange={this.handleChange} />
          </div>
          <button type="submit">Register</button>
        </form>
      </div>
    );
  }
}