import { ShoppingBag } from "lucide-react";
import "./ShowcaseSection.css";

function ShowcaseSection() {
  return (
    <>
      <div className="hero-section">
        <div className="overlay"> </div>

        <div className="hero-content">
          <div className="text-container">
            <h1>Welcome to ShopBase</h1>
            <p>Discover amazing products at great prices</p>

            <a href="/categories">
              <button className="shop-btn" >
                <ShoppingBag size={24} />
                Start Shopping
              </button>
            </a>

          </div>
        </div>
        
      </div>
    </>
  );
}

export default ShowcaseSection;
