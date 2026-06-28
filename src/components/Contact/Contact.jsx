import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import TwitterIcon from "@mui/icons-material/Twitter";
import EmailIcon from "@mui/icons-material/Email";
import Leetcode from "../../UI/Leetcode";
import "./Contact.scss";
function Contact() {
  return (
    <section className="contact" id="contacts-sec">
      <div className="contact-heading">
        <p>Want to collaborate?</p>
        <h2>Contact me!</h2>
      </div>

      <div className="social">
        <a
          href="https://www.linkedin.com/in/mahmoud-m-aidia-605298224/"
          className="item"
          target="_blank">
          <span>LinkedIn</span>
          <LinkedInIcon />
        </a>{" "}
        <a href="https://x.com/MahmoudAidia11" className="item" target="_blank">
          <span>Twitter</span>
          <TwitterIcon />
        </a>{" "}
        <a
          href="https://github.com/MahmoudAidia"
          className="item"
          target="_blank">
          <span>GitHub</span>
          <GitHubIcon />
        </a>
        <a
          href="mailto:mahmoudaidia.dev@gmail.com"
          className="item"
          target="_blank">
          <span>Email</span>
          <EmailIcon />
        </a>
        {/*
         <a
          href="https://leetcode.com/u/MahmoudAidia/"
          className="item"
          target="_blank">
          <span>LeetCode</span>
          <Leetcode />
        </a>
      */}
      </div>

      <div className="contact-text">
        <h5>
          <span>Mahmoud Mostafa</span>
          <span>DevOps Engineer, Problem Solver</span>
        </h5>

        <p>
          I'm always excited to connect with like-minded professionals and
          potential collaborators. Whether you have a project in mind, need
          assistance, or just want to say hello, feel free to reach out!
        </p>
      </div>
    </section>
  );
}

export default Contact;
