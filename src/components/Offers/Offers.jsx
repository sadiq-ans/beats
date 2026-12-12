import { MoveRight } from "lucide-react"
import { offerItem } from "../../data/offerData";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import "./Offers.css"

function Offers() {
    return (
        <section className="s-offers">
            <motion.div
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                    duration: 0.8,
                    ease: "easeOut",
                }}
                className="s-offers-container">

                {offerItem.map((item) => (
                    <Link
                        className={`s-offers-${item.id === 1 ? "left" : "right"}`}
                        key={item.id}
                        to={"/products"}
                    >
                        <div className="s-offer-img">
                            <img src={item.image} alt={item.title} />
                        </div>

                        <div className="s-offer-content">
                            <h1>{item.title}</h1>

                            <button href={item.link}>
                                <span>{item.button}</span>

                                <div className="s-offer-btn-icon">
                                    <MoveRight />
                                </div>
                            </button>
                        </div>
                    </Link>
                ))}

            </motion.div>
        </section>
    );
}

export default Offers;
