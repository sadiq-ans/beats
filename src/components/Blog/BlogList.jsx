import { Link } from "react-router-dom"
import { blogItem } from "../../data/blogData"
import "./Blog.css"

function BlogList() {
    return (
        <div>
            <section className="s-collection s-collection-section" id="collection-section">
                <div className="s-collection-container">
                    <div className="s-container-header">
                        <div className="left">
                            <h1>{blogItem.length} Blogs</h1>
                        </div>
                    </div>

                    <div className="s-blog-list">
                        {blogItem.map((item) => (
                            <Link
                                className="s-blogs-bottom-card"
                                key={item.id}
                                to={`/blogs/${item.id}`}
                            >
                                <div className="s-blogs-bottom-card-top">

                                    <div className="s-blogs-bottom-card-top-image-label">
                                        <p>● {item.category}</p>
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
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default BlogList
