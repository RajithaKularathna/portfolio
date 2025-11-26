"use client";

import { motion } from "framer-motion";
import styles from "./Skills.module.css";

const skills = [
    { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
    { category: "Backend", items: ["Node.js", "Express", "Python", "PostgreSQL", "MongoDB"] },
    { category: "Machine Learning", items: ["TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "OpenCV"] },
    { category: "Tools", items: ["Git", "Docker", "AWS", "Figma", "VS Code"] },
];

export default function Skills() {
    return (
        <section id="skills" className={styles.skills}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.title}
                >
                    Technical Skills
                </motion.h2>

                <div className={styles.grid}>
                    {skills.map((category, index) => (
                        <motion.div
                            key={category.category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className={`glass-card ${styles.card}`}
                        >
                            <h3 className={styles.categoryTitle}>{category.category}</h3>
                            <div className={styles.tags}>
                                {category.items.map((item) => (
                                    <span key={item} className={styles.tag}>{item}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
