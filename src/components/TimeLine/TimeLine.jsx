import { motion } from "framer-motion";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import WorkIcon from "../../UI/WorkIcon";
import SchoolIcon from "../../UI/SchoolIcon";
import timeLineElements from "./timeLineElements";
import { VIEWPORT_ONCE, fadeInUp } from "../../utils/motion";
import "./TimeLine.scss";

function TimeLine() {
  return (
    <div className="timeline-section">
      <motion.h1
        className="timeline-heading"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        Experience &amp; Education
      </motion.h1>
      <VerticalTimeline lineColor="#121A1C">
        {timeLineElements.map((element) => {
          const isWorkIcon = element.icon === "work";
          const iconStyle = {
            background: isWorkIcon ? "#0EC47E" : "#5550FF",
            color: "#fff",
          };

          return (
            <VerticalTimelineElement
              contentStyle={{
                background: "var(--bg-alt-card)",
                color: "var(--text-timeline-title)",
              }}
              contentArrowStyle={{
                borderRight: "7px solid var(--timeline-arrow)",
              }}
              key={element.id}
              date={element.date}
              dateClassName="date"
              iconStyle={iconStyle}
              icon={isWorkIcon ? <WorkIcon /> : <SchoolIcon />}
            >
              <h3 className="vertical-timeline-element-title">
                {element.title}
              </h3>
              <h5 className="vertical-timeline-element-subtitle">
                {element.location}
              </h5>
              {(() => {
                const entries = Array.isArray(element.description)
                  ? element.description
                  : [element.description];
                const isGrouped = entries.some(
                  (entry) => typeof entry === "object" && entry !== null
                );

                if (!isGrouped) {
                  return (
                    <ul className="timeline-description">
                      {entries.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  );
                }

                return (
                  <div className="timeline-description-groups">
                    {entries.map((group, idx) => (
                      <div className="timeline-group" key={idx}>
                        <h6 className="timeline-group-heading">
                          {group.heading}
                        </h6>
                        <ul className="timeline-description">
                          {group.items.map((point, itemIdx) => (
                            <li key={itemIdx}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </VerticalTimelineElement>
          );
        })}
      </VerticalTimeline>
    </div>
  );
}

export default TimeLine;
