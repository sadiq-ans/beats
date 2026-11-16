import { useNavigate } from "react-router-dom";
import { blogItem } from "../../data/blogData";
import "./Blog.css"

function Blog() {
    const navigate = useNavigate();

    return (
        <div>
            <section className="s-blogs">
                <div className="s-blogs-container">

                    <div className="s-container-header">
                        <div className="left">
                            <h1>Latest Articles</h1>
                            <p>Explore the latest products & trending collections.</p>
                        </div>

                        <div className="right">
                            <button onClick={() => navigate("/products")} className="s-dark-btn">Explore Now</button>
                        </div>
                    </div>

                    <div className="s-blogs-bottom-content">

                        {blogItem.map((item) => (
                            <div
                                className="s-blogs-bottom-card"
                                key={item.id}
                            >
                                <div className="s-blogs-bottom-card-top">

                                    <div className="s-blogs-bottom-card-top-image-label">
                                        <p>{item.category}</p>
                                    </div>

                                    <div className="s-blogs-bottom-card-top-image">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                        />
                                    </div>

                                </div>

                                <div className="s-blogs-bottom-card-bottom">
                                    <h1>{item.title}</h1>

                                    <div className="s-blogs-bottom-card-bottom-author">
                                        <div className="s-blogs-bottom-card-bottom-author-image">
                                            <img
                                                src={item.authorImage}
                                                alt={item.author}
                                            />
                                        </div>

                                        <p> {item.author} <span>{item.date}</span> </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Blog;
