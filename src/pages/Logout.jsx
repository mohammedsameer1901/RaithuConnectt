import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const BACKEND_URL = "http://localhost:8081";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    const logoutUser = async () => {
      try {
        await fetch(`${BACKEND_URL}/api/users/logout`, {
          method: "POST",
          credentials: "include"
        });
      } catch (err) {
        console.error("Logout failed");
      } finally {
        // Redirect to landing page
        navigate("/");
      }
    };

    logoutUser();
  }, [navigate]);

  return <h2 style={{ textAlign: "center" }}>Logging out...</h2>;
}
