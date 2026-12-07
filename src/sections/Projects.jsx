
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ShieldCheck,
  Code2,
  GraduationCap,
  Gamepad2,
  Rocket,
  Bird,
  Target
} from "lucide-react";

import "./Projects.css";

const projects = [
  {
    number: "01",
    title: "SECUREVISION",
    category: "COMPUTER VISION & SECURITY",
    status: "PROTOTYPE",
    description:
      "A CCTV monitoring prototype that identifies registered individuals and detects unfamiliar visitors, with alerts for unregistered activity.",
    technologies: ["Python", "OpenCV", "FastAPI", "React"],
    icon: ShieldCheck,
    theme: "purple",
    links: [
      {
        label: "VIEW SOURCE",
        url: "https://github.com/ArchitaDhole/SecureVision"
      }
    ]
  },
  {
    number: "02",
    title: "ConnectED",
    category: "EDUCATIONAL TECHNOLOGY",
    status: "BUILT",
    description:
      "A two-sided educational platform with separate apps for teachers and students, bringing communication and academic tools into one connected experience.",
    technologies: ["React Native", "Expo", "Firebase"],
    icon: GraduationCap,
    theme: "pink",
    links: [
      {
        label: "STUDENT APP",
        url: "https://github.com/ArchitaDhole/ConnectED_SS"
      },
      {
        label: "TEACHER APP",
        url: "https://github.com/ArchitaDhole/ConnectED_TS"
      }
    ]
  },
  {
    number: "03",
    title: "ASTEROID ATTACK",
    category: "ARCADE GAME",
    status: "BUILT",
    description:
      "A space arcade game where players control a spaceship, dodge incoming asteroids and fire to survive.",
    technologies: ["JavaScript", "p5.js", "p5.play"],
    icon: Rocket,
    theme: "purple",
    links: [
      {
        label: "VIEW SOURCE",
        url: "https://github.com/ArchitaDhole/Asteroid-Attack-Game"
      }
    ]
  },
  {
    number: "04",
    title: "RUNNING BOY",
    category: "ENDLESS RUNNER",
    status: "BUILT",
    description:
      "An endless-runner style game featuring a running character, obstacles, jumping mechanics and a scrolling environment.",
    technologies: ["JavaScript", "p5.js", "p5.play"],
    icon: Gamepad2,
    theme: "pink",
    links: [
      {
        label: "VIEW SOURCE",
        url: "https://github.com/ArchitaDhole/Running-Boy-Game"
      }
    ]
  },
  {
    number: "05",
    title: "FLAPPY BIRD",
    category: "ARCADE GAME",
    status: "BUILT",
    description:
      "A classic-style arcade game where players guide a bird through moving obstacles while trying to achieve a higher score.",
    technologies: ["JavaScript", "p5.js", "p5.play"],
    icon: Bird,
    theme: "blue",
    links: [
      {
        label: "VIEW SOURCE",
        url: "https://github.com/ArchitaDhole/Flappy_Bird"
      }
    ]
  },
  {
    number: "06",
    title: "BALLOON BUSTER",
    category: "ARCHERY GAME",
    status: "BUILT",
    description:
      "A balloon-shooting game where players control a bow, aim and shoot arrows at moving targets to earn points.",
    technologies: ["JavaScript", "p5.js", "p5.play"],
    icon: Target,
    theme: "purple",
    links: [
      {
        label: "VIEW SOURCE",
        url: "https://github.com/ArchitaDhole/Project-14"
      }
    ]
  }
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        {/* SECTION HEADING */}
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            <span className="label-dot" />
            02 // THE THINGS I'VE BUILT
          </span>

          <div className="projects-title-row">
            <div>
              <h2>
                Welcome to my <span>Project Lab.</span>
              </h2>

              <p>
                Ideas, experiments, errors, breakthroughs
                and everything in between.
              </p>
            </div>

            <div className="project-counter">
              <span>PROJECT DATABASE</span>
              <strong>{String(projects.length).padStart(3, "0")}</strong>
              <span>FEATURED PROJECTS</span>
            </div>
          </div>
        </motion.div>

        {/* PROJECT CARDS */}
        <div className="projects-grid">
          {projects.map((project, index) => {
            const ProjectIcon = project.icon;

            return (
              <motion.article
                className={`project-card ${project.theme}`}
                key={project.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.1
                }}
              >

                {/* CARD HEADER */}
                <div className="project-card-header">
                  <span>PROJECT_{project.number}</span>

                  <span className="project-status">
                    <span className="status-dot" />
                    {project.status}
                  </span>
                </div>

                {/* PROJECT ART */}
                <div className="project-art">
                  <div className="project-art-grid" />

                  <div className="project-art-index">
                    {project.number} /
                  </div>

                  <div className="project-art-icon">
                    <ProjectIcon size={65} strokeWidth={1.4} />
                  </div>

                  <div className="project-art-caption">
                    <Code2 size={15} />
                    <span>{project.category}</span>
                  </div>
                </div>

                {/* PROJECT INFORMATION */}
                <div className="project-information">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    <span>PROJECT_{project.number}</span>

                    <div className="project-links">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          {link.label}
                          <ArrowUpRight size={15} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

              </motion.article>
            );
          })}
        </div>

        {/* BOTTOM NOTE */}
        <motion.div
          className="projects-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span>MORE IDEAS ARE IN THE WORKSHOP.</span>
          <span>STATUS: ALWAYS BUILDING ✳</span>
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;
