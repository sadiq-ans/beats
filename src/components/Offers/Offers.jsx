
import { MoveRight } from "lucide-react"
import { offerItem } from "../../data/offerData";
import { Link } from "react-router-dom";
import "./Offers.css"

function Offers() {
    return (
        <section className="s-offers">
            <div className="s-offers-container">

                {offerItem.map((item) => (
                    <Link
                        to={"/collections"}
                        className={`s-offers-${item.id === 1 ? "left" : "right"}`}
                        key={item.id}
                    >
                        <div className="s-offer-img">
                            <img src={item.image} alt={item.title} />
                        </div>

                        <div className="s-offer-content">
                            <h1>{item.title}</h1>

                            <button href={item.link}>
                                <span>{item.button}</span>

                                <div className="s-offer-btn-icon">
                                    <MoveRight />
                                </div>
                            </button>
                        </div>
                    </Link>
                ))}

            </div>
        </section>
    );
}

export default Offers;
