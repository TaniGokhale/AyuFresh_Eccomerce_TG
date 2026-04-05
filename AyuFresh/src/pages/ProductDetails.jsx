import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axios.get("http://localhost:5000/api/products");
      const found = res.data.find((p) => p._id === id);
      setProduct(found);
    };

    fetchProduct();
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  const addToCart = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      navigate("/login");
      return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));

    navigate("/cart");
  };

  return (
    <div className="container">

      <div className="details-card">

        <img src={product.image} alt={product.name} />

        <div className="details-content">

          <h2>{product.name}</h2>
          <h3>₹{product.price}</h3>

          <p>{product.description}</p>

          <h4>Benefits</h4>
          <ul>
            {product.benefits?.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>

          <h4>Ingredients</h4>
          <ul>
            {product.ingredients?.map((i, k) => (
              <li key={k}>{i}</li>
            ))}
          </ul>

          <button onClick={addToCart}>
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;