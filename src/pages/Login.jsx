import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

const BACKEND_URL = "http://localhost:8081";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`${BACKEND_URL}/api/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      alert(data.message);
      navigate(data.redirect);

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="auth-section">
      <div className="auth-container">

        {/* LEFT: LOGIN FORM */}
        <div className="auth-form-box">
          <h2>Login</h2>

          {error && <p className="error-message">{error}</p>}

          <form onSubmit={submit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
          </form>
        </div>

        {/* RIGHT: IMAGE */}
        <div className="auth-image-box">
         
        </div>

      </div>
    </section>
  );
}
