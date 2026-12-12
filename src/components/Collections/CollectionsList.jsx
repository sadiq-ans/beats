import { MoveUpRight } from "lucide-react"
import { collectionItem } from "../../data/collectionsListData";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import "./Collections.css"

function CollectionsList() {
    return (
        <div>
            <section className="s-collection s-collection-section" id="collection-section">
                <div className="s-collection-container">
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                        }}
                        className="s-container-header">
                        <div className="left">
                            <h1>{collectionItem.length} Collections</h1>
                        </div>
                    </motion.div>

                    <div
                        className="s-collection-list">

                        {collectionItem.map((item) => (
                            <Link to={"/products"}>
                                <motion.div
                                    initial={{ opacity: 0, y: 100 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.8,
                                        ease: "easeOut",
                                    }}
                                    className="s-collection-card" key={item.id}>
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
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default CollectionsList;
