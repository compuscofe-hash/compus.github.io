import { useNavigate } from "react-router";

function Home() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <h1>Welcome to Campus Café</h1>
      <p className="hero-subtitle">
        Skip the lunch queue! Browse today&apos;s menu, add your favorite food
        and drinks to the cart, and pick up your order when it&apos;s ready.
      </p>
      <button
        type="button"
        className="btn btn-primary btn-lg"
        onClick={() => navigate("/menu")}
      >
        Order Now
      </button>
    </section>
  );
}

export default Home;
