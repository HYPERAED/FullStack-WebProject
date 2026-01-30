import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { categories, initialProducts } from "../data/productsInfo";
import Product from "../components/Product/Product";
import "../styles/Categoriespage.css";
import { PackageX } from "lucide-react";

function Categoriespage() {
  const location = useLocation(); // give information about the current page URL and navigation state.
  const [selectedCategory, setSelectedCategory] = useState("All"); // state variable to track the currently selected category, initialized to "All"
  const [searchQuery, setSearchQuery] = useState(""); // state variable to track the current search input from the user, initialized to an empty string
  const [minPrice, setMinPrice] = useState(""); // state variable to track the minimum price filter, initialized to an empty string
  const [maxPrice, setMaxPrice] = useState(""); // state variable to track the maximum price filter, initialized to an empty string

  useEffect(() => {
    // hook that runs side effects in functional components
    if (location.state && location.state.selectedCategory) {
      //location.state is the state object passed when navigating.
      setSelectedCategory(location.state.selectedCategory);
    } //
  }, [location.state]); // runs the effect whenever location.state changes

  const filteredProducts = initialProducts.filter((product) => {
    //creates a new array containing only the products that pass a condition
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory; // checks if the selected category is "All" or if the product's category matches the selected category
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase()); // convert the product name to lowercase, then convert what the user typed in the search box to lowercase and checks if the product name contains the search query anywhere

    const matchesPrice =
      (minPrice === "" || product.price >= parseFloat(minPrice)) &&
      (maxPrice === "" || product.price <= parseFloat(maxPrice));

    return matchesCategory && matchesSearch && matchesPrice; // if all conditions are true, the product is included in the filteredProducts array
  });

  return (
    <div className="categories-page">
      <div className="filters-section">
        <h1 className="page-title">Shop by Category</h1>

        <div className="filters-box">
          <div>
            <label className="filter-label">Category</label>
            <select
              className="filter-input"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="filter-label">Price Range</label>
            <div className="price-inputs">
              <input
                type="number"
                placeholder="Min"
                min="0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="filter-input"
              />

              <input
                type="number"
                placeholder="Max"
                min="0"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="filter-input"
              />
            </div>
          </div>

          <div>
            <label className="filter-label">Search</label>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="filter-input"
            />
          </div>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.length === 0 ? (
          <div className="no-items-screen">
            <div className="no-items-wrapper">
              <PackageX size={78} />
              <div className="no-items">No products found</div>
            </div>
          </div>
        ) : (
          filteredProducts.map((product) => (
            <Product
              id={product.id}
              key={product.id}
              name={product.name}
              price={product.price}
              description={product.description}
              image_url={product.image_url}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Categoriespage;
