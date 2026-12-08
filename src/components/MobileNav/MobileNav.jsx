import { Close } from "@mui/icons-material";
import { motion } from "framer-motion";
import Modal from "../../UI/Modal";
import { NAV_ITEMS } from "../../data/navigation";
import { EASE_OUT_EXPO } from "../../utils/motion";
import "./MobileNav.scss";

function MobileNav({ setOpenNav }) {
  return (
    <Modal setOpen={setOpenNav}>
      <nav className="mobileNav" aria-label="Mobile navigation">
        <div className="closeRow">
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            className="closeButton"
            whileHover={{ rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpenNav(false)}
          >
            <Close />
          </motion.button>
        </div>
        <ul>
          {NAV_ITEMS.map((item, id) => (
            <motion.li
              key={item.secId}
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{
                duration: 0.32,
                delay: 0.08 + id * 0.05,
                ease: EASE_OUT_EXPO,
              }}
              whileHover={{ x: 8 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setOpenNav(false)}
            >
              <a href={`#${item.secId}`} className="nav-item">
                {item.title}
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>
    </Modal>
  );
}

export default MobileNav;
