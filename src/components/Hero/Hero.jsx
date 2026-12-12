import { ArrowUpRight, MoveDown } from "lucide-react"
import { useNavigate } from 'react-router-dom';
import { motion } from "motion/react";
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
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="s-hero-container">
          <div className="s-hero-image">
            <img
              src="https://i.pinimg.com/1200x/95/4b/b5/954bb5a96394218087bb2e9ff20984be.jpg"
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
        </motion.div>
      </section>
    </>
  );
};

export default Hero;
