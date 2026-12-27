import { useState } from "react";
import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import FoodDetail from "./pages/FoodDetail.jsx";
import Cart from "./pages/Cart.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  const [cart, setCart] = useState([]);

  function handleAddToCart(item) {
    if (!item.available) return;

    setCart((prevCart) => {
      const existing = prevCart.find((cartItem) => cartItem.id === item.id);
      if (existing) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, qty: cartItem.qty + 1 }
            : cartItem,
        );
      }
      return [...prevCart, { ...item, qty: 1 }];
    });
  }

  function handleUpdateQty(id, delta) {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  }

  function handleRemoveFromCart(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  }

  function handleClearCart() {
    setCart([]);
  }

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="app">
      <Navbar cartCount={totalCount} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/menu"
            element={<Menu onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/menu/:id"
            element={<FoodDetail onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onUpdateQty={handleUpdateQty}
                onRemove={handleRemoveFromCart}
                onClearCart={handleClearCart}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
