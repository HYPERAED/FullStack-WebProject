import { useState, useEffect} from "react";
import { UserContext } from "./UserContext"; 
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Homepage from "./pages/HomePage";
import Ratepage from "./pages/RatePage";
import Categoriespage from "./pages/CategoriesPage";
import Reviewspage from "./pages/ReviewsPage";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import FavoritesPage from "./pages/FavoritesPage";
import CartPage from "./pages/CartPage";
import ProfilePage from "./pages/ProfilePage";  



function App() {

  const [user, setUser] = useState(() => { 
    const storedUser = localStorage.getItem("user"); // Retrieve user from localStorage
    return storedUser ? JSON.parse(storedUser) : { name: "", email: "", password: "" }; // Default user object if none found
  });


  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user)); // Store user in localStorage whenever any changes occur on user state
  }, [user]);

  return (
    <>
      <UserContext.Provider value={{ user, setUser }}>
        
        <Navbar />

        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/rate" element={<Ratepage />} />
            <Route path="/categories" element={<Categoriespage />} />
            <Route path="/reviews" element={<Reviewspage />} />
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </BrowserRouter>
        
      </UserContext.Provider>

      <Footer />
    </>
  );
}

export default App;
