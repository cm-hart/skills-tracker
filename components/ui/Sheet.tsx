"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** "sheet" slides up from the bottom (routine actions); "modal" centers (confirmations). */
  variant?: "sheet" | "modal";
  className?: string;
}

/**
 * Built on the native <dialog> element for its built-in focus trap, ESC
 * handling, and backdrop — rather than hand-rolling accessibility behavior.
 */
export function Sheet({
  open,
  onClose,
  title,
  children,
  variant = "sheet",
  className,
}: SheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    function handleClose() {
      onClose();
    }

    function handleBackdropClick(event: MouseEvent) {
      if (event.target === dialog) {
        onClose();
      }
    }

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("click", handleBackdropClick);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("click", handleBackdropClick);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      className={cn(
        "m-0 hidden h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-text-primary/40",
        variant === "modal"
          ? "open:flex open:items-center open:justify-center"
          : "open:block",
      )}
    >
      <div
        className={cn(
          "bg-surface text-text-primary flex flex-col",
          variant === "sheet"
            ? [
                "absolute inset-x-0 bottom-0 max-h-[85dvh] w-full rounded-t-xl border-t border-border shadow-lg",
                "motion-safe:animate-[slide-up_0.25s_ease-out]",
              ]
            : "relative mx-4 max-h-[85dvh] w-full max-w-md rounded-xl border border-border shadow-lg",
          className,
        )}
      >
        <div className="flex items-center justify-between border-b border-border-subtle px-6 py-4">
          <h2 className="font-heading text-lg text-text-primary">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-md p-1.5 text-text-tertiary hover:bg-bg-tertiary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M4 4L14 14M14 4L4 14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </dialog>
  );
}
