import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/admin.css"


function AdminDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
    description: "",
    benefits: "",
    ingredients: ""
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    if (!user || !user.isAdmin) {
      navigate("/");
      return;
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    const p = await axios.get("http://localhost:5000/api/products");
    const o = await axios.get("http://localhost:5000/api/orders");

    setProducts(p.data);
    setOrders(o.data);
  };

  const submitProduct = async () => {
    const token = user?.token;

    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };

    const payload = {
      ...form,
      benefits: form.benefits.split(","),
      ingredients: form.ingredients.split(",")
    };

    if (editId) {
      await axios.put(
        `http://localhost:5000/api/products/${editId}`,
        payload,
        config
      );
      setEditId(null);
    } else {
      await axios.post(
        "http://localhost:5000/api/products",
        payload,
        config
      );
    }

    setForm({
      name: "",
      price: "",
      image: "",
      description: "",
      benefits: "",
      ingredients: ""
    });

    fetchData();
  };

  const editProduct = (p) => {
    setForm({
      ...p,
      benefits: p.benefits.join(","),
      ingredients: p.ingredients.join(",")
    });
    setEditId(p._id);
  };

  const deleteProduct = async (id) => {
    await axios.delete(`http://localhost:5000/api/products/${id}`, {
      headers: { Authorization: `Bearer ${user.token}` }
    });

    fetchData();
  };

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/orders/${id}`, { status });
    fetchData();
  };

  return (
    <div className="admin-container">

      <h1 className="admin-title">🛠 Admin Dashboard</h1>

      {/* FORM */}
      <div className="admin-form-card">

        <h2>{editId ? "Update Product" : "Add Product"}</h2>

        <input placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />

        <textarea placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input placeholder="Benefits (comma separated)"
          value={form.benefits}
          onChange={(e) => setForm({ ...form, benefits: e.target.value })}
        />

        <input placeholder="Ingredients (comma separated)"
          value={form.ingredients}
          onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
        />

        <button onClick={submitProduct} className="btn-green">
          {editId ? "Update Product" : "Add Product"}
        </button>

      </div>

      {/* PRODUCTS */}
      <h2 className="section-title">📦 Products</h2>

      <div className="grid">
        <div className="orderListContainer">
        {products.map((p) => (
          <div key={p._id} className="card">

            <img src={p.image} alt={p.name} />

            <h3>{p.name}</h3>
            <p>₹{p.price}</p>

            <div className="btn-group">
              <button className="btn-blue" onClick={() => editProduct(p)}>Edit</button>
              <button className="btn-red" onClick={() => deleteProduct(p._id)}>Delete</button>
            </div>

          </div>
        ))}
</div>
      </div>

      {/* ORDERS */}
      <h2 className="section-title">🧾 Orders</h2>

        
      <div className="order-list">
<div className="orderListContainer">
        {orders.map((o) => (
          <div key={o._id} className="order-card">

            <div>
              <p><b>Total:</b> ₹{o.total}</p>
              <p><b>Status:</b> {o.status}</p>
            </div>

            <select
              value={o.status}
              onChange={(e) => updateStatus(o._id, e.target.value)}
            >
              <option>Processing</option>
              <option>Shipped</option>
              <option>Delivered</option>
            </select>

          </div>
        ))}

      </div>
</div>
    </div>
  );
}

export default AdminDashboard;