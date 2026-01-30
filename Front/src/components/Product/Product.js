import { Heart, ShoppingCart } from "lucide-react";
import { useContext } from "react";
import { UserContext } from "../../UserContext";
import api from "../../apis/CustomerAPI";
import "./Product.css";

function Product({ id, name, price, description, image_url }) {
  const { user, setUser } = useContext(UserContext);
  const isFavorited = user.favorites?.includes(id);
  const isInCart = user.cart?.includes(id);

  async function updateUserArray(field, item) {

    if (!user.email) {
      return alert(`Please sign in to update ${field}.`);
    }

    const currentArray = user[field] || [];
    let updatedArray;

    if (currentArray.includes(item)) {
      updatedArray = currentArray.filter((i) => i !== item); // Item exists → remove it (toggle off)
    } else {
      updatedArray = [...currentArray, item]; // Item doesn’t exist → add it (toggle on)
    }

    setUser({ ...user, [field]: updatedArray });

    try {
      await api.put("/update", { email: user.email, [field]: updatedArray });
    } catch (err) {
      alert(`Failed to update ${field}: ${err}`);
    }
  }

  

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={image_url} alt={name} className="product-image" />
        <button
          className={`wishlist-btn ${isFavorited ? "favorited" : ""}`}
          onClick={() => updateUserArray("favorites", id, isFavorited)}
        >
          <Heart className="heart-icon" />
        </button>
      </div>

      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="product-description">{description}</p>

        <div className="product-bottom">
          <span className="product-price">${price.toFixed(2)}</span>
          <button
            className={`add-cart-btn ${isInCart ? "in-cart" : ""}`}
            onClick={() => updateUserArray("cart", id)}
          >
            <ShoppingCart className="cart-icon" />
            {isInCart ? "In Cart" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Product;
