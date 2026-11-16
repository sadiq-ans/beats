import { ArrowUpRight, MoveDown } from "lucide-react"
import { useNavigate } from 'react-router-dom';
import "./Hero.css"

const Hero = () => {
  const navigate = useNavigate();

  const handleScroll = () => {
    document.getElementById("collection-section")?.scrollIntoView({
      behavior: "smooth",
    });
  };
  return (
    <>
      <section className="s-hero">
        <div className="s-hero-container">
          <div className="s-hero-image">
            <img
              src="https://i.pinimg.com/1200x/fa/c2/b0/fac2b045f8fa6a55725e14e91a89e8a4.jpg"
              alt="Featured gadget"
            />
          </div>

          <div className="s-hero-content">
            <h1>
              Crafting the future with every gadget we present
            </h1>

            <p>
              Advanced your tech game with our handpicked,
              future-ready gadgets.
            </p>

            <button onClick={() => navigate("products")} className="s-light-btn-outlined shop-all-btn">
              Shop All
              <span><ArrowUpRight /></span>
            </button>
          </div>

          <button onClick={handleScroll} className="go-to-scroll">
            Scroll
            <span><MoveDown size={20} /></span>
          </button>
        </div>
      </section>
    </>
  );
};

export default Hero;
