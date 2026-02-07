import { useEffect, useState } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000",
  withCredentials: true,
});

const MyOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/api/order/user");
        if (data.success) {
          setOrders(data.orders);
        }
      } catch (err) {
        console.log("Order fetch error:", err);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h2 style={{ fontSize: "22px", marginBottom: "20px" }}>
        My Orders
      </h2>

      {orders.length === 0 && <p>No orders found</p>}

      {orders.map((order) => {
        const product = order.items?.[0]?.product;

        return (
          <div
            key={order._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "20px",
              marginBottom: "20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* LEFT SIDE */}
            <div style={{ display: "flex", gap: "20px" }}>
              {/* IMAGE (SAFE) */}
              {product?.image && (
                <img
                  src={
                    Array.isArray(product.image)
                      ? product.image[0]
                      : product.image
                  }
                  alt={product?.name || "product"}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    borderRadius: "6px",
                  }}
                />
              )}

              <div>
                <p style={{ fontWeight: "600" }}>
                  {product?.name || "Product"}
                </p>
                <p style={{ color: "#666", fontSize: "14px" }}>
                  Quantity:{" "}
                  {order.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                  )}
                </p>
                <p style={{ fontSize: "14px" }}>
                  Status: {order.status}
                </p>
                <p style={{ fontSize: "13px", color: "#777" }}>
                  {new Date(order.createdAt).toDateString()}
                </p>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: "14px" }}>
                Payment: {order.paymentType}
              </p>
              <p
                style={{
                  fontSize: "18px",
                  fontWeight: "600",
                  color: "green",
                }}
              >
                ₹{order.amount}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MyOrders;
