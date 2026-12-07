import { motion } from "framer-motion";
import { Code2, Lightbulb, Rocket, Sparkles } from "lucide-react";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            <span className="label-dot" />
            GET TO KNOW ME
          </span>

          <h2>
            BEHIND THE <span>CODE.</span>
          </h2>

          <p>
            A little curiosity, a lot of ideas, and an endless
            desire to build things.
          </p>
        </motion.div>

        <div className="about-content">

          <motion.div
            className="about-profile"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="profile-avatar">A.</div>
            <span className="profile-tag">
              THE HUMAN BEHIND ARCHITA.EXE
            </span>
            <h3>Curious by nature.</h3>
            <p>Computer Engineering Student</p>

            <div className="profile-decoration">
              <Sparkles size={22} />
            </div>
          </motion.div>

          <motion.div
            className="about-description"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>
              I LIKE TURNING
              <span> WHAT-IFS </span>
              INTO REALITY.
            </h3>

            <p>
              I'm a Computer Engineering student who enjoys
              exploring technology, experimenting with ideas,
              and creating things that are both useful and fun.
            </p>

            <p>
              From building web applications to experimenting
              with computer vision, I love learning by actually
              making things.
            </p>

            <div className="about-interests">
              <div>
                <Code2 size={20} />
                <span>BUILDING</span>
              </div>

              <div>
                <Lightbulb size={20} />
                <span>EXPLORING</span>
              </div>

              <div>
                <Rocket size={20} />
                <span>EXPERIMENTING</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default About;
