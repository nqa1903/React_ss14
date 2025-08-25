import { Component } from "react";

type product = {
  productCode: string;
  productName: string;
  price: number;
  quantity: number;
};

export default class Ex5 extends Component<{}, product> {
  constructor(product: object) {
    super(product);
    this.state = {
      productCode: "",
      productName: "",
      price: 0,
      quantity: 0,
    };
  }

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(this.state);
  };

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    this.setState({
      ...this.state,
      [name]: value,
    });
  };
  render() {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          backgroundColor: "#f9f9f9",
        }}
      >
        <form
          action=""
          onSubmit={this.handleSubmit}
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            width: "280px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <p
            style={{
              textAlign: "center",
              fontWeight: "bold",
              margin: "0 0 10px",
            }}
          >
            Thêm sản phẩm mới
          </p>
          <label>Mã sản phẩm</label>
          <input
            name="productCode"
            type="text"
            placeholder="Mã sản phẩm"
            onChange={this.handleChange}
            style={{
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
          <label>Tên sản phẩm</label>
          <input
            name="productName"
            type="text"
            placeholder="Tên sản phẩm"
            onChange={this.handleChange}
            style={{
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
          <label>Giá</label>
          <input
            name="price"
            type="text"
            placeholder="Giá"
            onChange={this.handleChange}
            style={{
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
          <label>Số lượng</label>
          <input
            name="quantity"
            type="number"
            placeholder="Số lượng"
            onChange={this.handleChange}
            style={{
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
          <button
            style={{
              backgroundColor: "blue",
              color: "white",
              padding: "10px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
              marginTop: "10px",
            }}
          >
            Đăng ký
          </button>
        </form>
      </div>
    );
  }
}
