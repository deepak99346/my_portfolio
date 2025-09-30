import React from "react";
import { motion } from "framer-motion";
import "./Home.css";

function Home() {
  return (
    <section className="home-container">
      <div className="home-content">
        {/* Left side - Profile Image */}
        <motion.div
          className="home-left"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.img
            src="/profile.jpg"
            alt="Profile"
            className="profile-img"
            whileHover={{ scale: 1.1, rotate: 2 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
        </motion.div>

        {/* Right side - Text Content */}
        <motion.div
          className="home-right"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="gradient-text">Hi, I’m Deepak Kumar</h1>
          <p className="home-description typing-effect">
            Computer Science Student | Web Developer | ML Enthusiast
          </p>
          <p className="home-about">
            Passionate about building web applications, learning new
            technologies, and exploring the world of machine learning. I love
            coding and creating projects that make a difference.
          </p>

          <motion.a
            href="#projects"
            className="cta-button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            View My Work 🚀
          </motion.a>
        </motion.div>
      </div>

      {/* Background layers */}
      <div className="gradient-bg"></div>
      <div className="particles"></div>
    </section>
  );
}

export default Home;
