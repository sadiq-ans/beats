import { AudioLines } from "lucide-react"
import { Link } from "react-router-dom";
import { linkItems } from "../../data/footerData";
import { useState } from "react";
import "./Footer.css"

import {
    FaFacebookF,
    FaInstagram,
    FaPinterestP,
    FaLinkedinIn,
    FaYoutube
} from "react-icons/fa";

const socialLinks = [
    {
        name: "Facebook",
        icon: <FaFacebookF />,
        url: "https://facebook.com"
    },
    {
        name: "Instagram",
        icon: <FaInstagram />,
        url: "https://instagram.com"
    },
    {
        name: "Pinterest",
        icon: <FaPinterestP />,
        url: "https://pinterest.com"
    },
    {
        name: "YouTube",
        icon: <FaYoutube />,
        url: "https://youtube.com"
    },
    {
        name: "LinkedIn",
        icon: <FaLinkedinIn />,
        url: "https://linkedin.com"
    }
];

const Footer = () => {
    const [inputValue, setInputValue] = useState("");
    const handleNewsLetter = (e) => {
        e.preventDefault();

        if (!inputValue.trim()) {
            alert("Please add your mail...")
        } else {
            alert("Thanks for submitting.");
        }

        setInputValue("");
    }
    return (
        <>
            <footer className="s-footer">
                <div className="s-footer-container">

                    {/* Footer Top Content */}
                    <div className="s-footer-top-content">

                        {/* Brand Specification */}
                        <div className="s-footer-brand-specification">
                            <div className="s-footer-brand-specification-title">
                                <span><AudioLines /></span>
                                <h1>Beats</h1>
                            </div>

                            <div className="s-footer-brand-specification-description">
                                <p>Your brand's excellence, amplified through a theme with customizable settings and responsive design.</p>
                            </div>

                            <div className="s-footer-brand-social-links">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="box"
                                        aria-label={social.name}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Footer Links */}
                        <div className="s-footer-all-links">

                            {linkItems.map((item, index) => (
                                <div className="s-footer-link-card" key={index}>

                                    <div className="s-footer-link-card-title">
                                        <h2>{item.title}</h2>
                                    </div>

                                    <ul className="s-footer-link-card-linklist">
                                        {item.links.map((link) => (
                                            <li key={link.name}>
                                                <Link to={link.url}>
                                                    {link.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}

                        </div>

                        {/* Newsletter */}
                        <div className="s-footer-newsbox" id="s-footer-newsletter-contact">

                            <div className="s-footer-newsbox-content">
                                <h2>Join Our Newsletter</h2>
                                <p>Sign up to our newsletter & receive 10% off your first Barcelona order.</p>
                            </div>

                            <div className="s-footer-newsbox-form">
                                <form onSubmit={handleNewsLetter}>
                                    <input type="email" placeholder="E-mail" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
                                    <button className="s-light-btn">Subscribe</button>
                                    <div className="s-footer-newsbox-form-terms">
                                        <p>By subscribing you agree to the Terms of Service and Privacy Policy.</p>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Copyright */}
            <section className="s-footer-bottom">
                <div className="s-footer-bottom-container">
                    <p>© Copyright <Link to={"https://barcelona-airy.myshopify.com/"}>Beats </Link></p>

                    <div className="payment-methods">
                        <div className="box">
                            <img src="https://mamaearth.in/cdn/shopifycloud/storefront/assets/payment_icons/visa-b614b878.svg" />
                        </div>

                        <div className="box">
                            <img src="https://mamaearth.in/cdn/shopifycloud/storefront/assets/payment_icons/master-f5a74105.svg" />
                        </div>

                        <div className="box">
                            <img src="https://mamaearth.in/cdn/shopifycloud/storefront/assets/payment_icons/american_express-2bdbf0e2.svg" />
                        </div>

                        <div className="box">
                            <img src="https://mamaearth.in/cdn/shopifycloud/storefront/assets/payment_icons/rupay-866b7e37.svg" />
                        </div>

                        <div className="box">
                            <img src="https://mamaearth.in/cdn/shopifycloud/storefront/assets/payment_icons/paytm-c8147fd8.svg" />
                        </div>

                        <div className="box">
                            <img src="https://mamaearth.in/cdn/shopifycloud/storefront/assets/payment_icons/google_pay-34c30515.svg" />
                        </div>

                        <div className="box">
                            <img src="https://mamaearth.in/cdn/shopifycloud/storefront/assets/payment_icons/freecharge-e030814b.svg" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Footer;
