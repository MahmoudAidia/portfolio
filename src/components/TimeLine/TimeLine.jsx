import WorkIcon from "../../UI/WorkIcon";
import SchoolIcon from "../../UI/SchoolIcon";
import timeLineElements from "./timeLineElements";
import "./TimeLine.scss";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import "./TimeLine.scss";
import "react-vertical-timeline-component/style.min.css";
const headingStyle = {};
function TimeLine() {
  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          paddingTop: "50px",
          marginBottom: "50px",
          color: "# ",
        }}>
        Experience & Education
      </h1>
      <VerticalTimeline>
        {timeLineElements.map((element) => {
          let isWorkIcon = element.icon === "work";
          let workIconStyles = { background: "#0EC47E" };
          let schoolIconStyles = { background: "#5550FF" };
          return (
            <VerticalTimelineElement
              contentStyle={{
                background: "#121A1C",
                color: "#fff",
              }}
              contentArrowStyle={{
                borderRight: "7px solid #000",
              }}
              key={element.id}
              date={element.date}
              dateClassName="date"
              iconStyle={isWorkIcon ? workIconStyles : schoolIconStyles}
              icon={element.icon === "work" ? <WorkIcon /> : <SchoolIcon />}>
              <h3
                style={{ color: "#AAAAAA" }}
                className="vertical-timeline-element-title">
                {element.title}
              </h3>
              <h5
                style={{ color: "#AAAAAA" }}
                className="vertical-timeline-element-subtitle">
                {element.location}
              </h5>
              <p
                style={{
                  color: "#AAAAAA",
                  fontWeight: "300",
                  fontSize: "16px",
                }}
                id="description">
                {element.description}
              </p>
            </VerticalTimelineElement>
          );
        })}
      </VerticalTimeline>
    </div>
  );
}

export default TimeLine;
