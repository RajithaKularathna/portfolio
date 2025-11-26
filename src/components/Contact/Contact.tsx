"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";
import styles from "./Contact.module.css";

export default function Contact() {
    return (
        <section id="contact" className={styles.contact}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className={`glass-card ${styles.card}`}
                >
                    <h2 className={styles.title}>Get In Touch</h2>
                    <p className={styles.subtitle}>
                        Interested in working together? Feel free to reach out for collaborations or just a friendly hello.
                    </p>

                    <div className={styles.actions}>
                        <a href="mailto:rajitha@example.com" className={styles.primaryBtn}>
                            <Mail size={20} />
                            <span>Send Email</span>
                        </a>
                    </div>

                    <div className={styles.socials}>
                        <a href="#" className={styles.socialLink} aria-label="GitHub">
                            <Github size={24} />
                        </a>
                        <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                            <Linkedin size={24} />
                        </a>
                        <a href="#" className={styles.socialLink} aria-label="Twitter">
                            <Twitter size={24} />
                        </a>
                    </div>
                </motion.div>

                <footer className={styles.footer}>
                    <p>© {new Date().getFullYear()} Rajitha Kularathna. All rights reserved.</p>
                </footer>
            </div>
        </section>
    );
}
