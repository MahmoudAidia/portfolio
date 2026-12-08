import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import TwitterIcon from "@mui/icons-material/Twitter";
import EmailIcon from "@mui/icons-material/Email";
import { motion } from "framer-motion";
import {
  VIEWPORT_ONCE,
  fadeInUp,
  staggerContainer,
  staggerItem,
} from "../../utils/motion";
import "./Contact.scss";

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mahmoud-m-aidia-605298224/",
    Icon: LinkedInIcon,
  },
  {
    label: "Twitter",
    href: "https://x.com/MahmoudAidia11",
    Icon: TwitterIcon,
  },
  {
    label: "GitHub",
    href: "https://github.com/MahmoudAidia",
    Icon: GitHubIcon,
  },
  {
    label: "Email",
    href: "mailto:mahmoudaidia.dev@gmail.com",
    Icon: EmailIcon,
  },
];

function Contact() {
  return (
    <section className="contact" id="contacts-sec">
      <motion.div
        className="contact-heading"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        <p>Want to collaborate?</p>
        <h2>Contact me!</h2>
      </motion.div>

      <motion.div
        className="social"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        {SOCIAL_LINKS.map(({ label, href, Icon }) => (
          <motion.a
            key={label}
            variants={staggerItem}
            whileHover={{ y: -4, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href={href}
            className="item"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{label}</span>
            <Icon />
          </motion.a>
        ))}
      </motion.div>

      <motion.div
        className="contact-text"
        variants={fadeInUp}
        custom={0.15}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        <h5>
          <span>Mahmoud Mostafa</span>
          <span>DevOps Engineer, Problem Solver</span>
        </h5>

        <p>
          I&apos;m always excited to connect with like-minded professionals and
          potential collaborators. Whether you have a project in mind, need
          assistance, or just want to say hello, feel free to reach out!
        </p>
      </motion.div>
    </section>
  );
}

export default Contact;
