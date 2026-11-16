import { useState } from "react";
import { Plus, Headset } from "lucide-react";
import { faqItem } from "../../data/faqData";
import { useNavigate } from "react-router-dom";
import "./Faq.css"

function Faq() {
    const [activeFaq, setActiveFaq] = useState(null);
    const navigate = useNavigate();

    return (
        <section className="s-faq">
            <div className="s-faq-container">
                <div className="s-faq-top">
                    <h1>FAQ</h1>
                </div>

                <div className="s-faq-bottom">

                    <div className="s-faq-bottom-left">
                        {faqItem.map((item) => (
                            <div
                                className="s-faq-bottom-left-card"
                                key={item.id}
                                onClick={() =>
                                    setActiveFaq(activeFaq === item.id ? null : item.id)
                                }
                            >
                                <div className="s-faq-bottom-left-card-question">
                                    <h2>{item.question}</h2>

                                    {activeFaq === item.id && (
                                        <p>{item.answer}</p>
                                    )}
                                </div>

                                <div className="s-faq-bottom-left-card-icon">
                                    <Plus
                                        size={20}
                                        style={{
                                            transform: activeFaq === item.id ? "rotate(45deg)" : "rotate(0deg)",
                                            transition: "transform 0.3s ease-in-out"
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="s-faq-bottom-right">
                        <div className="s-faq-bottom-right-content">
                            <div className="s-faq-bottom-right-content-title">
                                <h2>Still Looking For an Answer?</h2>
                            </div>

                            <div className="s-faq-bottom-right-content-description">
                                <p>
                                    Shoot our team an email and we’ll get back to you ASAP
                                    (definitely within 24 hours).
                                </p>
                            </div>

                            <div className="s-faq-bottom-right-content-btn">
                                <button onClick={() => navigate("/")} className="s-dark-btn">
                                    <span><Headset size={20} /></span>
                                    Contact us</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Faq;
