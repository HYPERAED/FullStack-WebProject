import React, { useContext } from "react";
import { UserCircle2Icon } from "lucide-react";
import { UserContext } from "../UserContext";
import { useNavigate } from "react-router-dom";
import api from "../apis/CustomerAPI.js";
import "../styles/ProfilePage.css";

function ProfilePage() {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  function handleLogout() {
    setUser({ name: "", email: "", favorites: [], cart: [] });
    navigate("/"); // redirect to homepage
  }

  async function handleDelete() {
    if (!user.email) return;
    try {
      await api.delete(`/${encodeURIComponent(user.email)}`);
      setUser({ name: "", email: "", favorites: [], cart: [] });
      navigate("/"); 
    } catch (err) {
      console.error(err);
    }
  }


  return (
    <div className="profile-container">
      <div className="profile-left">
        <UserCircle2Icon size={200} className="profile-icon" />
      </div>

      <div className="profile-right">
        <h2>{user.name || "Username"}</h2>
        <p>{user.email || "email@example.com"}</p>

        <div className="profile-stats">
          <p>Favorites : {user.favorites?.length || 0} items</p>
          <p>Cart : {user.cart?.length || 0} items</p>
        </div>

        <div className="profile-buttons">
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
          <button className="delete-btn" onClick={handleDelete}>
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
