import { useState } from "react";
import Product from "../Product/Product";
import { initialProducts } from "../../data/productsInfo";
import "./ProductList.css";
import ShowAllButton from "../ShowAllButton/ShowAllButton";


function ProductList({}) {
  const [visibleItems, setVisibleItems] = useState(4); // State to control the number of visible product items

  return (
    <div className="product-list-container">
      <h2 className="product-list-title">Our Products</h2>

      <div className="product-grid">
        {initialProducts.slice(0, visibleItems).map((product) => (
          <Product
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            description={product.description}
            image_url={product.image_url}
          />
        ))}
      </div>

      <ShowAllButton
        numberToShow={4}
        totalItems={initialProducts.length}
        setVisibleItems={setVisibleItems}
        label="Products"
      />
      
    </div>
  );
}

export default ProductList;
