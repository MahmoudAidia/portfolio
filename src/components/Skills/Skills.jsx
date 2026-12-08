import { motion } from "framer-motion";
import DnsIcon from "@mui/icons-material/Dns";
import LanIcon from "@mui/icons-material/Lan";
import SecurityIcon from "@mui/icons-material/Security";
import HubIcon from "@mui/icons-material/Hub";
import StorageIcon from "@mui/icons-material/Storage";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import DevicesIcon from "@mui/icons-material/Devices";
import SettingsEthernetIcon from "@mui/icons-material/SettingsEthernet";
import { VIEWPORT_ONCE, fadeInUp } from "../../utils/motion";
import "./Skills.scss";

const frontendTech = [
  {
    id: "html",
    name: "HTML",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg",
  },
  {
    id: "css",
    name: "CSS",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg",
  },
  {
    id: "js",
    name: "JavaScript",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    id: "react",
    name: "Reactjs",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  },
  {
    id: "nextjs",
    name: "Next.js",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
  },
  {
    id: "vuejs",
    name: "Vue.js",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg",
  },
  {
    id: "react-router",
    name: "React Router",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/reactrouter/reactrouter-original.svg",
  },
  {
    id: "sass",
    name: "Sass",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sass/sass-original.svg",
  },
  {
    id: "redux",
    name: "Redux",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg",
  },
  {
    id: "tailwind",
    name: "Tailwind",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    id: "responsive",
    name: "Responsive Design",
    Icon: DevicesIcon,
  },
  {
    id: "git",
    name: "Git",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  },
  {
    id: "github",
    name: "GitHub",
    imgSrc:
      "https://img.icons8.com/?size=100&id=62856&format=png&color=000000",
  },
  {
    id: "framer-motion",
    name: "FramerMotion",
    imgSrc: "https://cdn.simpleicons.org/framer",
  },
];

const infrastructureTech = [
  {
    id: "linux",
    name: "Linux",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
  },
  {
    id: "bash",
    name: "Bash",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bash/bash-original.svg",
  },
  {
    id: "systemd",
    name: "Systemd & Permissions",
    Icon: AdminPanelSettingsIcon,
  },
  {
    id: "windows-server",
    name: "Windows Server",
    imgSrc:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows11/windows11-original.svg",
  },
  {
    id: "active-directory",
    name: "Active Directory",
    Icon: AccountTreeIcon,
  },
  {
    id: "gpo",
    name: "Group Policy (GPO)",
    Icon: AdminPanelSettingsIcon,
  },
  {
    id: "dns-dhcp",
    name: "DNS & DHCP",
    Icon: DnsIcon,
  },
  {
    id: "wds",
    name: "WDS",
    Icon: DevicesIcon,
  },
  {
    id: "vmware-esxi",
    name: "VMware ESXi",
    imgSrc: "https://cdn.simpleicons.org/vmware",
  },
  {
    id: "vcenter",
    name: "vCenter Server",
    Icon: HubIcon,
  },
  {
    id: "storage-datastores",
    name: "Storage & Datastores",
    Icon: StorageIcon,
  },
  {
    id: "cisco",
    name: "Cisco (CCNA)",
    imgSrc: "https://cdn.simpleicons.org/cisco",
  },
  {
    id: "routing-switching",
    name: "Routing & Switching",
    Icon: LanIcon,
  },
  {
    id: "vlans-tcpip",
    name: "VLANs & TCP/IP",
    Icon: SettingsEthernetIcon,
  },
  {
    id: "acls-security",
    name: "Network Security & ACLs",
    Icon: SecurityIcon,
  },
  {
    id: "fortigate",
    name: "FortiGate",
    imgSrc: "https://cdn.simpleicons.org/fortinet",
  },
];

function TechTrack({ items, reverse = false, ariaHidden = false }) {
  return (
    <div
      className={`technologies ${reverse ? "reverse" : ""}`}
      aria-hidden={ariaHidden}
    >
      {items.map((item) => {
        const IconComponent = item.Icon;
        return (
          <div className="tech-items" key={item.id}>
            <span>{item.name}</span>
            <span className="tech-icon">
              {item.imgSrc ? (
                <img src={item.imgSrc} alt={item.name} loading="lazy" />
              ) : (
                <IconComponent className="tech-mui-icon" aria-hidden="true" />
              )}
            </span>
          </div>
        );
      })}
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
      <div className="tech-rows">
        <div className="tech-container">
          <TechTrack items={frontendTech} />
          <TechTrack items={frontendTech} ariaHidden />
        </div>
        <div className="tech-container">
          <TechTrack items={infrastructureTech} reverse />
          <TechTrack items={infrastructureTech} reverse ariaHidden />
        </div>
      </div>
    </motion.section>
  );
}

export default Skills;
