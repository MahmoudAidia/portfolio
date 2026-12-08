import { useEffect, useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import ModeNightIcon from "@mui/icons-material/ModeNight";
import LightModeIcon from "@mui/icons-material/LightMode";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import MobileNav from "../MobileNav/MobileNav";
import { NAV_ITEMS } from "../../data/navigation";
import { EASE_OUT_EXPO } from "../../utils/motion";
import { useTheme } from "../../context/useTheme";
import "./Header.scss";

function Header() {
  const { theme, toggleTheme } = useTheme();
  const [openNav, setOpenNav] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  useEffect(() => {
    if (!openNav) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [openNav]);

  useEffect(() => {
    const sectionIds = ["hero-sec", ...NAV_ITEMS.map((item) => item.secId)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const topId = visible[0].target.id;
          setActiveSection(topId === "hero-sec" ? "" : topId);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isDark = theme === "dark";

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
        className={isScrolled ? "scrolled" : ""}
      >
        <div className="header">
          <motion.a
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: EASE_OUT_EXPO }}
            whileHover={{ scale: 1.03 }}
            href="#hero-sec"
            className="logo"
          >
            <span>Aidia</span>
            <span>.Dev</span>
          </motion.a>

          <nav aria-label="Main navigation">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.secId;
              return (
                <motion.a
                  key={item.secId}
                  initial={{ opacity: 0, y: -14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.2 + idx * 0.06,
                    ease: EASE_OUT_EXPO,
                  }}
                  href={`#${item.secId}`}
                  className={isActive ? "active" : ""}
                >
                  {item.title}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="active-underline"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </motion.a>
              );
            })}
          </nav>

          <div className="iconContainer">
            <motion.button
              type="button"
              className="themeToggle"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.35, ease: EASE_OUT_EXPO }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                  className="themeIconWrap"
                >
                  {isDark ? <LightModeIcon /> : <ModeNightIcon />}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <motion.a
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: EASE_OUT_EXPO }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href="https://flowcv.com/resume/9gvae803bheq"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
            </motion.a>

            <motion.button
              type="button"
              aria-label="Open navigation menu"
              className="menuButton"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.45, ease: EASE_OUT_EXPO }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setOpenNav((prev) => !prev)}
            >
              <MenuIcon className="phoneMenu" />
            </motion.button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {openNav && <MobileNav setOpenNav={setOpenNav} />}
      </AnimatePresence>
    </>
  );
}

export default Header;
