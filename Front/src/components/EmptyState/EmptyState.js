import { Heart, ShoppingCart } from "lucide-react";
import "./EmptyState.css";

function EmptyState({ title, text, button, link , heart, cart }) {
  return (
    <div className="no-user-container">
      {heart && <Heart size={48} color="gray" className="no-user-icon" />}
      {cart && <ShoppingCart size={48} color="gray" className="no-user-icon" />}
      <h2 className="no-user-title">{title}</h2>
      <p className="no-user-text">{text} </p>
      <div className="no-user-button-wrapper">
          <a href={link}>
            <button className="no-user-button">{button}</button>
          </a>
      </div>
    </div>
  );
}

export default EmptyState;
