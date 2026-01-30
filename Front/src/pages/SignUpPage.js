import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserContext";
import api from "../apis/CustomerAPI.js";
import "../styles/SignPages.css";

function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  async function handleSubmit(e) {
  e.preventDefault();
  setError("");

  try {
    const res = await api.post("/", {
      name,
      email,
      password,
    });

    // Set user only if signup succeeds
    setUser({
      name: res.data.name,
      email: res.data.email,
      favorites: [], 
      cart: [],
    });

    navigate("/"); // redirect to homepage
  } catch (err) {
    if (err.response?.data?.error) {
      setError(err.response.data.error);
    } else {
      setError("Something went wrong");
    }
  }
}


  return (
    <div className="sign-container">
      <div className="sign-box">
        <h2 className="sign-title">Sign up for an account</h2>

        <form className="sign-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="name"
              placeholder="Name"
              required
              value={name}
              maxLength={15}
              onChange={(e) => setName(e.target.value)}
              className="sign-input"
            />
          </div>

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
            Sign up
          </button>
        </form>

        <div className="sign-link">
          <a href="/signin">Already have an account? Sign in</a>
        </div>
      </div>
    </div>
  );
}

export default SignUpPage;
