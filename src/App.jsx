
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  ArrowUpRight,
  Code2,
  Globe,
  Terminal,
  Sparkles,
  ChevronDown
} from "lucide-react";

import "./App.css";

import About from "./sections/About";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Experiments from "./sections/Experiments";
import Contact from "./sections/Contact";

const bootMessages = [
  "INITIALIZING ARCHITAA_REALM...",
  "LOADING CREATIVE ENVIRONMENT...",
  "CONNECTING PROJECT DATABASE...",
  "SYSTEM STATUS: ONLINE",
  "CREATIVE MODE: ACTIVE",
  "REALM ACCESS: GRANTED"
];

function App() {
  const [bootComplete, setBootComplete] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (bootComplete) return;

    const timers = bootMessages.map((message, index) =>
      window.setTimeout(
        () => setVisibleLines(index + 1),
        250 + index * 550
      )
    );

    const finishTimer = window.setTimeout(
      () => setBootComplete(true),
      250 + bootMessages.length * 550 + 650
    );

    return () => {
      timers.forEach(window.clearTimeout);
      window.clearTimeout(finishTimer);
    };
  }, [bootComplete]);

  return (
    <div className="portfolio">

      {/* REALM BOOT SCREEN */}
      <AnimatePresence>
        {!bootComplete && (
          <motion.div
            className="boot-screen"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.65, ease: "easeInOut" }}
          >
            <motion.div
              className="boot-panel"
              initial={{ opacity: 0, y: 25, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7 }}
            >
              <div className="boot-topbar">
                <div className="boot-window-dots">
                  <span />
                  <span />
                  <span />
                </div>

                <span>REALM INITIALIZATION</span>

                <Terminal size={16} />
              </div>

              <div className="boot-brand">
                <span className="boot-eyebrow">
                  PERSONAL DIGITAL UNIVERSE
                </span>

                <h1>
                  ARCHITAA
                  <span> REALM</span>
                </h1>

                <p>
                  A DIGITAL REALM OF IDEAS, CODE & EXPERIMENTS.
                </p>
              </div>

              <div className="boot-terminal">
                <div className="boot-terminal-heading">
                  <span>TERMINAL OUTPUT</span>
                  <span>BOOT_SEQUENCE_01</span>
                </div>

                <div
                  className="boot-messages"
                  role="status"
                  aria-live="polite"
                >
                  {bootMessages.slice(0, visibleLines).map(
                    (message, index) => (
                      <motion.p
                        key={message}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                        className={
                          index >= 3
                            ? "boot-message success"
                            : "boot-message"
                        }
                      >
                        <span>{">"}</span>
                        {message}
                      </motion.p>
                    )
                  )}

                  <span className="boot-cursor">_</span>
                </div>
              </div>

              <div className="boot-progress">
                <div className="boot-progress-track">
                  <motion.div
                    className="boot-progress-fill"
                    animate={{
                      width: `${
                        (visibleLines / bootMessages.length) * 100
                      }%`
                    }}
                    transition={{ duration: 0.35 }}
                  />
                </div>

                <div className="boot-progress-labels">
                  <span>LOADING REALM</span>
                  <span>
                    {Math.round(
                      (visibleLines / bootMessages.length) * 100
                    )}%
                  </span>
                </div>
              </div>

              <div className="boot-footer">
                <span>ARCHITAA_REALM // SYSTEM READY</span>

                <button
                  type="button"
                  onClick={() => setBootComplete(true)}
                >
                  SKIP INTRO
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </motion.div>

            <div className="boot-background-label">
              DIGITAL SPACE // EST. BY ARCHITAA
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BACKGROUND */}
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />
      <div className="grid-background" />

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
          ARCHITAA<span> REALM</span>
          <span className="logo-dot">_</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experiments">Experiments</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          href="https://github.com/ArchitaDhole"
          target="_blank"
          rel="noreferrer"
          className="nav-github"
        >
          <Code2 size={16} />
          <span>GITHUB</span>
          <ArrowUpRight size={14} />
        </a>
      </nav>

      {/* HERO */}
      <main className="hero" id="home">

        <div className="hero-content">

          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="availability-dot" />
            <span>WELCOME TO MY DIGITAL REALM</span>
          </motion.div>

          <motion.p
            className="hero-intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            HELLO, WORLD!
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Hi, I'm Architaa
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            COMPUTER ENGINEERING STUDENT & WEB DEVELOPER
          </motion.h2>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            I'm a Computer Engineering student and aspiring Web
            Developer based in Pune, India. I enjoy turning ideas
            into interactive digital experiences through frontend
            development, creative experimentation, and
            problem-solving. Welcome to ARCHITAA REALM — a
            collection of my projects, experiments, skills, and
            ongoing journey in technology.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <a href="#projects" className="primary-button">
              EXPLORE MY WORK
              <ArrowUpRight size={18} />
            </a>

            <a href="#about" className="secondary-button">
              MORE ABOUT ME
            </a>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <a
              href="https://github.com/ArchitaDhole"
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={17} />
              GITHUB
            </a>

            <a href="#contact">
              <Globe size={17} />
              CONNECT
            </a>
          </motion.div>

        </div>

        {/* HERO VISUAL */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="orb-container">

            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="orb-center">
              <Terminal size={48} strokeWidth={1.2} />
              <span>BUILD</span>
            </div>

            <div className="floating-card card-one">
              <Code2 size={17} />
              <span>CREATIVE CODING</span>
            </div>

            <div className="floating-card card-two">
              <Sparkles size={17} />
              <span>NEW IDEAS</span>
            </div>

          </div>
        </motion.div>

        <a href="#about" className="scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <ChevronDown size={17} />
        </a>

      </main>

      {/* MAIN SECTIONS */}
      <About />
      <Projects />
      <Skills />
      <Experiments />
      <Contact />

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-content">

          <div>
            <a href="#home" className="logo">
              ARCHITAA<span> REALM</span>
              <span className="logo-dot">_</span>
            </a>

            <p>
              Built with curiosity, creativity and lots of code.
            </p>
          </div>

          <div className="footer-links">
            <a
              href="https://github.com/ArchitaDhole"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={14} />
            </a>

            <a href="#contact">
              Contact <ArrowUpRight size={14} />
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} ARCHITAA REALM
          </span>

          <span>
            DESIGNED & BUILT WITH CURIOSITY ✳
          </span>
        </div>

      </footer>

    </div>
  );
}

export default App;
