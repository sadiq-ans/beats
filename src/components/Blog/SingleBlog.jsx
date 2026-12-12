import { useNavigate, useParams } from "react-router-dom"
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import { blogItem } from "../../data/blogData";
import { FileQuestionMark } from "lucide-react";
import { motion } from "motion/react";

function SingleBlog() {
    const navigate = useNavigate();
    const { id } = useParams();

    const blog = blogItem.find((item) => item.id === Number(id));

    if (!blog) {
        return (
            <section>
                <div className="s-error-title-message"><span className="s-error-title-message-icon"><FileQuestionMark size={30} strokeWidth={1.8} /></span><h1>Blog Not Found!</h1></div>
            </section>)
    }

    return (
        <div>
            <div className="s-breadcrumb">
                <Breadcrumb items={[
                    { label: "Home", onClick: () => navigate("/") },
                    { label: "Blogs", onClick: () => navigate("/blogs") },
                    { label: blog.title },
                ]} />
            </div>

            <section>
                <div className="s-single-blog">
                    <div className="s-single-blog-container">
                        <motion.div
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.8,
                                ease: "easeOut",
                            }}
                            className="top">
                            <span>{blog.category}</span>
                            <h1>{blog.title}</h1>
                            <p>by - {blog.author}</p>

                            <div className="s-single-blog-image">
                                <img src={blog.image} alt={blog.title} />
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.8,
                                ease: "easeOut",
                            }}
                            className="bottom-content">
                            <strong>Introduction</strong>
                            <p>
                                Technology is evolving rapidly, and new gadgets are making everyday life easier and smarter. In this article, we explore the latest features, specifications, performance, and important things to know about gadget.
                            </p>

                            <strong>Design and Build Quality</strong>
                            <p>
                                The design of a gadget plays an important role in its overall experience. Build quality, materials, portability, and comfort are some of the key factors to consider.
                            </p>

                            <strong>Key Features</strong>
                            <div>
                                <p>- Modern and attractive design</p>
                                <p>- User-friendly interface</p>
                                <p>- Advanced technology</p>
                                <p>- Reliable performance</p>
                                <p>- Smart connectivity options</p>
                                <p>- Improved user experience</p>
                            </div>

                            <strong>Specifications</strong>
                            <p>
                                Explore the important specifications and technical details of this device, including its hardware, software, connectivity, and other features.
                            </p>

                            <strong>Performance and User Experience</strong>
                            <p>
                                Performance is one of the most important factors when choosing a gadget. Users should consider speed, reliability, usability, battery efficiency, and overall experience.
                            </p>

                            <strong>Pros and Cons</strong>
                            <strong>Pros</strong>
                            <div>
                                <p>- Modern features</p>
                                <p>- Easy to use</p>
                                <p>- Attractive design</p>
                                <p>- Good everyday usability</p>
                            </div>

                            <strong>Cons</strong>
                            <div>
                                <p>- Features may vary by model</p>
                                <p>- Pricing may not suit every budget</p>
                                <p>- Availability may vary by region</p>
                            </div>

                            <strong>Price and Availability</strong>
                            <p>
                                The price and availability of Gadget may vary depending on the seller, configuration, and location. Check authorized retailers for the latest information.
                            </p>

                            <strong>Final Verdict</strong>
                            <p>
                                Gadget offers an interesting combination of design, features, and technology. Before purchasing, compare its specifications, pricing, and features with other available options to make an informed decision.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default SingleBlog
