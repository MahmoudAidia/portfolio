import { useEffect } from "react";
import CloseIcon from "@mui/icons-material/Close";
import DownloadIcon from "@mui/icons-material/Download";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { AnimatePresence } from "framer-motion";
import Modal from "./Modal";
import "./DocumentModal.scss";

function isPdfFile(filePath = "") {
  return filePath.toLowerCase().split("?")[0].endsWith(".pdf");
}

function DocumentModal({
  isOpen,
  onClose,
  title,
  subtitle = null,
  fileUrl,
  verifyUrl = null,
  downloadName = null,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && fileUrl && (
        <Modal setOpen={onClose} className="doc-modal">
          <div className="doc-modal-header">
            <div className="doc-modal-title">
              <h3>{title}</h3>
              {subtitle && <span>{subtitle}</span>}
            </div>
            <div className="doc-modal-actions">
              {verifyUrl && (
                <a
                  href={verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="doc-modal-action"
                >
                  <span>Verify</span>
                  <OpenInNewIcon />
                </a>
              )}
              {downloadName && (
                <a
                  href={fileUrl}
                  download={downloadName}
                  className="doc-modal-action primary"
                >
                  <span>Download</span>
                  <DownloadIcon />
                </a>
              )}
              <a
                href={fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="doc-modal-action"
              >
                <span>Open</span>
                <OpenInNewIcon />
              </a>
              <button
                type="button"
                aria-label={`Close ${title}`}
                className="doc-modal-close"
                onClick={onClose}
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          <div className="doc-modal-body">
            {isPdfFile(fileUrl) ? (
              <iframe
                src={`${fileUrl}#view=FitH`}
                title={title}
                className="doc-viewer-pdf"
              />
            ) : (
              <img src={fileUrl} alt={title} className="doc-viewer-img" />
            )}
          </div>
        </Modal>
      )}
    </AnimatePresence>
  );
}

export default DocumentModal;
