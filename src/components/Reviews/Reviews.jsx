import { Star } from "lucide-react";
import { reviewItem } from "../../data/reviewsData";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import "./Reviews.css"

function Reviews() {
    const navigate = useNavigate();

    return (
        <section className="s-reviews">
            <div className="s-reviews-container">

                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.8,
                        ease: "easeOut",
                    }}
                    className="s-reviews-title s-container-header">
                    <div className="left">
                        <h1>Reviews</h1>
                        <p>Real stories from our happy customers.</p>
                    </div>
                    <div className="right">
                        <button onClick={() => navigate("products")} className="s-dark-btn">Shop Now</button>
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
                    className="s-reviews-bottom-content">
                    {reviewItem.map((item) => (
                        <div className="s-reviews-bottom-card" key={item.id}>

                            <div className="s-reivews-bottom-card-right">
                                <div className="s-reivews-bottom-card-right-image">
                                    <img
                                        src={item.image}
                                        alt={item.username}
                                    />
                                </div>
                            </div>

                            <div className="s-reivews-bottom-card-left">
                                <div className="s-reviews-bottom-rating">
                                    <div className="s-reviews-bottom-rating-icons">

                                        {[...Array(5)].map((_, index) => (
                                            <Star size={14} strokeWidth={1} key={index} id="s-star-rating" />
                                        ))}
                                    </div>
                                </div>

                                <div className="s-review-bottom-review-text">
                                    <p>{item.review}</p>
                                </div>

                                <div className="s-review-bottom-review-username">
                                    <p>
                                        {item.username}
                                        <span>{item.date}</span>
                                    </p>
                                </div>

                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

export default Reviews;
