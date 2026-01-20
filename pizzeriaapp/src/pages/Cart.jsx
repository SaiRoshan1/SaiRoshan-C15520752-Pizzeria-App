import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


function Cart() {
  const [cartItems, setCartItems] = useState([]);

  const loadCart = () => {
    axios.get("http://localhost:5003/cart")
      .then(res => setCartItems(res.data));
  };

  useEffect(() => {
    loadCart();
  }, []);

  const updateQty = async (id, qty) => {
    await axios.put(`http://localhost:5003/cart/${id}`, { quantity: qty })
    .then(loadCart);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const removeItem = async (id) => {
  try {
    await axios.delete(`http://localhost:5003/cart/${id}`).then(loadCart);
    await new Promise(resolve => setTimeout(resolve, 100));
    window.dispatchEvent(new Event("cartUpdated"));
    await new Promise(resolve => setTimeout(resolve, 100));
    alert("Item removed");
  } catch (error) {
    console.error("Error removing item:", error);
  }
};

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalQty = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  const { user } = useAuth();
const navigate = useNavigate();

const handleCheckout = () => {
  if (!user) {
    alert("Please login first to proceed");
    navigate("/login");
    return;
  }

  alert("Proceeding to checkout...");
};


  return (
    <div className="container mt-4">
      <h2 className="mb-4">🛒 Shopping Cart</h2>
      <div className="row">
      <div className="col-md-8">
      {cartItems.map(item => (
        <div key={item._id} className="card mb-3">
          <div className="row g-0">
            <div className="col-md-3">
              <img
                src={item.image}
                className="img-fluid rounded-start"
                alt={item.name}
              />
            </div>

            <div className="col-md-9">
              <div className="card-body">
                <h5>{item.name}</h5>
                <p>₹{item.price}</p>

                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    updateQty(item._id, Number(e.target.value))
                  }
                  className="form-control w-25"
                />

                <button
                  className="btn btn-danger mt-2"
                  onClick={() => removeItem(item._id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
      </div>

      <div className="col-md-4">
          <div className="card p-3 shadow-sm sticky-top" style={{ top: "20px" }}>
            <h5 className="mb-3">🧾 Order Summary</h5>

            <div className="d-flex justify-content-between mb-2">
              <span>Items</span>
              <strong>{totalQty}</strong>
            </div>

            <div className="d-flex justify-content-between mb-2">
              <span>Total Price</span>
              <strong>₹{total}</strong>
            </div>

            <hr />

            <button
              className="btn btn-success w-100"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>

          </div>
        </div>
    </div>
    </div>
  );
}

export default Cart;
