
import { useNavigate, useParams } from "react-router-dom";
import { productItem } from "../../data/productCardData";
import { headphoneProductItem } from "../../data/headphoneCollectionsData";
import { productItems } from "../../data/productListsData";
import { bestItem } from "../../data/bestSellingData";
import { productData } from "../../data/productsData";
import { FolderHeart, Star, TicketPercent, Heart, Gem, Plus, Minus, FileQuestionMark } from "lucide-react"
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import "./SingleProduct.css"
import { useContext, useState } from "react";
import { FavoriteContext } from "../../context/FavoriteContext";
import { motion } from "motion/react";

function SingleProduct() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [cartCount, setCartCount] = useState(1);

    const allProducts = [...productItem, ...headphoneProductItem, ...productItems, ...bestItem, ...productData];
    const { addFavorite, isFavorite } = useContext(FavoriteContext);

    const product = allProducts.find(
        (item) => item.id === Number(id)
    );

    if (!product) {
        return (
            <section>
                <div className="s-error-title-message"><span className="s-error-title-message-icon"><FileQuestionMark size={30} strokeWidth={1.8} /></span><h1>Product Not Found!</h1></div>
            </section>)
    }

    return (
        <div>
            <div className="s-breadcrumb">
                <Breadcrumb items={[
                    { label: "Home", onClick: () => navigate("/") },
                    { label: "Products", onClick: () => navigate("/products") },
                    { label: product.name },
                ]} />
            </div>
            <section className="s-single-product">
                <div className="s-single-product-container">
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                        }}
                        className="left">
                        <div className="s-product-image-list">
                            {Object.values(product.listImages).map((image, index) => (
                                <img
                                    key={index}
                                    src={image}
                                    alt={product.name}
                                />
                            ))}
                        </div>
                        <div className="s-single-product-image">
                            <img
                                src={product.image}
                                alt={product.name}
                            />
                        </div>
                    </motion.div>
                    <div className="right">
                        <motion.div
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.8,
                                ease: "easeOut",
                            }}
                            className="s-single-product-header">
                            <p>{product.category}</p>
                            <h1>{product.name}</h1>
                            <h2>
                                {product.price}
                                <span>{product.oldPrice}</span>
                            </h2>

                            <div className="s-single-product-rating">
                                <span><Star size={16} strokeWidth={2} /></span>
                                {product.rating} ({product.reviews} Ratings)
                            </div>

                            {product.variant1 ? (
                                <div className="s-product-variants">
                                    <button className="s-single-product-variant" style={{ backgroundColor: product.variant1 ? product.variant1 : "", outlineColor: product.variant1 ? product.variant1 : "" }}></button>

                                    {product.variant2 ? (
                                        <button className="s-single-product-variant" style={{ backgroundColor: product.variant2 ? product.variant2 : "", outlineColor: product.variant2 ? product.variant2 : "" }}></button>
                                    ) : null}

                                    {product.variant3 ? (
                                        <button className="s-single-product-variant" style={{ backgroundColor: product.variant3 ? product.variant3 : "", outlineColor: product.variant3 ? product.variant3 : "" }}></button>
                                    ) : null}
                                </div>
                            ) : null}

                            <div className="s-single-product-offer">
                                <span><TicketPercent size={16} strokeWidth={1.5} /></span>
                                Use Coupon
                            </div>
                            <div className="s-single-product-offer">
                                <span><Gem size={16} strokeWidth={1.5} /></span>
                                20% Off
                            </div>

                            <div className="s-product-counter">
                                <button onClick={() => setCartCount(cartCount == 1 ? 1 : cartCount - 1)}><Minus size={16} /></button>
                                <button>{cartCount}</button>
                                <button onClick={() => setCartCount(cartCount + 1)}><Plus size={16} /></button>
                            </div>

                            <div className="s-single-product-cta">
                                <button className="s-accent-btn">Buy it Now</button>
                                <button onClick={() => addFavorite(product.id)} className={`${isFavorite(product.id) ? 's-dark-btn-outlined s-dark-btn-outlined-active' : 's-dark-btn-outlined'}`}>
                                    <span>{isFavorite(product.id) ? <FolderHeart size={20} /> : <Heart size={20} />}</span>
                                    {isFavorite(product.id) ? "Wishlisted" : "Wishlist"}</button>
                            </div>

                            <div className="s-single-product-description-content">
                                Experience exceptional sound quality with {product.name}. Designed for comfort, style, and performance, this product delivers rich audio, crystal-clear details, and an immersive listening experience. Whether you're enjoying music, watching movies, gaming, or taking calls, {product.name} offers reliable performance and outstanding sound wherever you go. Perfect for everyday use, combining modern design with powerful audio technology.
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div >
    );
}

export default SingleProduct;
