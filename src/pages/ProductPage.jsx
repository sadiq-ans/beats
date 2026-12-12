import AnnouncementBar from "../components/AnnouncementBar/AnnouncementBar"
import Header from "../components/Header/Header"
import BestSeller from "../components/BestSeller/BestSeller"
import Reviews from "../components/Reviews/Reviews"
import Blog from "../components/Blog/Blog"
import Faq from "../components/Faq/Faq"
import BottomFeatures from "../components/BottomFeatures/BottomFeatures"
import Footer from "../components/Footer/Footer"
import SingleProduct from "../components/SingleProduct/SingleProduct"

function ProductPage() {

    return (
        <>
            <AnnouncementBar />
            <Header />
            <SingleProduct />
            <Reviews />
            <BestSeller />
            <Blog />
            <Faq />
            <BottomFeatures />
            <Footer />
        </>
    )
}

export default ProductPage