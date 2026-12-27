import { useState } from "react";
import { menu } from "../data/menu.js";
import FoodCard from "../components/FoodCard.jsx";

function Menu({ onAddToCart }) {
  const [search, setSearch] = useState("");

  const filteredMenu = menu.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <section>
      <div className="page-header">
        <h1>Our Menu</h1>
        <input
          type="search"
          className="search-input"
          placeholder="Search food or drink..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search menu items"
        />
      </div>

      {filteredMenu.length === 0 ? (
        <p className="empty-message">No food found</p>
      ) : (
        <div className="menu-grid">
          {filteredMenu.map((item) => (
            <FoodCard key={item.id} item={item} onAddToCart={onAddToCart} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Menu;
