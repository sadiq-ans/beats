import { Moon, UserRound, Search, ShoppingBag, TextAlignStart, Heart, Languages, ChevronDown, AudioLines } from "lucide-react"
import { Link, useNavigate } from "react-router-dom";
import "./Header.css"
import { useContext, useState } from "react";
import { FavoriteContext } from "../../context/FavoriteContext";

const navLinks = [
    "Everyday frontiers",
    "Gaming Essentials",
    "Home harmony",
    "Collections",
    "Journal",
    "Features",
];

const dropdownLinks = ["Connected Home", "Headphones", "Earphones", "Speakers", "Digital Staples"];

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navigate = useNavigate();

    const { favorite } = useContext(FavoriteContext);
    return (
        <>
            <div className="sticky-header">

                { /* Header Navbar */}
                <section className="s-header">
                    <div className="s-header-container">

                        <div className="s-header-navbar-logo">
                            <button onClick={() => navigate("/")}>
                                <span><AudioLines /></span>
                                <h3>Beats</h3>
                            </button>
                        </div>

                        <div className="s-header-icons">

                            <button className="s-header-right-icon">
                                <Languages size={20} />
                                Eng
                            </button>

                            <button className="s-header-right-icon s-moon-icon">
                                <Moon size={20} />
                            </button>

                            <div className="s-header-searchbar">
                                <input type="text" placeholder="Search" />
                                <button className="s-header-right-icon">
                                    <Search size={20} />
                                </button>
                            </div>

                            <div className="s-header-heart-cart">
                                <span className="s-badge s-heart-badge">{favorite.length}</span>
                                <button className="s-header-right-icon">
                                    <Heart size={20} />
                                </button>
                            </div>

                            <button className="s-header-right-icon">
                                <ShoppingBag size={20} />
                            </button>

                            <button className="s-header-right-icon">
                                <UserRound size={20} />
                            </button>

                            <button onClick={() => setIsOpen(!isOpen)} className="s-navbar-menu-icon">
                                <TextAlignStart size={20} />
                            </button>

                        </div>
                    </div>
                </section>

                {/* Navbar Menu */}
                <section className="s-navbar-menu">
                    <div className="s-navbar-menu-container">
                        <div className="s-navbar-menu-links">

                            {/* Dropdown */}
                            <div className="s-navbar-dropdown">
                                <Link to='/products' className="s-dropdown-btn s-link-hvr-1">
                                    <span>Shop All</span>

                                    <ChevronDown size={20} />
                                </Link>

                                <div className="s-dropdown-content">
                                    {dropdownLinks.map((link, index) => (
                                        <Link to="/" key={index} className="s-dropdown-links">
                                            {link}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Navigation Links */}
                            <div className="s-navbar-single-link">
                                {navLinks.map((link, index) => (
                                    <Link
                                        to="/"
                                        className="s-link-hvr-1"
                                        key={index}
                                    >
                                        {link}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="s-collapse-navbar-menu" style={{ display: !isOpen ? "none" : "flex" }}>
                    <div className="s-collapse-navbar-menu-container">
                        <div className="s-navbar-collapse-menu-links">


                            {/* Dropdown */}
                            <div className="s-collapse-dropdown">
                                <Link to='/products' className="s-collapse-dropdownbtn s-link-hvr-1">
                                    <span>Shop All</span>

                                    <ChevronDown size={20} />
                                </Link>

                                <div className="s-collapse-dropdown-content">
                                    {dropdownLinks.map((link, index) => (
                                        <Link to="/" key={index} className="s-collapse-dropdown-links">
                                            {link}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Navigation Links */}
                            <div className="s-collapse-navbar-single-link">
                                {navLinks.map((link, index) => (
                                    <Link
                                        to="/"
                                        className="s-link-hvr-1"
                                        key={index}
                                    >
                                        {link}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}

export default Header
