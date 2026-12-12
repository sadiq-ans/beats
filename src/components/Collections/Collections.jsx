import { MoveUpRight } from "lucide-react"
import { collectionItem } from "../../data/collectionData";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import "./Collections.css"

function Collections() {
    return (
        <div>
            <section className="s-collection" id="collection-section">
                <div className="s-collection-container">
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                        }}
                        className="s-collection-list">

                        {collectionItem.map((item) => (
                            <Link to={"/collections"} className="s-collection-card" key={item.id}>
                                <div className="s-collection-card-img">
                                    <img src={item.image} alt={item.title} />
                                </div>

                                <div className="s-collection-card-content">
                                    <div className="left">
                                        <h1>{item.title}</h1>
                                        <p>{item.description}</p>
                                    </div>

                                    <div className="right">
                                        <button><MoveUpRight size={20} /></button>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </motion.div>
                </div>
            </section>
        </div>
    );
}

export default Collections;
