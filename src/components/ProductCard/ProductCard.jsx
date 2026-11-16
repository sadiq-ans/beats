import { Heart } from "lucide-react"
import { productItem } from "../../data/productCardData";
import { Link, useNavigate } from "react-router-dom";
import "./ProductCard.css"

function ProductCard() {
    const navigate = useNavigate();

    return (
        <div>
            <section className="s-product">
                <div className="s-product-container">

                    <div className="s-container-header">
                        <div className="left">
                            <h1>New In</h1>
                            <p>Featuring the latest & most innovative tech products.</p>
                        </div>

                        <div className="right">
                            <button onClick={() => navigate("products")} className="s-dark-btn">Shop new in</button>
                        </div>
                    </div>

                    <div className="s-product-list">

                        {productItem.map((item) => (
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
    );
}

export default ProductCard;
