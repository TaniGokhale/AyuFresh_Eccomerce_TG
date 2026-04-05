import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Checkout() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "COD"
  });

  const [success, setSuccess] = useState(false);

  const placeOrder = async () => {
    if (!user) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    if (!form.name || !form.phone || !form.address) {
      alert("Please fill all details");
      return;
    }

    try {
      const total = cart.reduce((sum, item) => sum + item.price, 0);

      await axios.post("http://localhost:5000/api/orders", {
        user: user.name,
        items: cart,
        total,
        address: form.address,
        phone: form.phone,
        payment: form.payment,
        status: "Processing"
      });

      localStorage.removeItem("cart");
      setSuccess(true);

      setTimeout(() => {
        navigate("/orders");
      }, 2000);

    } catch (error) {
      console.log(error);
      alert("Order failed ❌");
    }
  };

  return (
    <div className="container">

      <div className="checkout-box">

        <h2>Checkout</h2>

        {success && (
          <h3 style={{ color: "green" }}>
            Order Placed Successfully ✅
          </h3>
        )}

        <input
          placeholder="Full Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <input
          placeholder="Address"
          value={form.address}
          onChange={(e) =>
            setForm({ ...form, address: e.target.value })
          }
        />

        <select
          value={form.payment}
          onChange={(e) =>
            setForm({ ...form, payment: e.target.value })
          }
        >
          <option value="COD">Cash on Delivery</option>
          <option value="UPI">UPI</option>
          <option value="Card">Card</option>
        </select>

        <button onClick={placeOrder}>
          Place Order
        </button>

      </div>

    </div>
  );
}

export default Checkout;