import { Heart, ShoppingCart, User, Users, HomeIcon, Star, AppWindow, UserCircle} from "lucide-react";
import { useContext } from "react";
import { UserContext } from "../../UserContext";
import "./Navbar.css";

function Navbar() {
  const { user } = useContext(UserContext);

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-inner"> 
            
            <div className="navbar-left">
              <a className="logo" href="/">
                ShopBase
              </a>

              <div className="menu">
                <a className="menu-link" href="/">
                  <HomeIcon size={14} /> Home
                </a>
                <a className="menu-link" href="/categories">
                  <AppWindow size={14} /> Categories
                </a>
                <a className="menu-link" href="/rate">
                  <Star size={14} /> Rate Us
                </a>
                <a className="menu-link" href="/reviews">
                  <Users size={14} /> Reviews
                </a>
              </div>
            </div>

            <div className="navbar-right">
              <div className="menu">
                <a className="menu-link" href="/favorites">
                  <Heart size={14} /> Favorites
                </a>

                <a className="menu-link" href="/cart">
                  <ShoppingCart size={14} /> Cart
                </a>

                {user.email ? (
                  <a className="menu-link" href="/profile">
                    <UserCircle size={14}/> {user.name}
                  </a>
                ) : (
                  <a className="menu-link" href="/signin">
                    <User size={14}/> Sign In
                  </a>
                )}
              </div>
            </div>

          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
