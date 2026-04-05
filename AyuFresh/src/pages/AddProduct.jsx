import axios from "axios";
import { useState } from "react";

function AddProduct() {
  const [data, setData] = useState({});

  const submit = async () => {
    await axios.post("http://localhost:5000/api/products", data, {
      headers: {
        Authorization: localStorage.getItem("token")
      }
    });
  };

  return (
    <div className="container">
      <h2>Add Product</h2>

      <input placeholder="Name" onChange={e => setData({...data, name: e.target.value})} />
      <input placeholder="Price" onChange={e => setData({...data, price: e.target.value})} />

      <button onClick={submit}>Add</button>
    </div>
  );
}

export default AddProduct;