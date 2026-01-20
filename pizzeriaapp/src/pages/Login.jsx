import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { setLogin } = useAuth();

  const emailValid = (e) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  const passwordValid = (p) =>
    /^(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/.test(p);

  const handleSignup = async () => {
    if (!emailValid(email)) {
      alert("Invalid email format");
      return;
    }

    if (!passwordValid(password)) {
      alert(
        "Password must be 8+ chars, include 1 number and 1 special character"
      );
      return;
    }

    try {
      await axios.post("http://localhost:5004/signup", {
        email,
        password
      });
      alert("Signup successful! Please login.");
    } catch (e) {
      alert(e.response?.data?.message || "Signup failed");
    }
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5004/login", {
        email,
        password
      });

      setLogin(res.data.email);
      navigate("/");
    } catch (e) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card p-4 shadow-sm">
            <h4 className="text-center mb-3">Login / Signup</h4>

            <input
              type="email"
              className="form-control mb-2"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              className="btn btn-primary w-100 mb-2"
              onClick={handleLogin}
            >
              Login
            </button>

            <button
              className="btn btn-outline-secondary w-100"
              onClick={handleSignup}
            >
              Create Account (Signup)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
