"use client";

import { motion } from "framer-motion";
import styles from "./About.module.css";

export default function About() {
    return (
        <section id="about" className={styles.about}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className={`glass-card ${styles.card}`}
                >
                    <h2 className={styles.title}>About Me</h2>
                    <div className={styles.content}>
                        <div className={styles.text}>
                            <p>
                                I am a passionate <span className="gradient-text">Web Developer</span> and <span className="gradient-text">Machine Learning Developer</span> based in Sri Lanka.
                                I specialize in building high-performance web applications and integrating intelligent systems to solve real-world problems.
                            </p>
                            <p>
                                With a strong foundation in both frontend and backend technologies, coupled with expertise in data science and ML algorithms,
                                I bridge the gap between intuitive user interfaces and powerful data-driven logic.
                            </p>
                        </div>
                        <div className={styles.stats}>
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>2+</span>
                                <span className={styles.statLabel}>Years Experience</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>10+</span>
                                <span className={styles.statLabel}>Projects Completed</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
