import { useCallback, useEffect, useRef, useState } from "react";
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
import DocumentModal from "../../UI/DocumentModal";
import { NAV_ITEMS } from "../../data/navigation";
import { EASE_OUT_EXPO } from "../../utils/motion";
import { useTheme } from "../../context/useTheme";
import "./Header.scss";

function Header() {
  const { theme, toggleTheme } = useTheme();
  const [openNav, setOpenNav] = useState(false);
  const [openCv, setOpenCv] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const scrollLockTimerRef = useRef(null);
  const isScrollLockedRef = useRef(false);
  const { scrollY } = useScroll();

  const updateActiveSection = useCallback(() => {
    if (isScrollLockedRef.current) return;

    const atPageBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 16;

    if (atPageBottom) {
      setActiveSection(NAV_ITEMS[NAV_ITEMS.length - 1].secId);
      return;
    }

    const triggerOffset = 150;
    const sectionIds = ["hero-sec", ...NAV_ITEMS.map((item) => item.secId)];
    let current = "";

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= triggerOffset) {
        current = id === "hero-sec" ? "" : id;
      }
    }

    setActiveSection(current);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
    updateActiveSection();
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
    const clearLock = () => {
      if (!isScrollLockedRef.current) return;
      isScrollLockedRef.current = false;
      if (scrollLockTimerRef.current) {
        clearTimeout(scrollLockTimerRef.current);
        scrollLockTimerRef.current = null;
      }
      updateActiveSection();
    };

    updateActiveSection();
    window.addEventListener("resize", updateActiveSection, { passive: true });
    window.addEventListener("wheel", clearLock, { passive: true });
    window.addEventListener("touchstart", clearLock, { passive: true });
    window.addEventListener("scrollend", clearLock, { passive: true });

    return () => {
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("wheel", clearLock);
      window.removeEventListener("touchstart", clearLock);
      window.removeEventListener("scrollend", clearLock);
      if (scrollLockTimerRef.current) {
        clearTimeout(scrollLockTimerRef.current);
      }
    };
  }, [updateActiveSection]);

  const handleNavClick = (secId) => {
    setActiveSection(secId);
    isScrollLockedRef.current = true;
    if (scrollLockTimerRef.current) {
      clearTimeout(scrollLockTimerRef.current);
    }
    scrollLockTimerRef.current = setTimeout(() => {
      isScrollLockedRef.current = false;
      scrollLockTimerRef.current = null;
      updateActiveSection();
    }, 750);
  };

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
            onClick={() => handleNavClick("")}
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
                  onClick={() => handleNavClick(item.secId)}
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

            <motion.button
              type="button"
              className="cvButton"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: EASE_OUT_EXPO }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setOpenCv(true)}
            >
              View CV
            </motion.button>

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

      <DocumentModal
        isOpen={openCv}
        onClose={() => setOpenCv(false)}
        title="Mahmoud Mostafa — CV"
        subtitle="Network Engineer & System Administrator"
        fileUrl="/Mahmoud-Mostafa-CV.pdf"
        downloadName="Mahmoud-Mostafa-CV.pdf"
      />
    </>
  );
}

export default Header;
