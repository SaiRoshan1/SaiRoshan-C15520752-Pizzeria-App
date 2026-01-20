import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [cart, setCart] = useState([]);
  const { user, logout } = useAuth();

  useEffect(() => {
  fetchCart();

  window.addEventListener("cartUpdated", fetchCart);

  return () => {
    window.removeEventListener("cartUpdated", fetchCart);
  };
}, []);


  const fetchCart = async () => {
    const res = await axios.get("http://localhost:5003/cart");
    setCart(res.data);
  };

  const totalQty = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand d-flex align-items-center" to="/">
        <img
          src="/logo.jpeg"
          alt="Pizzeria Logo"
          width="100"
          height="50"
          className="me-2"
        />
        <span className="fw-bold">Pizzeria</span>
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >Menu
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        {/* LEFT SIDE LINKS */}
        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <Link className="nav-link btn btn-outline-danger px-3" to="/order">
              Order Pizza
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link btn btn-outline-danger px-3" to="/build">
              Customise Your Pizza
            </Link>
          </li>
        </ul>

        {/* RIGHT SIDE CART */}
        <ul className="navbar-nav">
          <li className="nav-item me-3">
          {user ? (
            <button
              className="nav-link btn btn-outline-danger btn-sm"
              onClick={logout}
            >
              Logout
            </button>
          ) : (
            <Link className="nav-link btn btn-outline-success btn-sm" to="/login">
              Login / Signup
            </Link>
          )}
        </li>
          <li className="nav-item dropdown dropdown-hover">
            <span className="nav-link btn btn-outline-danger">
              🛒 Cart ({totalQty})
            </span>

            <ul className="dropdown-menu dropdown-menu-end mini-cart p-3">
              {cart.length === 0 ? (
                <li className="text-center text-muted">
                  Cart is empty
                </li>
              ) : (
                <>
                  {cart.map((item) => (
                    <li
                      key={item._id}
                      className="d-flex align-items-center mb-2"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        width="45"
                        height="45"
                        className="rounded me-2"
                      />
                      <div className="flex-grow-1">
                        <div className="fw-semibold small">
                          {item.name}
                        </div>
                        <div className="small text-muted">
                          ₹{item.price} × {item.quantity}
                        </div>
                      </div>
                    </li>
                  ))}

                  <li><hr className="dropdown-divider" /></li>

                  <li className="fw-bold">
                    Items: {totalQty}
                  </li>
                  <li className="fw-bold mb-2">
                    Total: ₹{totalPrice}
                  </li>

                  <li>
                    <Link
                      to="/cart"
                      className="btn btn-danger w-100 btn-sm"
                    >
                      View Cart
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
