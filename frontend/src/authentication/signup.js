import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
function Signup() {
  const [name, setName] = useState("");
  const [ setError] = useState("");
  const [Loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post("https://furniture-ecommerce-fullstack-aq68.onrender.com/api/v1/auth/register", {
        name,
        email,
        password,
      });

      navigate("/");
      toast.success("account created Successfully");
    } catch (err) {
      const backendError = err.response?.data;

      const errorMessage =
        typeof backendError === "string"
          ? backendError
          : backendError?.msg || backendError?.message || "creation Failed";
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
          <h2>Register</h2>
          {/* { error && <p className="auth-error">{error}</p> } */}
          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Username</label>
            <input
              className="auth-input"
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
             <label htmlFor="email">Email</label>
            <input
              className="auth-input"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
             <label htmlFor="password">password</label>
            <input
            
              className="auth-input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="auth-btn" disabled={Loading}>
              {Loading ? "Creating..." : "Create Account"}
            </button>
          </form>
          <p className="auth-footer">
            Already a member? <Link to="/login"> Login</Link>
          </p>
        </div>
      </section>
    </>
  );
}

export default Signup;
