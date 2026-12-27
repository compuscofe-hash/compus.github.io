import { Link, useParams } from "react-router";
import { menu } from "../data/menu.js";

function FoodDetail({ onAddToCart }) {
  const { id } = useParams();
  const item = menu.find((entry) => entry.id === Number(id));

  if (!item) {
    return (
      <section className="status-box">
        <h1>Item not found</h1>
        <p>We couldn&apos;t find the menu item you requested.</p>
        <Link to="/menu" className="btn btn-secondary">
          Back to Menu
        </Link>
      </section>
    );
  }

  return (
    <section className="detail-card">
      <img src={item.image} alt={item.name} className="detail-img" />
      <div className="detail-info">
        <div className="food-card-header">
          <h1>{item.name}</h1>
          {!item.available && <span className="sold-out-label">Sold Out</span>}
        </div>
        <p className="detail-category">Category: {item.category}</p>
        <p className="detail-price">${item.price.toFixed(2)}</p>
        <p className="detail-status">
          Status:{" "}
          {item.available ? "Available for pickup" : "Currently unavailable"}
        </p>
        <div className="detail-actions">
          <button
            type="button"
            className="btn btn-primary"
            disabled={!item.available}
            onClick={() => onAddToCart(item)}
          >
            {item.available ? "Add to Cart" : "Sold Out"}
          </button>
          <Link to="/menu" className="btn btn-secondary">
            Back to Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
export default FoodDetail;
