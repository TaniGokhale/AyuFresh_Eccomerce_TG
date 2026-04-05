import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <img src={product.image} alt="" />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <button onClick={() => navigate(`/product/${product._id}`)}>
        View Details
      </button>
    </div>
  );
}

export default ProductCard;