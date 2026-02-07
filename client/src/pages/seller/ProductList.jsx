import { useEffect, useState } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000",
  withCredentials: true,
});

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get("/api/product/list"); // ✅ CORRECT ROUTE
        if (data.success) setProducts(data.products);
      } catch (err) {
        console.log(err);
        setProducts([]);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h2>Seller Product List</h2>

      {products.length === 0 && <p>No products found</p>}

      {products.map((p) => (
        <div key={p._id} style={{ display: "flex", gap: 20, marginBottom: 15 }}>
          <img
            src={p.image?.[0]}
            width={70}
            height={70}
            alt={p.name}
          />
          <div>
            <p><b>{p.name}</b></p>
            <p>{p.category}</p>
            <p>₹{p.offerPrice}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
