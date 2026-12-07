
import { motion } from "framer-motion";
import { Mail, Code2, ArrowUpRight, Sparkles } from "lucide-react";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            <span className="label-dot" />
            LET'S CONNECT
          </span>

          <h2>
            HAVE AN IDEA?
            <br />
            <span>LET'S BUILD IT.</span>
          </h2>

          <p>
            Have a project in mind, an interesting opportunity,
            or just want to talk about technology?
            My inbox is open.
          </p>
        </motion.div>

        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact-card-top">
            <div className="contact-icon">
              <Mail size={28} />
            </div>

            <Sparkles size={22} className="contact-sparkle" />
          </div>

          <span className="contact-label">GOT SOMETHING IN MIND?</span>

          <h3>Let's start a conversation.</h3>

          <p>
            I'm always interested in learning, collaborating
            and exploring exciting ideas.
          </p>


          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=architaacdhole@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-email-button"
          >
            SAY HELLO
            <ArrowUpRight size={18} />
          </a>

          <span className="contact-note">
            architaacdhole@gmail.com
          </span>
        </motion.div>

        <div className="contact-socials">
          <a
            href="https://github.com/ArchitaDhole"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={18} />
            GITHUB
            <ArrowUpRight size={15} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;
