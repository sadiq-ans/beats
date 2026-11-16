import { Heart } from "lucide-react"
import { productItems } from "../../data/productListsData";
import { Link } from "react-router-dom";
import "./ProductsList.css"

function ProductsList() {
    return (
        <div>
            <section className="s-product s-product-section">
                <div className="s-product-container">
                    <div className="s-container-header">
                        <div className="left">
                            <h1>24 Products</h1>
                        </div>

                        <div className="right">
                            <p>Sort By:</p>
                            <select>
                                <option value="">A-Z</option>
                                <option value="">Z-A</option>
                                <option value="">Price, low to high</option>
                                <option value="">Price, high to low</option>
                                <option value="">Date, Old to new</option>
                                <option value="">Date, New to Old</option>
                            </select>
                        </div>
                    </div>
                    <div className="s-product-list-grid">

                        {productItems.map((item) => (
                            <Link
                                className="s-product-card"
                                key={item.id}
                                to={`/products/${item.id}`}
                            >
                                <div className="s-product-card-img s-product-card-img-grid">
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

export default ProductsList;
