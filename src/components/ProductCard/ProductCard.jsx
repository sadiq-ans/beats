import { Heart, FolderHeart, Star } from "lucide-react"
import { productItem } from "../../data/productCardData";
import { Link, useNavigate } from "react-router-dom";
import "./ProductCard.css"
import { useContext } from "react";
import { FavoriteContext } from "../../context/FavoriteContext";
import { motion } from "motion/react";

function ProductCard() {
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
                        <div
                            className="left">
                            <h1>New In</h1>
                            <p>Featuring the latest & most innovative tech products.</p>
                        </div>

                        <div className="right">
                            <button onClick={() => navigate("products")} className="s-dark-btn">Shop new in</button>
                        </div>
                    </motion.div>

                    <div
                        className="s-product-list">

                        {productItem.map((item) => (
                            <motion.div
                                initial={{ opacity: 0, y: 100 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.8,
                                    ease: "easeOut",
                                }}
                                className="s-product-card"
                                key={item.id}
                            >
                                <div className="s-product-card-img">
                                    <button className="s-product-card-img-btn1" onClick={() => addFavorite(item.id)}>{isFavorite(item.id) ? <FolderHeart size={20} className="s-heart-active" /> : <Heart size={20} />}</button>
                                    <Link to={`/products/${item.id}`}><img
                                        src={item.image}
                                        alt={item.name}
                                    /></Link>
                                    <p className="s-product-card-img-btn2">
                                        <Star size={14} />
                                        {item.rating}
                                    </p>
                                </div>

                                <Link to={`/products/${item.id}`} className="s-product-card-content">
                                    <h1>{item.name}</h1>
                                    <h2>
                                        {item.price}
                                        <span>{item.oldPrice}</span>
                                    </h2>
                                    <p>{item.category}</p>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section >
        </div >
    );
}

export default ProductCard;
