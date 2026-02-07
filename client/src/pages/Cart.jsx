import { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext.jsx';
import { assets } from '../assets/assets.js';
import toast from 'react-hot-toast';

const Cart = () => {
  const {
    products,
    currency,
    cartItems,
    removeFromCart,
    getCartCount,
    updateCartItem,
    navigate,
    getCartAmount,
    axios,
    user,
    setCartItems
  } = useAppContext();

  const [cartArray, setCartArray] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [showAddress, setShowAddress] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentOption, setPaymentOption] = useState("COD");

  // =========================
  // GET CART ITEMS (SAFE)
  // =========================
  const getCart = () => {
    let tempArray = [];

    for (const key in cartItems) {
      const product = products.find(item => item._id === key);

      // ✅ CRITICAL FIX (do not push null)
      if (product) {
        product.quantity = cartItems[key];
        tempArray.push(product);
      }
    }

    setCartArray(tempArray);
  };

  // =========================
  // GET USER ADDRESS
  // =========================
  const getUserAddress = async () => {
    try {
      const { data } = await axios.get('/api/address/get');
      if (data.success) {
        setAddresses(data.addresses);
        if (data.addresses.length > 0) {
          setSelectedAddress(data.addresses[0]);
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // =========================
  // PLACE ORDER
  // =========================
  const placeOrder = async () => {
    try {
      if (!selectedAddress) {
        toast.error("Please select delivery address");
        return;
      }

      if (paymentOption === "COD") {
        const { data } = await axios.post('/api/order/cod', {
          userId: user._id,
          items: cartArray.map(item => ({
            productId: item._id,
            quantity: item.quantity
          })),
          address: selectedAddress._id
        });

        if (data.success) {
          toast.success(data.message);
          setCartItems({});
          navigate('/my-orders');
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // =========================
  // EFFECTS
  // =========================
  useEffect(() => {
    if (products.length > 0 && cartItems) {
      getCart();
    }
  }, [products, cartItems]);

  useEffect(() => {
    if (user) {
      getUserAddress();
    }
  }, [user]);

  // =========================
  // RENDER
  // =========================
  return products.length > 0 && cartItems ? (
    <div className="flex flex-col md:flex-row mt-16">
      <div className="flex-1 max-w-4xl">
        <h1 className="text-3xl font-medium mb-6">
          Shopping Cart <span className="text-sm text-primary">{getCartCount()}</span>
        </h1>

        <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 font-medium pb-3">
          <p>Product Details</p>
          <p className="text-center">Subtotal</p>
          <p className="text-center">Action</p>
        </div>

        {/* ✅ FILTER NULL PRODUCTS BEFORE RENDER */}
        {cartArray
          .filter(product => product !== null)
          .map((product, index) => (
            <div
              key={index}
              className="grid grid-cols-[2fr_1fr_1fr] items-center pt-3 text-gray-500"
            >
              <div className="flex items-center gap-4">
                <div
                  onClick={() => {
                    navigate(`/products/${product.category.toLowerCase()}/${product._id}`);
                    scrollTo(0, 0);
                  }}
                  className="cursor-pointer w-24 h-24 border rounded overflow-hidden"
                >
                  <img
                    src={product.image?.[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <p className="font-semibold">{product.name}</p>
                  <p>Weight: {product.weight || "N/A"}</p>

                  <div className="flex items-center">
                    <p>Qty:</p>
                    <select
                      value={cartItems[product._id]}
                      onChange={e =>
                        updateCartItem(product._id, Number(e.target.value))
                      }
                      className="ml-2 outline-none"
                    >
                      {Array(
                        cartItems[product._id] > 9
                          ? cartItems[product._id]
                          : 9
                      )
                        .fill('')
                        .map((_, i) => (
                          <option key={i} value={i + 1}>
                            {i + 1}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* ✅ SAFE offerPrice ACCESS */}
              <p className="text-center">
                {currency}{(product?.offerPrice || 0) * product.quantity}
              </p>

              <button
                onClick={() => removeFromCart(product._id)}
                className="mx-auto"
              >
                <img
                  src={assets.remove_icon}
                  alt="remove"
                  className="w-6 h-6"
                />
              </button>
            </div>
          ))}

        <button
          onClick={() => {
            navigate("/products");
            scrollTo(0, 0);
          }}
          className="flex items-center gap-2 mt-8 text-primary"
        >
          <img src={assets.arrow_right_icon_colored} alt="arrow" />
          Continue Shopping
        </button>
      </div>

      <div className="max-w-[360px] w-full bg-gray-100 p-5 border">
        <h2 className="text-xl font-medium">Order Summary</h2>
        <hr className="my-5" />

        <p className="font-medium">Delivery Address</p>
        <p className="text-gray-500 mt-2">
          {selectedAddress
            ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country}`
            : "No address found"}
        </p>

        <p className="font-medium mt-6">Payment Method</p>
        <select
          onChange={e => setPaymentOption(e.target.value)}
          className="w-full border mt-2 p-2"
        >
          <option value="COD">Cash On Delivery</option>
          <option value="Online">Online Payment</option>
        </select>

        <hr className="my-4" />

        <div className="text-gray-600 space-y-2">
          <p className="flex justify-between">
            <span>Price</span>
            <span>{currency}{getCartAmount()}</span>
          </p>
          <p className="flex justify-between">
            <span>Tax (2%)</span>
            <span>{currency}{getCartAmount() * 2 / 100}</span>
          </p>
          <p className="flex justify-between font-medium text-lg">
            <span>Total</span>
            <span>
              {currency}{getCartAmount() + getCartAmount() * 2 / 100}
            </span>
          </p>
        </div>

        <button
          onClick={placeOrder}
          className="w-full mt-6 py-3 bg-primary text-white"
        >
          {paymentOption === "COD" ? "Place Order" : "Proceed to Pay"}
        </button>
      </div>
    </div>
  ) : null;
};

export default Cart;
