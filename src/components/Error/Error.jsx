import { ArrowLeft } from "lucide-react"
import "./Error.css"
import { useNavigate } from "react-router-dom"
function Error() {
    const navigate = useNavigate();

    return (
        <div>
            <section className="s-error">
                <div className="s-error-container">
                    <div className="s-404">404</div>
                    <h1>Oops, Page Not Found</h1>
                    <p>It looks like the page you were looking for has either been removed or never existed in the first place. Perhaps searching can help.</p>
                    <button onClick={() => navigate("/")} className="s-dark-btn"><span><ArrowLeft /></span>Go back home </button>
                </div>
            </section>
        </div>
    )
}

export default Error
