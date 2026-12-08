import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { motion } from "framer-motion";
import CountUpNumber from "./CountUpNumber";
import { useVisitorCount } from "../hooks/useVisitorCount";
import { EASE_OUT_EXPO } from "../utils/motion";
import "./VisitorBadge.scss";

function VisitorBadge() {
  const visitorCount = useVisitorCount();

  return (
    <motion.aside
      className="visitor-badge"
      aria-label={
        typeof visitorCount === "number"
          ? `Portfolio visitors: ${visitorCount}`
          : "Loading portfolio visitor count"
      }
      initial={{ opacity: 0, y: 20, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay: 0.5, ease: EASE_OUT_EXPO }}
      whileHover={{ y: -2 }}
    >
      <span className="visitor-live-dot" aria-hidden="true" />
      <VisibilityOutlinedIcon className="visitor-icon" aria-hidden="true" />
      <span className="visitor-count">
        <CountUpNumber target={visitorCount} format />
      </span>
      <span className="visitor-label">Visitors</span>
    </motion.aside>
  );
}

export default VisitorBadge;
