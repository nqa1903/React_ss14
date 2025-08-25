import { Component } from 'react'

type InitialState = {
    fullName:string,
}

export default class Lifecycle extends Component<{} , InitialState>{
    constructor(props:{}){
        super(props);
        this.state = {
            fullName : "Quang Anh"
        }
    }
    componentDidMount(): void {
        console.log("Component Did Mount được gọi");
        //Thường dùng để gọi API lấy giữ liệu để gắn vào dom
    }
    changeName = () =>{
        this.setState({
            fullName : "Ngô Quang Anh",
        })
    }
    shouldComponentUpdate(nextProps: Readonly<{}>, nextState: Readonly<InitialState>, nextContext: any): boolean {
        return true;
    }
    componentDidUpdate(prevProps: Readonly<{}>, prevState: Readonly<InitialState>, snapshot?: any): void {
        console.log("Component did update được gọi");
    }
    componentWillUnmount(): void {
        console.log("component will unmount được gọi");
    }
  render() {
    console.log("Component render lần đầu");
    console.log("Component re-render");
    return (
      <div>
        LifeCycle : Vòng đời của 1 class components
        {/* 
            trải qua 3 giai đoạn : 
            1. mounting (khởi tạo constructor , state , hiển thị dom ra giao diện)
             + componentDidMount()
            2. updating (khi props hoặc state thay đổi)
             + shouldComponentUpdate
             + componentDidUpdate
            3. unmount (gỡ khỏi dom)
             + componentWillUnmmount
        */}
        <p>Họ và tên : {this.state.fullName}</p>
        <button onClick={this.changeName}>change name</button>
      </div>
    )
  }
}
