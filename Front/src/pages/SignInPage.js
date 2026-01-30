import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom"; 
import "../styles/SignPages.css";
import api from "../apis/CustomerAPI";
import { UserContext } from "../UserContext";

function SignInPage() {
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { setUser } = useContext(UserContext); // only set user after success
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/signin", { email, password });
      if (res.data) {
        setUser(res.data); // update global context only after success
      }
      navigate("/"); // redirect
    } catch (err) {
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.request) {
        setError("No response from server");
      } else {
        setError("Something went wrong");
      }
    }
  }

  return (
    <div className="sign-container">
      <div className="sign-box">
        <h2 className="sign-title">Sign in to your account</h2>

        <form className="sign-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="email"
              placeholder="Email address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="sign-input"
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="sign-input"
            />
          </div>

          {error && <p className="sign-error">{error}</p>}
          
          <button type="submit" className="sign-button">
            Sign in
          </button>
        </form>

        <div className="sign-link">
          <a href="/signup">Don't have an account? Sign up</a>
        </div>
      </div>
    </div>
  );
}

export default SignInPage;
