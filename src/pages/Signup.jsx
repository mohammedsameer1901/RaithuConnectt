import { useState } from "react";
import "./Auth.css";

export default function Signup() {
  const [form, setForm] = useState({
    userName: "",
    userEmail: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`http://localhost:8081/api/users/signup`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userName: form.userName,
          userEmail: form.userEmail,
          password: form.password
        })
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || "Signup failed");
      }

      const msg = await res.text();
      alert(msg);
      
      // Clear form on success
      setForm({
        userName: "",
        userEmail: "",
        password: ""
      });
      
    } catch (err) {
      setError(err.message);
      console.error("Signup error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-section">
      <div className="center-box">
        <h2>Create Account</h2>
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={submit}>
          <input
            type="text"
            placeholder="Username"
            required
            value={form.userName}
            onChange={e => setForm({ ...form, userName: e.target.value })}
            disabled={loading}
          />
          <input
            type="email"
            placeholder="Email"
            required
            value={form.userEmail}
            onChange={e => setForm({ ...form, userEmail: e.target.value })}
            disabled={loading}
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            disabled={loading}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>
      </div>
    </section>
  );
}