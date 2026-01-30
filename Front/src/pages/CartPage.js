import { useContext, useEffect, useState } from "react";
import { UserContext } from "../UserContext";
import CartProduct from "../components/CartProduct/CartProduct";
import EmptyState from "../components/EmptyState/EmptyState";
import { initialProducts } from "../data/productsInfo";
import api from "../apis/CustomerAPI";
import "../styles/CartPage.css";

function CartPage() {
  const { user, setUser } = useContext(UserContext);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    if (!user.email || !user.cart || user.cart.length === 0) {
      setCartItems([]);
      return;
    }

    try {
      const uniqueIds = [...new Set(user.cart)]; // Remove duplicates from cart by creating a Set that removes duplicates and converting back to array

      const productsWithQuantity = uniqueIds.map((prodId) => { // For each unique product ID retrieve product details and quantity
        const product = initialProducts.find((p) => p.id === prodId); // Find product details from initialProducts data
        const quantity = user.cart.filter((id) => id === prodId).length; // Count occurrences of prodId in user.cart to get quantity
        return { ...product, quantity }; // Return new object with product details and quantity
      });

      setCartItems(productsWithQuantity);
    } catch (err) {
      console.error("Failed to fetch cart products:", err);
      setCartItems([]);
    }
  }, [user.email, user.cart]);


  
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );


  async function handleCheckout() {
    if (!user.cart || user.cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert("Your order has been placed successfully!");
    setCartItems([]);

    try {
      await api.put("/update", {
        email: user.email,
        cart: [],
      });
      setUser({ ...user, cart: [] });
    } catch (err) {
      console.error("Failed to clear cart in database:", err);
      alert("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="cart-page">
      {user.email ? (
        cartItems.length > 0 ? (
          <div className="cart-page-content">
            <h2>Your Cart</h2>
            <div className="cart-items">
              {cartItems.map((product) => (
                <CartProduct key={product.id} product={product} />
              ))}
            </div>

            <div className="cart-total-wrapper">
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout
              </button>
              <div className="cart-total">
                <span>Total: </span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
        ) : (
          <EmptyState
            title="Your cart is empty"
            text="Start adding some products to your cart!"
            button="Browse Products"
            link="/categories"
            heart={false}
            cart={true}
          />
        )
      ) : (
        <EmptyState
          title="Sign in to view your cart"
          text="You need to be signed in to see the products in your cart and complete your purchase"
          button="Sign In"
          link="/signin"
          heart={false}
          cart={true}
        />
      )}
    </div>
  );
}

export default CartPage;
