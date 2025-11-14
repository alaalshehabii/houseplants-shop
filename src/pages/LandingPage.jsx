import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div 
      className="landing" 
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&w=1600')`
      }}
    >
      <h1 className="brand">GreenHouse Plants</h1>

      <p className="about">
        We bring nature into your home with easy-to-care-for indoor plants.
        Pick your favorites and build your perfect plant corner.
      </p>

      <Link to="/products">
        <button className="start-btn">Get Started</button>
      </Link>
    </div>
  );
}

export default LandingPage;
