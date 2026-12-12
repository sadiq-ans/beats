import AnnouncementBar from "../components/AnnouncementBar/AnnouncementBar"
import Header from "../components/Header/Header"
import BestSeller from "../components/BestSeller/BestSeller"
import Reviews from "../components/Reviews/Reviews"
import Faq from "../components/Faq/Faq"
import BottomFeatures from "../components/BottomFeatures/BottomFeatures"
import Footer from "../components/Footer/Footer"
import SingleBlog from "../components/Blog/SingleBlog"

function BlogPage() {

    return (
        <>
            <AnnouncementBar />
            <Header />
            <SingleBlog />
            <Reviews />
            <BestSeller />
            <Faq />
            <BottomFeatures />
            <Footer />
        </>
    )
}

export default BlogPage