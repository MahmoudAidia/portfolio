import { useEffect } from "react";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "../utils/motion";
import "./Modal.scss";

function Modal({ setOpen, children, className = "" }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setOpen]);

  return (
    <div className="modal-box" role="dialog" aria-modal="true">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="overlay"
        onClick={() => setOpen(false)}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
        className={`modal ${className}`.trim()}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default Modal;
