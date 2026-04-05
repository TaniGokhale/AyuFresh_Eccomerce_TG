import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/cart.css"


function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  // REMOVE ITEM
  const removeItem = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  // TOTAL PRICE
  const total = cart.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);

  return (
    <div className="cart-container">

      <h2 className="title">My Cart 🛒</h2>

      {/* EMPTY CART UI */}
      {cart.length === 0 ? (
        <div className="empty-cart">

          <img
            src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
            alt="empty cart"
            className="empty-img"
          />

          <h3>Your Cart is Empty</h3>
          <p>Add some products to continue shopping</p>

          <button
            className="shop-btn"
            onClick={() => navigate("/")}
          >
            🛍 Continue Shopping
          </button>

        </div>
      ) : (
        <>
          {/* CART ITEMS */}
          {cart.map((item, index) => (
            <div className="cart-card" key={index}>

              <img src={item.image} alt="" />

              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>Price: ₹{item.price}</p>
                <p>Qty: {item.quantity || 1}</p>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeItem(index)}
              >
                ❌
              </button>

            </div>
          ))}

          {/* TOTAL SECTION */}
          <div className="cart-total">
            <h2>Total: ₹{total}</h2>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}

    </div>
  );
}

export default Cart;