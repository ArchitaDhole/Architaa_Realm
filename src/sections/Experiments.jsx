
import { motion } from "framer-motion";
import {
  Camera,
  Eye,
  Hand,
  Gamepad2,
  ArrowUpRight
} from "lucide-react";
import "./Experiments.css";

const experiments = [
  {
    number: "01",
    title: "INVISIBILITY CLOAK",
    category: "COMPUTER VISION",
    description:
      "A computer vision experiment that creates an invisibility-style visual effect by processing camera frames and detecting a selected color.",
    icon: Eye,
    color: "purple",
    status: "EXPERIMENT"
  },
  {
    number: "02",
    title: "GESTURE SNAP",
    category: "HAND TRACKING",
    description:
      "A camera-based gesture recognition project that captures screenshots when specific hand gestures are detected.",
    icon: Camera,
    color: "cyan",
    status: "BUILT",
    link: "https://github.com/ArchitaDhole/Project-109"
  },
  {
    number: "03",
    title: "GESTURE PLAY",
    category: "HUMAN-COMPUTER INTERACTION",
    description:
      "An interactive experiment exploring hands-free media control through hand gestures, including YouTube playback and video navigation.",
    icon: Hand,
    color: "pink",
    status: "BUILT"
  },
  {
    number: "04",
    title: "SIGN LANGUAGE DETECTION",
    category: "GESTURE RECOGNITION",
    description:
      "A computer vision project exploring hand gesture recognition as a way to identify sign language gestures.",
    icon: Hand,
    color: "cyan",
    status: "BUILT",
    link: "https://github.com/ArchitaDhole/Project-108"
  },
  {
    number: "05",
    title: "THE PLAYGROUND",
    category: "CREATIVE CODING",
    description:
      "A collection of small websites, browser-based games, applications and creative coding experiments built while exploring new ideas.",
    icon: Gamepad2,
    color: "green",
    status: "ONGOING"
  }
];

function Experiments() {
  return (
    <section className="experiments-section" id="experiments">
      <div className="experiments-container">

        <motion.div
          className="experiments-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            <span className="label-dot" />
            BEYOND THE USUAL
          </span>

          <h2>
            THE EXPERIMENT
            <span> ZONE<span className="purple-dot">.</span></span>
          </h2>

          <p>
            Random ideas. Strange experiments. Things built just
            because they seemed interesting.
          </p>
        </motion.div>

        <div className="experiments-grid">
          {experiments.map((experiment, index) => {
            const Icon = experiment.icon;

            return (
              <motion.article
                className={`experiment-card ${experiment.color}`}
                key={experiment.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="experiment-top">
                  <span className="experiment-number">
                    /{experiment.number}
                  </span>

                  <span className="experiment-status">
                    {experiment.status}
                  </span>
                </div>

                <div className="experiment-icon">
                  <Icon size={30} strokeWidth={1.5} />
                  <div className="icon-ring" />
                </div>

                <span className="experiment-category">
                  {experiment.category}
                </span>

                <h3>{experiment.title}</h3>

                <p>{experiment.description}</p>

                <div className="experiment-bottom">
                  <span>
                    {experiment.link ? (
                      <a
                        href={experiment.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="experiment-source"
                      >
                        VIEW SOURCE
                        <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      "MADE WITH CURIOSITY"
                    )}
                  </span>

                  {!experiment.link && (
                    <ArrowUpRight size={18} />
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="experiments-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span>✳</span>
          <p>
            Not every idea needs a reason. Sometimes, building
            something weird is the whole point.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Experiments;
