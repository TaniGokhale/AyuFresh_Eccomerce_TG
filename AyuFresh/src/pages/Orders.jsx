import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/order.css"


function Orders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders");

      const userOrders = res.data.filter(
        (o) => o.user === user?.name
      );

      setOrders(userOrders);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="orders-container">

      <h2 className="title">My Orders</h2>

      {/* EMPTY STATE */}
      {orders.length === 0 ? (
        <div className="empty-cart">

          <img
            src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
            alt="empty cart"
            className="empty-img"
          />

          <h3>No Orders Yet</h3>
          <p>Looks like you haven’t placed any order.</p>

          <button
            onClick={() => navigate("/")}
            className="shop-btn"
          >
            🛍 Shop Now
          </button>

        </div>
      ) : (
        orders.map((o) => (
          <div className="order-card" key={o._id}>

            <div className="order-header">
              <h3>Order Total: ₹{o.total}</h3>
              <span className={`status ${o.status}`}>
                {o.status}
              </span>
            </div>

            {o.items?.map((item, i) => (
              <div className="order-item" key={i}>

                <img src={item.image} alt="" />

                <div>
                  <p className="product-name">{item.name}</p>
                  <p>Qty: {item.quantity}</p>
                  <p>Price: ₹{item.price}</p>
                </div>

              </div>
            ))}

            <p className="address">📍 {o.address}</p>

          </div>
        ))
      )}
    </div>
  );
}

export default Orders;