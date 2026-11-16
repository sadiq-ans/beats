import { Heart } from "lucide-react";
import { bestItem } from "../../data/bestSellingData";
import { Link, useNavigate } from "react-router-dom";

function BestSeller() {
    const navigate = useNavigate();
    return (
        <div>
            <section className="s-product">
                <div className="s-product-container">

                    <div className="s-container-header">
                        <div className="left">
                            <h1>Best Selling items</h1>
                            <p>Highly rated products that have earned trust & loyalty.</p>
                        </div>

                        <div className="right">
                            <button onClick={() => navigate("/products")} className="s-dark-btn">Shop bestseller</button>
                        </div>
                    </div>

                    <div className="s-product-list">

                        {bestItem.map((item) => (
                            <Link
                                className="s-product-card"
                                key={item.id}
                                to={`/products/${item.id}`}
                            >
                                <div className="s-product-card-img">
                                    <button><Heart size={20} /></button>
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                    />
                                </div>

                                <div className="s-product-card-content">
                                    <h1>{item.name}</h1>
                                    <h2>
                                        {item.price}
                                        <span>{item.oldPrice}</span>
                                    </h2>
                                    <p>{item.category}</p>

                                </div>
                            </Link>
                        ))}

                    </div>
                </div>
            </section>
        </div>
    )
}

export default BestSeller
