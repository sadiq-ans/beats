import { FolderHeart, Heart, Star } from "lucide-react"
import { headphoneProductItem } from "../../data/headphoneCollectionsData";
import { Link, useNavigate } from "react-router-dom";
import "./HeadphoneCollection.css"
import { useContext } from "react";
import { FavoriteContext } from "../../context/FavoriteContext";
import { motion } from "motion/react";

function HeadphoneCollection() {
    const navigate = useNavigate();

    const { addFavorite, isFavorite } = useContext(FavoriteContext);

    return (
        <section className="s-headphone-collection">
            <div className="s-headphone-collection-container">
                <div className="s-headphone-collection-list">
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                        }}
                        className="s-headphone-collection-left">
                        <img
                            src="https://i.pinimg.com/1200x/29/04/76/290476f54d8d02358fb671e6e1a4b188.jpg"
                            alt="img"
                        />
                    </motion.div>

                    <div
                        className="s-headphone-collection-right">
                        <motion.div
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.8,
                                ease: "easeOut",
                            }}
                            className="s-headphone-collection-top">
                            <div className="s-headphone-collection-top-icon">
                                <svg
                                    id="s-2cir-icon"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 294.72 294.81"
                                >
                                    <path
                                        d="M150,2.66v146.1A147.35,147.35,0,0,0,2.64,2.6V297.34A147.35,147.35,0,0,0,150,151.18V297.4A147.37,147.37,0,1,0,150,2.66Z"
                                        transform="translate(-2.64 -2.6)"
                                    />
                                </svg>
                            </div>

                            <h1>Everyday Frontiers</h1>
                            <p>
                                Power up your day-to-day routine with our hand-picked
                                assortment of top-tier fitness tech gadgets.
                            </p>
                            <button onClick={() => navigate("/collections")} className="s-dark-btn">Shop Collection</button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.8,
                                ease: "easeOut",
                            }}
                            className="s-headphone-collection-bottom">
                            <div className="s-headphone-collection-product-list">
                                {headphoneProductItem.map((item) => (
                                    <div
                                        className="s-headphone-collection-product-list-card"
                                        key={item.id}
                                    >
                                        <div className="s-headphone-collection-product-list-card-img">
                                            <button className="s-product-card-img-btn1 s-product-collection-img-btn1" onClick={() => addFavorite(item.id)}>{isFavorite(item.id) ? <FolderHeart size={20} className="s-heart-active" /> : <Heart size={20} />}</button>
                                            <Link to={`/products/${item.id}`}><img src={item.image} alt={item.name} /></Link>
                                            <button className="s-product-card-img-btn2">
                                                <Star size={14} />
                                                {item.rating}
                                            </button>
                                        </div>

                                        <Link to={`/products/${item.id}`} className="s-headphone-collection-product-list-card-content">
                                            <h1>{item.name}</h1>
                                            <h2>
                                                {item.price} <span>{item.oldPrice}</span>
                                            </h2>
                                            <p>{item.category}</p>
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeadphoneCollection;
