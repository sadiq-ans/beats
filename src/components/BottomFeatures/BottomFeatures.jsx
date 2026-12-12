import { motion } from "motion/react";
import "./BottomFeatures.css"

const bottomFeaturesItem = [
    {
        id: 1,
        title: "Minimal Design",
        description: "Simplify your tech with our sleek, modern gadgets.",
        icon: (
            <svg id="s-bottom-features-icon01" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
                <path d="M150,0H0V150H0A75,75,0,0,0,75,75v75h0a75,75,0,0,0,75-75H75A75,75,0,0,0,150,0ZM0,75A75,75,0,0,0,75,0V75Z" />
            </svg>
        )
    },
    {
        id: 2,
        title: "Free Shipping",
        description: "Enjoy cost-free delivery right to your doorstep.",
        icon: (
            <svg id="s-bottom-features-icon02" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
                <path d="M0,0H150A75,75,0,0,1,75,75h0A75,75,0,0,1,0,0Z" />
                <path d="M75,75h0a75,75,0,0,1,75,75H0A75,75,0,0,1,75,75Z" />
            </svg>
        )
    },
    {
        id: 3,
        title: "Delivered Quarterly",
        description: "Get the latest tech updates four times a year.",
        icon: (
            <svg id="s-bottom-features-icon03" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
                <path d="M71.22,74.9V0H0A74.77,74.77,0,0,0,22,53,74.72,74.72,0,0,0,71.22,74.9Z" />
                <path d="M112.5,75H150A75,75,0,0,0,78.78.1V75H112.5A37.5,37.5,0,0,0,75,112.5,37.5,37.5,0,0,0,37.5,75h0A37.5,37.5,0,0,0,0,112.5H0A37.5,37.5,0,0,0,37.5,150h0A37.5,37.5,0,0,0,75,112.5,37.5,37.5,0,0,0,112.5,150h0A37.5,37.5,0,0,0,150,112.5h0A37.5,37.5,0,0,0,112.5,75Z" />
            </svg>
        )
    },
    {
        id: 4,
        title: "Free Returns",
        description: "Shop with confidence knowing returns are easy and free.",
        icon: (
            <svg id="s-bottom-features-icon04" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
                <rect x="37.5" width="75" height="75" rx="37.5" />
                <path d="M75,75H0a75,75,0,0,0,75,75h0a75,75,0,0,0,75-75H75Z" />
            </svg>
        )
    }
];

function BottomFeatures() {
    return (
        <section className="s-bottom-features">
            <div className="s-bottom-features-container">

                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.8,
                        ease: "easeOut",
                    }}
                    className="s-bottom-features-content">
                    {bottomFeaturesItem.map((item) => (
                        <div
                            className="s-bottom-features-card"
                            key={item.id}
                        >
                            <div className="s-bottom-features-card-icon">
                                {item.icon}
                            </div>

                            <h2>{item.title}</h2>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}

export default BottomFeatures;
