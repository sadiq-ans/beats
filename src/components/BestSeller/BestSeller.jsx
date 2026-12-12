import { Heart, FolderHeart, Star } from "lucide-react"
import { bestItem } from "../../data/bestSellingData";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FavoriteContext } from "../../context/FavoriteContext";
import { motion } from "motion/react";

function BestSeller() {
    const navigate = useNavigate();

    const { addFavorite, isFavorite } = useContext(FavoriteContext);

    return (
        <div>
            <section className="s-product">
                <div className="s-product-container">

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
                            <h1>Best Selling items</h1>
                            <p>Highly rated products that have earned trust & loyalty.</p>
                        </div>

                        <div className="right">
                            <button onClick={() => navigate("/products")} className="s-dark-btn">Shop bestseller</button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                        }}
                        className="s-product-list">

                        {bestItem.map((item) => (
                            <div
                                className="s-product-card"
                                key={item.id}
                            >
                                <div className="s-product-card-img">
                                    <button className="s-product-card-img-btn1" onClick={() => addFavorite(item.id)}>{isFavorite(item.id) ? <FolderHeart size={20} className="s-heart-active" /> : <Heart size={20} />}</button>
                                    <Link to={`/products/${item.id}`}>
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                        />
                                    </Link>
                                    <button className="s-product-card-img-btn2">
                                        <Star size={14} />
                                        {item.rating}
                                    </button>
                                </div>

                                <Link to={`/products/${item.id}`} className="s-product-card-content">
                                    <h1>{item.name}</h1>
                                    <h2>
                                        {item.price}
                                        <span>{item.oldPrice}</span>
                                    </h2>
                                    <p>{item.category}</p>

                                </Link>
                            </div>
                        ))}

                    </motion.div>
                </div>
            </section>
        </div>
    )
}

export default BestSeller
