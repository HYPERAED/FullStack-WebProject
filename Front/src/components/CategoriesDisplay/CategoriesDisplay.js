import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CategoriesDisplay.css";
import { initialProducts, categories } from "../../data/productsInfo";
import ShowAllButton from "../ShowAllButton/ShowAllButton";

function CategoriesDisplay() { 
  const [visibleItems, setVisibleItems] = useState(3); // State to control the number of visible category items
  const navigate = useNavigate(); // Hook to navigate programmatically

  const categoryImages = categories.map((cat) => { // stores category images and names 
    // Map categories to their corresponding images
    // // Find a product that matches the category
    const product = initialProducts.find((p) => p.category === cat); 
    return {
      // Return an object with category name and image URL
      name: cat,
      image: product ? product.image_url : "",
    };
  });

  const handleCategoryClick = (catName) => {
    // Function to handle category click
    navigate("/categories", { state: { selectedCategory: catName } }); // Navigate to the categories page and pass the selected category as state
  };

  return (
    <div className="categories-container">
      <h2 className="categories-title">Featured Categories</h2>

      <div className="categories-grid">
        {categoryImages.slice(0, visibleItems).map(
          (
            cat // Display only the visible category items
          ) => (
            <div
              key={cat.name}
              className="category-card"
              onClick={() => handleCategoryClick(cat.name)} // Handle click to navigate to category page
              style={{ cursor: "pointer" }}
            >
              <img src={cat.image} alt={cat.name} className="category-image" />
              <div className="category-overlay">
                <h3 className="category-name">{cat.name}</h3>
              </div>
            </div>
          )
        )}
      </div>

      <ShowAllButton //components 
        numberToShow={3}
        totalItems={categories.length}
        setVisibleItems={setVisibleItems}
        label="Categories"
      />
    </div>
  );
}

export default CategoriesDisplay;
