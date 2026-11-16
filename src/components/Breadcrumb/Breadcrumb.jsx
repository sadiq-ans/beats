
import { ChevronRight } from "lucide-react";
import "./Breadcrumb.css"

function Breadcrumb({ items = [] }) {
    return (
        <section className="s-breadcrumb">
            <div className="s-breadcrumb-container">
                {items.map((item, index) => (
                    <div
                        className="s-breadcrumb-item"
                        key={index}
                    >
                        <button
                            onClick={item.onClick}
                            disabled={index === items.length - 1}
                        >
                            {item.label}

                            {index !== items.length - 1 && (
                                <span>
                                    <ChevronRight size={16} />
                                </span>
                            )}
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Breadcrumb;
