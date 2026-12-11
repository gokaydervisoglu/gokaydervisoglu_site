"use client";

import { useEffect, useCallback, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./CertificateModal.module.scss";

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  imageUrl: string;
  verifyUrl: string;
  verifyText?: string;
  imageErrorText?: string;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  title,
  imageUrl,
  verifyUrl,
  verifyText = "Verify certificate",
  imageErrorText = "The certificate image could not be loaded. You can view it on the verification page.",
}) => {
  // Portals need document.body, which only exists after mount.
  const [mounted, setMounted] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleEscKey = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.addEventListener("keydown", handleEscKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, handleEscKey]);

  if (!isOpen || !mounted) return null;

  // Render on document.body so no transformed or animated ancestor on the
  // page can turn position: fixed into a clipped, off-screen box (iOS Safari).
  return createPortal(
    <div
      className={styles.modal}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className={styles.modalContent}>
        <button className={styles.closeButton} onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className={styles.certificateContainer}>
          {imageFailed ? (
            <p className={styles.imageError}>{imageErrorText}</p>
          ) : (
            <img
              src={imageUrl}
              alt={title}
              className={styles.certificateImage}
              onError={() => setImageFailed(true)}
            />
          )}
        </div>
        <div className={styles.verifyLinkContainer}>
          <a
            href={verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.verifyLink}
          >
            {verifyText} ↗
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default CertificateModal;
