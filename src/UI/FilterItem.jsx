import { motion } from "framer-motion";
import "./FilterItem.scss";

function FilterItem({
  text,
  setFilter,
  filter,
  layoutId = "active-project-filter",
}) {
  const isActive = filter === text;

  return (
    <motion.button
      type="button"
      className={`filterItem ${isActive ? "active" : ""}`}
      onClick={() => setFilter(text)}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      aria-pressed={isActive}
    >
      {isActive && (
        <motion.span
          layoutId={layoutId}
          className="filter-active-bg"
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
      <span className="filter-label">{text}</span>
    </motion.button>
  );
}

export default FilterItem;
