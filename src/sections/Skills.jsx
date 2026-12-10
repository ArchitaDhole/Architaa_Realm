
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Code2,
  Monitor,
  Server,
  Palette,
  Eye,
  Wrench,
  Sparkles
} from "lucide-react";

import "./Skills.css";

const categories = [
  {
    name: "Frontend",
    icon: Monitor,
    description: "Building responsive websites, user interfaces and mobile experiences.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Vite",
      "React Native",
      "Expo"
    ]
  },
  {
    name: "Programming",
    icon: Code2,
    description: "Using programming languages to develop applications and solve problems.",
    skills: [
      "Python",
      "JavaScript",
      "C"
    ]
  },
  {
    name: "Backend & APIs",
    icon: Server,
    description: "Developing application backends and working with APIs and services.",
    skills: [
      "Node.js",
      "FastAPI",
      "Firebase"
    ]
  },
  {
    name: "Creative Coding",
    icon: Palette,
    description: "Experimenting with interactive graphics, animations and browser-based games.",
    skills: [
      "p5.js",
      "p5.play",
      "Interactive Animations",
      "Canvas Experiments"
    ]
  },
  {
    name: "Computer Vision",
    icon: Eye,
    description: "Exploring image processing and camera-based computer vision applications.",
    skills: [
      "OpenCV",
      "NumPy",
      "Gesture Recognition",
      "Image Processing",
      "Face Detection"
    ]
  },
  {
    name: "Tools",
    icon: Wrench,
    description: "Tools and development environments used throughout my projects.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "npm"
    ]
  }
];

function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  const active = categories[activeCategory];
  const ActiveIcon = active.icon;

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            <span className="label-dot" />
            03 // MY TOOLKIT
          </span>

          <h2>
            Things I <span>work with.</span>
          </h2>

          <p>
            A growing collection of technologies, tools
            and creative playgrounds.
          </p>
        </motion.div>

        <motion.div
          className="skills-explorer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="skills-sidebar">
            <div className="skills-sidebar-title">
              <Sparkles size={16} />
              <span>EXPLORE TOOLKIT</span>
            </div>

            <div className="skills-category-list">
              {categories.map((category, index) => {
                const CategoryIcon = category.icon;

                return (
                  <button
                    key={category.name}
                    className={`skill-category-button ${
                      activeCategory === index ? "active" : ""
                    }`}
                    onClick={() => setActiveCategory(index)}
                  >
                    <CategoryIcon size={18} />
                    <span>{category.name}</span>
                    <span className="category-arrow">→</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="skills-display">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                className="skills-display-content"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
              >

                <div className="skills-display-top">
                  <div className="skills-display-icon">
                    <ActiveIcon size={28} />
                  </div>

                  <span>
                    CATEGORY_{String(activeCategory + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{active.name}</h3>

                <p className="skills-description">
                  {active.description}
                </p>

                <div className="skills-tags">
                  {active.skills.map((skill, index) => (
                    <motion.div
                      key={skill}
                      className="skill-tag"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.25,
                        delay: index * 0.06
                      }}
                    >
                      <span className="skill-tag-dot" />
                      {skill}
                    </motion.div>
                  ))}
                </div>

                <div className="skills-display-footer">
                  <span>{active.skills.length} ITEMS</span>
                  <span>ALWAYS LEARNING ✳</span>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </motion.div>

        <div className="skills-footnote">
          <span>MY TOOLKIT IS ALWAYS EVOLVING.</span>
          <span>MORE TO LEARN. MORE TO BUILD.</span>
        </div>

      </div>
    </section>
  );
}

export default Skills;
