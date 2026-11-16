import AnnouncementBar from "../components/AnnouncementBar/AnnouncementBar"
import Header from "../components/Header/Header"
import Error from "../components/Error/Error"
import Footer from "../components/Footer/Footer"
import BottomFeatures from "../components/BottomFeatures/BottomFeatures"
import Faq from "../components/Faq/Faq"

function Home() {

    return (
        <>
            <AnnouncementBar />
            <Header />
            <Error />
            <Faq />
            <BottomFeatures />
            <Footer />
        </>
    )
}

export default Home