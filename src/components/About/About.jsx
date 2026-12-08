import { useEffect, useRef, useState } from "react";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import { animate, motion, useInView } from "framer-motion";
import Line from "../../UI/Line";
import profile from "/public/img/profile.jpg";
import { projectsList } from "../../data/data";
import {
  EASE_OUT_EXPO,
  VIEWPORT_ONCE,
  fadeInUp,
  staggerContainer,
  staggerItem,
} from "../../utils/motion";
import "./About.scss";

function CountUpNumber({ target }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!isInView) return undefined;
    const controls = animate(0, target, {
      duration: 1.2,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, target]);

  return <span ref={ref}>{displayValue}</span>;
}

function About() {
  const stats = [
    { value: 1, label: "Year of Experience" },
    { value: projectsList.length, label: "Projects" },
    { value: 320, label: "Leetcode Problems" },
  ];

  return (
    <section className="about" id="about-sec">
      <motion.div
        className="heading"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        <h2>Simplicity is the soul of efficiency.</h2>
        <Line />
      </motion.div>

      <div className="about-contents">
        <motion.div
          className="text-box"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <motion.div className="header-container" variants={staggerItem}>
            <h2 className="header">
              <span>About me</span>
              <FormatQuoteIcon />
            </h2>
          </motion.div>

          <motion.div className="intro" variants={staggerItem}>
            <p>
              IT Engineer with experience in technical support, system
              administration, networking, and virtualization. Passionate about
              DevOps practices and modern infrastructure, with a strong interest
              in automation, cloud computing, containerization, and CI/CD
              pipelines. Alongside my infrastructure background, I have
              Front-End development experience using React.js and Next.js,
              allowing me to build fast, responsive, and user-friendly web
              applications. This combination of infrastructure and development
              knowledge helps me understand the complete software delivery
              lifecycle. I am a continuous learner who enjoys tackling technical
              challenges, adopting new technologies, and contributing to
              high-quality, scalable, and reliable solutions. I am currently
              seeking opportunities where I can grow as a DevOps Engineer while
              leveraging my IT and software development experience.
            </p>
          </motion.div>

          <motion.div className="education" variants={staggerItem}>
            <div className="education-container">
              <h2>Education</h2>
              <p>Bachelor of Computer Science and Information Technology</p>
              <p>
                GPA:
                <span> 3.38</span>
              </p>
            </div>
          </motion.div>

          <motion.div className="statistics" variants={staggerItem}>
            {stats.map((stat) => (
              <motion.div
                className="stats-item"
                key={stat.label}
                whileHover={{ y: -5, scale: 1.03 }}
                transition={{ duration: 0.25 }}
              >
                <div className="nums">
                  <CountUpNumber target={stat.value} />
                  <span>+</span>
                </div>
                <p>{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="img"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.75, delay: 0.15, ease: EASE_OUT_EXPO }}
        >
          <motion.div
            className="img-frame"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
          >
            <img src={profile} alt="My Image" loading="lazy" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
