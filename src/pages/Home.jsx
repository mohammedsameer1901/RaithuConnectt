import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <header>
        <img src="/images/rc_logo.jpg" alt="Logo" className="logo-img" />
        <h1>RaithuConnect</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
       
          <Link to="/login">
      <button>Login</button>
          </Link>
        </nav>
      </header>

      <main>
        <h1>Welcome to RaithuConnect</h1>
        <h1>Enhancing Agricultural Connectivity</h1>

        <Link to="/signup">
          <button className="signup-btn">SIGN UP</button>
        </Link>
      </main>
    </>
  );
}