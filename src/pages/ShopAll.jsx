import AnnouncementBar from "../components/AnnouncementBar/AnnouncementBar"
import BestSeller from "../components/BestSeller/BestSeller"
import Blog from "../components/Blog/Blog"
import BottomFeatures from "../components/BottomFeatures/BottomFeatures"
import Breadcrumb from "../components/Breadcrumb/Breadcrumb"
import Faq from "../components/Faq/Faq"
import Footer from "../components/Footer/Footer"
import Header from "../components/Header/Header"
import ProductsList from "../components/ProductsList/ProductsList"
import Reviews from "../components/Reviews/Reviews"

import { useNavigate } from "react-router-dom"

function ShopAll() {
    const navigate = useNavigate();

    return (
        <>
            <AnnouncementBar />
            <Header />
            <Breadcrumb
                items={[
                    { label: "Home", onClick: () => navigate("/") },
                    { label: "Products" }
                ]}
            />
            <ProductsList />
            <Reviews />
            <BestSeller />
            <Blog />
            <Faq />
            <BottomFeatures />
            <Footer />
        </>
    )
}

export default ShopAll