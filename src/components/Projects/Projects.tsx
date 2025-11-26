"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import styles from "./Projects.module.css";

const projects = [
    {
        title: "AI Image Generator",
        description: "A full-stack application that uses Stable Diffusion to generate images from text prompts. Built with Next.js and Python.",
        tags: ["Next.js", "Python", "FastAPI", "PyTorch"],
        links: { demo: "#", github: "#" }
    },
    {
        title: "E-commerce Dashboard",
        description: "Real-time analytics dashboard for e-commerce platforms featuring data visualization and inventory management.",
        tags: ["React", "D3.js", "Node.js", "MongoDB"],
        links: { demo: "#", github: "#" }
    },
    {
        title: "Smart Home Controller",
        description: "IoT interface for controlling smart home devices with voice commands and automated routines.",
        tags: ["React Native", "Firebase", "IoT"],
        links: { demo: "#", github: "#" }
    }
];

export default function Projects() {
    return (
        <section id="projects" className={styles.projects}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.title}
                >
                    Featured Projects
                </motion.h2>

                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className={`glass-card ${styles.card}`}
                        >
                            <div className={styles.cardContent}>
                                <h3 className={styles.projectTitle}>{project.title}</h3>
                                <p className={styles.description}>{project.description}</p>
                                <div className={styles.tags}>
                                    {project.tags.map(tag => (
                                        <span key={tag} className={styles.tag}>{tag}</span>
                                    ))}
                                </div>
                                <div className={styles.links}>
                                    <a href={project.links.github} className={styles.link} target="_blank" rel="noopener noreferrer">
                                        <Github size={20} />
                                        <span>Code</span>
                                    </a>
                                    <a href={project.links.demo} className={styles.link} target="_blank" rel="noopener noreferrer">
                                        <ExternalLink size={20} />
                                        <span>Live Demo</span>
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
