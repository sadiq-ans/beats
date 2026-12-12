import AnnouncementBar from "../components/AnnouncementBar/AnnouncementBar"
import BestSeller from "../components/BestSeller/BestSeller"
import BlogList from "../components/Blog/BlogList"
import BottomFeatures from "../components/BottomFeatures/BottomFeatures"
import Breadcrumb from "../components/Breadcrumb/Breadcrumb"
import Faq from "../components/Faq/Faq"
import Footer from "../components/Footer/Footer"
import Header from "../components/Header/Header"
import Reviews from "../components/Reviews/Reviews"

import { useNavigate } from "react-router-dom"

function AllBlog() {
    const navigate = useNavigate();

    return (
        <div>
            <AnnouncementBar />
            <Header />
            <Breadcrumb
                items={[
                    { label: "Home", onClick: () => navigate("/") },
                    { label: "Blogs" }
                ]}
            />
            <BlogList />
            <Reviews />
            <BestSeller />
            <Faq />
            <BottomFeatures />
            <Footer />
        </div>
    )
}

export default AllBlog
