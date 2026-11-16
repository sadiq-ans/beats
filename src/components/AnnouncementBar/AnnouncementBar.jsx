import { ChevronRight, ChevronLeft, MoveRight } from "lucide-react";
import "./AnnouncementBar.css";
import { useNavigate } from "react-router-dom";

const AnnouncementBar = () => {
    const navigate = useNavigate();
    return (
        <>
            { /* Announcement Bar */}
            <section className="s-announcement-bar">
                <div className="s-announcement-bar-container">
                    <button className="s-announcement-bar-left s-announcement-bar-btn">
                        <ChevronLeft size={20} />
                    </button>

                    <div className="s-announcement-bar-center">
                        <p>Enjoy free shipping on all orders this week!</p>
                        <button onClick={() => navigate("/products")} className="s-announcement-bar-btn s-btn-group">
                            Shop Now
                            <span><MoveRight size={20} /></span>
                        </button>
                    </div>

                    <button className="s-announcement-bar-right s-announcement-bar-btn">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </section>
        </>
    )
}

export default AnnouncementBar
