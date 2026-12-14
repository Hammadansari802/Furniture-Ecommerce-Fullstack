import axios from "axios";
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

function Login() {
  const [ setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post("https://furniture-ecommerce-fullstack-aq68.onrender.com/api/v1/auth/login", {
        email,
        password,
      });

      navigate("/");
      toast.success("Login Successfully");
    } catch (err) {
      const backendError = err.response?.data;

      const errorMessage =
        typeof backendError === "string"
          ? backendError
          : backendError?.msg || backendError?.message || "login failed";
      // setError(errorMessage)
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="auth-container">
        <div className="auth-card">
          <h2>Login</h2>
          {/* {error && <p className="auth-error">{error}</p>} */}
          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="email">Email</label>
            <input
              className="auth-input"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label htmlFor="password">Password</label>
            <input
              className="auth-input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
          <p className="auth-footer">
            Not a member yet? <Link to="/signup">Create Account</Link>
          </p>
        </div>
      </section>
    </>
  );
}

export default Login;
