import { useContext } from "react";
import { UserContext } from "../UserContext";
import EmptyState from "../components/EmptyState/EmptyState";
import { initialProducts } from "../data/productsInfo";
import Product from "../components/Product/Product";
import "../styles/FavoritesPage.css";

function FavoritesPage() {
  const { user } = useContext(UserContext);

  let favoritesItems = [];

  if (user && user.favorites) {
    favoritesItems = initialProducts.filter((product) =>
      user.favorites.includes(product.id)
    );
  }

  return (
    <div className="favorites-page">
      {user.email ? (
        favoritesItems.length > 0 ? (
          <>
            <h2 className="favorites-heading">Your Favorites</h2>
            <div className="favorites-grid">
              {favoritesItems.map((product) => (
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
          </>
        ) : (
            <EmptyState
              title="Your favorites list is empty"
              text="Start adding some products to your favorites!"
              button="Browse Products"
              link="/categories"
              heart={true}
              cart={false}
            />
          
        )
      ) : (
        <EmptyState
          title="Sign in to view your favorites"
          text="You need to be signed in to manage your favorite products"
          button="Sign In"
          link="/signin"
          heart={true}
          cart={false}
        />
      )}
    </div>
  );
}

export default FavoritesPage;
