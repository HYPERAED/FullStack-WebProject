import ShowcaseSection from "../components/ShowcaseSection/ShowcaseSection";
import CategoriesDisplay from "../components/CategoriesDisplay/CategoriesDisplay";
import ProductList from "../components/ProductList/ProductList";

function Homepage() {
  return (
    <div>
      <ShowcaseSection />
      <CategoriesDisplay />
      <ProductList />
    </div>
  );
}

export default Homepage;