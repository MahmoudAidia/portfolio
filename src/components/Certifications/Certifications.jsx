import { useEffect, useMemo, useState } from "react";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import CloseIcon from "@mui/icons-material/Close";
import { AnimatePresence, motion } from "framer-motion";
import FilterItem from "../../UI/FilterItem";
import Modal from "../../UI/Modal";
import { certificationsList } from "../../data/certifications";
import { EASE_OUT_EXPO, VIEWPORT_ONCE, fadeInUp } from "../../utils/motion";
import "./Certifications.scss";

const filters = ["All", "Certifications", "Courses"];

function isPdfFile(filePath = "") {
  return filePath.toLowerCase().split("?")[0].endsWith(".pdf");
}

function Certifications() {
  const [filter, setFilter] = useState("All");
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  useEffect(() => {
    if (!selectedCertificate) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedCertificate]);

  const filteredItems = useMemo(() => {
    if (filter === "All") return certificationsList;
    if (filter === "Certifications") {
      return certificationsList.filter((item) => item.type === "Certification");
    }
    return certificationsList.filter((item) => item.type === "Course");
  }, [filter]);

  const handleCloseModal = () => setSelectedCertificate(null);

  return (
    <section className="certifications" id="certifications-sec">
      <motion.div
        className="certifications-heading"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        <h2>Courses &amp; Certifications</h2>
        <p>Continuous learning across infrastructure, networking, and modern web technologies.</p>
      </motion.div>

      <motion.div
        className="cert-filters"
        variants={fadeInUp}
        custom={0.1}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        {filters.map((item) => (
          <FilterItem
            key={item}
            text={item}
            setFilter={setFilter}
            filter={filter}
            layoutId="active-cert-filter"
          />
        ))}
      </motion.div>

      <motion.div
        layout
        className={`cert-grid ${filteredItems.length === 1 ? "single" : ""}`}
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, idx) => {
              const isCert = item.type === "Certification";
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.06, 0.25),
                    ease: EASE_OUT_EXPO,
                  }}
                  whileHover={{ y: -8 }}
                  className="cert-card"
                >
                  <div className="cert-card-top">
                    <span className="cert-icon">
                      {isCert ? <WorkspacePremiumIcon /> : <MenuBookIcon />}
                    </span>
                    <span className="cert-badge">{item.type}</span>
                    {item.status && (
                      <span className="cert-status">{item.status}</span>
                    )}
                    {item.date && (
                      <span className="cert-date">
                        <CalendarTodayIcon />
                        {item.date}
                      </span>
                    )}
                  </div>

                  <h3>{item.title}</h3>
                  {item.issuer && <h4>{item.issuer}</h4>}
                  <p>{item.description}</p>

                  {item.skills?.length > 0 && (
                    <div className="cert-skills">
                      {item.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  )}

                  {item.status !== "In Progress" &&
                    item.hasCertificate !== false &&
                    (item.certificateFile ? (
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedCertificate(item)}
                        className="cert-link"
                      >
                        <span>View Certificate</span>
                        <ArrowOutwardIcon />
                      </motion.button>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="cert-link is-disabled"
                        title="Certificate file not added yet"
                      >
                        <span>View Certificate</span>
                        <ArrowOutwardIcon />
                      </button>
                    ))}
                </motion.article>
              );
            })
          ) : (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="cert-empty"
            >
              No courses added yet.
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selectedCertificate && (
          <Modal setOpen={handleCloseModal} className="cert-modal">
            <div className="cert-modal-header">
              <div className="cert-modal-title">
                <h3>{selectedCertificate.title}</h3>
                {selectedCertificate.issuer && (
                  <span>{selectedCertificate.issuer}</span>
                )}
              </div>
              <div className="cert-modal-actions">
                {selectedCertificate.credentialUrl && (
                  <a
                    href={selectedCertificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-modal-action"
                  >
                    <span>Verify</span>
                    <OpenInNewIcon />
                  </a>
                )}
                <a
                  href={selectedCertificate.certificateFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-modal-action"
                >
                  <span>Open</span>
                  <OpenInNewIcon />
                </a>
                <button
                  type="button"
                  aria-label="Close certificate preview"
                  className="cert-modal-close"
                  onClick={handleCloseModal}
                >
                  <CloseIcon />
                </button>
              </div>
            </div>

            <div className="cert-modal-body">
              {isPdfFile(selectedCertificate.certificateFile) ? (
                <iframe
                  src={`${selectedCertificate.certificateFile}#view=FitH`}
                  title={selectedCertificate.title}
                  className="cert-viewer-pdf"
                />
              ) : (
                <img
                  src={selectedCertificate.certificateFile}
                  alt={selectedCertificate.title}
                  className="cert-viewer-img"
                />
              )}
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Certifications;
