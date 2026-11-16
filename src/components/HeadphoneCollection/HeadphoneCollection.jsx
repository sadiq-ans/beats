import { Heart } from "lucide-react"
import { headphoneProductItem } from "../../data/headphoneCollectionsData";
import { Link, useNavigate } from "react-router-dom";
import "./HeadphoneCollection.css"

function HeadphoneCollection() {
    const navigate = useNavigate();

    return (
        <section className="s-headphone-collection">
            <div className="s-headphone-collection-container">
                <div className="s-headphone-collection-list">
                    <div className="s-headphone-collection-left">
                        <img
                            src="https://i.pinimg.com/1200x/29/04/76/290476f54d8d02358fb671e6e1a4b188.jpg"
                            alt="img"
                        />
                    </div>

                    <div className="s-headphone-collection-right">
                        <div className="s-headphone-collection-top">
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
                        </div>

                        <div className="s-headphone-collection-bottom">
                            <div className="s-headphone-collection-product-list">
                                {headphoneProductItem.map((item) => (
                                    <Link
                                        className="s-headphone-collection-product-list-card"
                                        key={item.id}
                                        to={`/products/${item.id}`}
                                    >
                                        <div className="s-headphone-collection-product-list-card-img">
                                            <button><Heart size={20} /></button>
                                            <img src={item.image} alt={item.name} />
                                        </div>

                                        <div className="s-headphone-collection-product-list-card-content">
                                            <h1>{item.name}</h1>
                                            <h2>
                                                {item.price} <span>{item.oldPrice}</span>
                                            </h2>
                                            <p>{item.category}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeadphoneCollection;
