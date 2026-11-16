import AnnouncementBar from "../components/AnnouncementBar/AnnouncementBar"
import BestSeller from "../components/BestSeller/BestSeller"
import Blog from "../components/Blog/Blog"
import BottomFeatures from "../components/BottomFeatures/BottomFeatures"
import Breadcrumb from "../components/Breadcrumb/Breadcrumb"
import CollectionsList from "../components/CollectionsList/CollectionsList"
import Faq from "../components/Faq/Faq"
import Footer from "../components/Footer/Footer"
import Header from "../components/Header/Header"
import Reviews from "../components/Reviews/Reviews"

import { useNavigate } from "react-router-dom"

function CollectionPage() {
    const navigate = useNavigate();

    return (
        <div>
            <AnnouncementBar />
            <Header />
            <Breadcrumb
                items={[
                    { label: "Home", onClick: () => navigate("/") },
                    { label: "Collection" }
                ]}
            />
            <CollectionsList />
            <BestSeller />
            <Reviews />
            <Blog />
            <Faq />
            <BottomFeatures />
            <Footer />
        </div>
    )
}

export default CollectionPage
