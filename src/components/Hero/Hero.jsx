import { useRef } from "react";
import CodeOffIcon from "@mui/icons-material/CodeOff";
import BugReportIcon from "@mui/icons-material/BugReport";
import MouseIcon from "@mui/icons-material/Mouse";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { motion, useScroll, useTransform } from "framer-motion";
import { EASE_OUT_EXPO } from "../../utils/motion";
import "./Hero.scss";

function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const sideY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const downOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <motion.section
      ref={heroRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
      className="hero"
      id="hero-sec"
    >
      <motion.div
        className="left-img"
        style={{ y: sideY }}
        initial={{ opacity: 0, scale: 0.85, x: -30 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.85, delay: 0.2, ease: EASE_OUT_EXPO }}
      >
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="icon-float"
        >
          <CodeOffIcon className="icon" />
        </motion.div>
      </motion.div>

      <motion.div className="hero-bg" style={{ y: contentY }}>
        <motion.h1
          initial={{ y: 32, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.15, ease: EASE_OUT_EXPO }}
        >
          It&apos;s Mahmoud Mostafa
        </motion.h1>
        <motion.h2
          initial={{ y: 26, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.28, ease: EASE_OUT_EXPO }}
        >
          An <span>IT</span> Engineer
        </motion.h2>
        <motion.p
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.4, ease: EASE_OUT_EXPO }}
        >
          Passionate IT Engineer with a strong interest in DevOps and hands-on
          experience in Front-End development using React and Next.js, focused
          on building reliable systems and modern web applications.
        </motion.p>
        <motion.h3
          initial={{ y: 22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.52, ease: EASE_OUT_EXPO }}
        >
          Where creativity meets functionality.
        </motion.h3>
        <motion.a
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.64, ease: EASE_OUT_EXPO }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.97 }}
          href="#contacts-sec"
          className="cta-button"
        >
          Contact Me &rarr;
        </motion.a>
      </motion.div>

      <motion.div
        className="right-img"
        style={{ y: sideY }}
        initial={{ opacity: 0, scale: 0.85, x: 30 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.85, delay: 0.2, ease: EASE_OUT_EXPO }}
      >
        <motion.div
          animate={{ y: [4, -4, 4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="icon-float"
        >
          <BugReportIcon className="icon" />
        </motion.div>
      </motion.div>

      <motion.a
        href="#about-sec"
        aria-label="Scroll to About section"
        className="down"
        style={{ opacity: downOpacity, x: "-50%" }}
        animate={{ y: [-4, -18, -4] }}
        transition={{
          duration: 2.2,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        <MouseIcon />
        <ArrowDownwardIcon />
      </motion.a>
    </motion.section>
  );
}

export default Hero;
