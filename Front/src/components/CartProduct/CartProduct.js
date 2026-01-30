import { Minus, Plus, Trash2 } from "lucide-react";
import { useContext } from "react";
import { UserContext } from "../../UserContext";
import api from "../../apis/CustomerAPI";
import "./CartProduct.css";

function CartProduct({ product }) {
  const { user, setUser } = useContext(UserContext);
  const { id, name, price = 0, image_url, quantity = 1 } = product;

 
  async function updateCartQuantity(id, newQuantity) { // Update cart quantity both locally and on server
  const currentQuantity = user.cart.filter((itemId) => itemId === id).length; // Count current quantity of the product in cart
  let updatedCart = [...user.cart]; // Create a copy of the current cart

  if (newQuantity > currentQuantity) { 
    updatedCart = [...updatedCart, ...Array(newQuantity - currentQuantity).fill(id)]; // Array(...).fill(id) creates a new empty array with a length of newQuantity - currentQuantity and fills it with the product id
  } else if (newQuantity < currentQuantity) {
    let itemsToRemove = currentQuantity - newQuantity; // Calculate how many items to remove
    for (let i = updatedCart.length - 1; i >= 0 && itemsToRemove > 0; i--) { // Iterate backwards to remove items
      if (updatedCart[i] === id) {
        updatedCart.splice(i, 1);// Remove item at index i
        itemsToRemove--; // Decrease the count of items to remove
      }
    }
  }

  setUser({ ...user, cart: updatedCart }); // Update user cart locally

  try {
    await api.put("/update", { email: user.email, cart: updatedCart }); // Update cart on server
  } catch (err) {
    alert(`Failed to update cart: ${err}`);
  }
}



  return (
    <div className="cart-product">
      <img src={image_url} alt={name} className="cart-product-image" />
      <div className="cart-product-info">
        <h4>{name}</h4>
        <span>${price.toFixed(2)}</span>
        <div className="cart-product-quantity">
          <button onClick={() => updateCartQuantity(id, quantity - 1)}>
            <Minus />
          </button>
          <span>{quantity}</span>
          <button onClick={() => updateCartQuantity(id, quantity + 1)}>
            <Plus />
          </button>
          <button onClick={() => updateCartQuantity(id, 0)}>
            <Trash2 />
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartProduct;
