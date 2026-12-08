import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Card from "./Card";
import FilterItem from "../../UI/FilterItem";
import { projectsList } from "../../data/data";
import { VIEWPORT_ONCE, fadeInUp } from "../../utils/motion";
import "./Projects.scss";

const filters = ["All", "HTML", "JavaScript", "React"];

function Projects() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (filter === "All") return projectsList;
    return projectsList.filter((item) => item.skills.includes(filter));
  }, [filter]);

  return (
    <section className="projects" id="projects-sec">
      <motion.div
        className="projects-heading"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        <h2>Featured Projects</h2>
        <p>
          Good design is obvious. Great design is transparent.
          <br /> Design is not for philosophy, it&apos;s for life.
        </p>
      </motion.div>

      <motion.div
        className="filterContainer"
        variants={fadeInUp}
        custom={0.1}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        <h3>Filter By</h3>
        <div className="filter">
          {filters.map((item) => (
            <FilterItem
              key={item}
              text={item}
              setFilter={setFilter}
              filter={filter}
            />
          ))}
        </div>
      </motion.div>

      <motion.div layout className="projects-flex">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((item, i) => (
            <Card key={item.title} item={item} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

export default Projects;
