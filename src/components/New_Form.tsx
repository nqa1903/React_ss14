import { Component } from 'react'

type User = {
    email : string ,
    password : string,
}

type InitialState = {
    user : User,
}

export default class Form extends Component<{} , InitialState> {
    constructor(props:{}){
        super(props);
        this.state = {
            user:{email:"" , password:""}
        }
    }
    handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()   
        console.log("Thông tin người dùng" , this.state.user);
             
    }
    handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        console.log("Giá trị : " , e.target.name);
        const {name , value} = e.target;
        this.setState({
            user:{
                ...this.state.user,
                //email:value,
                //password:value,
                [name]:value,
            }
        })
    }
  render() {
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
            <h1>Form đăng nhập</h1>
            <label htmlFor="">Email</label>
            <input type="text" onChange={this.handleChange} name='email'/> <br />
            <label htmlFor="">Password</label>
            <input type="text" onChange={this.handleChange} name='password'/> <br />
            <button>Login</button>
        </form>
      </div>
    )
  }
}
