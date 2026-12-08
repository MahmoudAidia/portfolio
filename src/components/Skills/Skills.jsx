import { motion } from "framer-motion";
import { VIEWPORT_ONCE, fadeInUp } from "../../utils/motion";
import "./Skills.scss";

const tech = [
  {
    id: 1,
    name: "HTML",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg",
  },
  {
    id: 2,
    name: "CSS",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg",
  },
  {
    id: 3,
    name: "JavaScript",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    id: 4,
    name: "Reactjs",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  },
  {
    id: 5,
    name: "React Router",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/reactrouter/reactrouter-original.svg",
  },
  {
    id: 6,
    name: "Sass",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sass/sass-original.svg",
  },
  {
    id: 7,
    name: "Redux",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg",
  },
  {
    id: 8,
    name: "Tailwind",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original-wordmark.svg",
  },
  {
    id: 9,
    name: "Git",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  },
  {
    id: 10,
    name: "GitHub",
    imgSrc:
      "https://img.icons8.com/?size=100&id=62856&format=png&color=000000",
  },
  {
    id: 11,
    name: "FramerMotion",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg",
  },
];

function TechTrack({ ariaHidden = false }) {
  return (
    <div className="technologies" aria-hidden={ariaHidden}>
      {tech.map((item) => (
        <div className="tech-items" key={item.id}>
          <span>{item.name}</span>
          <span className="tech-icon">
            <img src={item.imgSrc} alt={item.name} loading="lazy" />
          </span>
        </div>
      ))}
    </div>
  );
}

function Skills() {
  return (
    <motion.section
      className="tech"
      id="skills-sec"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <div className="tech-container">
        <TechTrack />
        <TechTrack ariaHidden />
      </div>
    </motion.section>
  );
}

export default Skills;
