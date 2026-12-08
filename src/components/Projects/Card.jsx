import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "../../utils/motion";
import "./Card.scss";

function Card({ item, index = 0 }) {
  const { title, skills, desc, img, github, demo } = item;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.25),
        ease: EASE_OUT_EXPO,
      }}
      whileHover={{ y: -10 }}
      className="card"
    >
      <div className="img">
        <img src={img} alt={title} loading="lazy" />
      </div>
      <div className="text">
        <h4>{title}</h4>
        <p>{desc}</p>
        <div className="links">
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href={github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>GitHub</span>
            <ArrowOutwardIcon />
          </motion.a>
          {demo && (
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Demo</span>
              <ArrowOutwardIcon />
            </motion.a>
          )}
        </div>
        <div className="skills-wrapper">
          <div className="skills">
            {skills.map((skill) => (
              <span className="skill" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default Card;
