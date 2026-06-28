import Line from "../../UI/Line";

import personal from "/public/img/me-3.png";
import profile from "/public/img/profile.jpg";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import { motion } from "framer-motion";
import "./About.scss";
import { projectsList } from "../../data/data";

function About() {
  return (
    <motion.section className="about" id="about-sec">
      <div className="heading">
        <h2>Simplicity is the soul of efficiency.</h2>
        <Line />
      </div>
      <div className="about-contents">
        <div className="text-box">
          <div className="header-container">
            <h2 className="header">
              <span>About me</span>
              <FormatQuoteIcon />
            </h2>
          </div>

          <div className="intro">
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
          </div>

          <div className="education">
            <div className="education-container">
              <h2>Education</h2>
              <p>Bachelor of Computer Science and Information Technology</p>
              <p>
                GPA:
                <span> 3.38</span>
              </p>
            </div>
          </div>

          <div className="statistics">
            <div className="stats-item">
              <div className="nums">
                <span>1</span>
                <span>+</span>
              </div>
              <p>Year of Experience</p>
            </div>
            <div className="stats-item">
              <div className="nums">
                <span>{projectsList.length}</span>
                <span>+</span>
              </div>
              <p>Projects</p>
            </div>
            <div className="stats-item">
              <div className="nums">
                <span>320</span>
                <span>+</span>
              </div>
              <p>Leetcode Problems</p>
            </div>
          </div>
        </div>
        <div className="img">
          <div>
            <img src={profile} alt="My Image" />
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default About;
