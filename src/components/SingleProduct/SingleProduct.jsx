
import { useNavigate, useParams } from "react-router-dom";
import { productItem } from "../../data/productCardData";
import { headphoneProductItem } from "../../data/headphoneCollectionsData";
import { productItems } from "../../data/productListsData";
import { bestItem } from "../../data/bestSellingData";
import { productData } from "../../data/productsData";
import { ShoppingCartPlus, Star, TicketPercent } from "lucide-react"
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import "./SingleProduct.css"

function SingleProduct() {
    const navigate = useNavigate();
    const { id } = useParams();

    const allProducts = [...productItem, ...headphoneProductItem, ...productItems, ...bestItem, ...productData];

    const product = allProducts.find(
        (item) => item.id === Number(id)
    );

    if (!product) {
        return (
            <section>
                <h1 className="s-error-product-message">Product Not Found!</h1>
            </section>)
    }

    return (
        <div>
            <div className="s-breadcrumb">
                <Breadcrumb items={[
                    { label: "Home", onClick: () => navigate("/") },
                    { label: "Products" },
                    { label: product.name },
                ]} />
            </div>
            <section className="s-single-product">
                <div className="s-single-product-container">
                    <div className="left">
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
                    </div>
                    <div className="right">
                        <div className="s-single-product-header">
                            <p>{product.category}</p>
                            <h1>{product.name}</h1>
                            <h2>
                                {product.price}
                                <span>{product.oldPrice}</span>
                            </h2>

                            <div className="s-single-product-rating">
                                <span><Star size={20} /></span>
                                4.2 (190 reviews)
                            </div>

                            <div className="s-single-product-stock">12 in Stock</div>
                            <div className="s-single-product-offer">
                                <span><TicketPercent size={20} strokeWidth={1.5} /></span>
                                20% Off</div>

                            <div className="s-single-product-cta">
                                <button className="s-dark-btn">Buy it Now</button>
                                <button className="s-dark-btn-outlined">
                                    <span><ShoppingCartPlus /></span>
                                    Add to Cart</button>
                            </div>

                            <div className="s-single-product-description-content">
                                Experience exceptional sound quality with {product.name}. Designed for comfort, style, and performance, this product delivers rich audio, crystal-clear details, and an immersive listening experience. Whether you're enjoying music, watching movies, gaming, or taking calls, {product.name} offers reliable performance and outstanding sound wherever you go. Perfect for everyday use, combining modern design with powerful audio technology.
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div >
    );
}

export default SingleProduct;
