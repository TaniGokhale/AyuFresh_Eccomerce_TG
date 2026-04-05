import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">

      <div className="hero">
        <h1>Ayufresh Herbal Care</h1>
        <p>100% Natural Oral Protection</p>
      </div>

      {/* ✅ PRODUCTS FROM DATABASE */}
      <div className="product-grid">
        {products.length === 0 ? (
          <h3>No Products Found</h3>
        ) : (
          products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
        )}
      </div>

    </div>
  );
}

export default Home;