"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  label: string;
  closeLabel?: string;
  children: ReactNode;
}

/**
 * Full-screen dark overlay for showing media.
 */
export default function Lightbox({ isOpen, onClose, label, closeLabel, children }: LightboxProps) {
  const t = useTranslations();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={onClose}
      className="fixed inset-0 z-[1000000] flex items-center justify-center bg-black bg-opacity-90 p-4 sm:p-10"
    >
      <button
        ref={closeRef}
        type="button"
        aria-label={closeLabel ?? t("common.close")}
        onClick={onClose}
        className="absolute right-4 top-4 text-3xl leading-none text-white"
      >
        &times;
      </button>
      <div onClick={(e) => e.stopPropagation()} className="contents">
        {children}
      </div>
    </div>,
    document.body,
  );
}
