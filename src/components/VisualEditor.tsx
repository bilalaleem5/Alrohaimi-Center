import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { Link, useRouterState } from "@tanstack/react-router";
import { Pencil, Image as ImageIcon, Check, X, RotateCcw, MousePointer, ArrowLeft } from "lucide-react";
import { useCms } from "../lib/cms-store";

const EDITABLE_TEXT_SELECTOR =
  "h1, h2, h3, h4, h5, h6, p, blockquote, li, span, a, button, strong";

function isLeafTextElement(el: Element): el is HTMLElement {
  if (!(el instanceof HTMLElement)) return false;
  if (el.closest("[data-visual-editor-ui]")) return false;
  if (el.closest("svg")) return false;
  if (["INPUT", "TEXTAREA", "SELECT", "OPTION", "CODE", "PRE", "SCRIPT", "STYLE"].includes(el.tagName)) {
    return false;
  }
  if (el.children.length > 0) return false;
  const text = el.textContent?.trim() || "";
  return text.length > 0 && text.length < 1200;
}

export function VisualEditor() {
  const cms = useCms();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const [interactionMode, setInteractionMode] = useState<"edit" | "navigate">("edit");
  const [editingText, setEditingText] = useState<{
    original: string;
    current: string;
  } | null>(null);
  const [editingImage, setEditingImage] = useState<{
    originalSrc: string;
    currentSrc: string;
    alt: string;
  } | null>(null);

  // 1. Apply saved text & image overrides across the entire site
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (pathname.startsWith("/admin")) return;

    const applyOverrides = () => {
      // Apply image overrides
      const imgs = document.querySelectorAll("img");
      imgs.forEach((img) => {
        if (img.closest("[data-visual-editor-ui]")) return;
        let origSrc = img.getAttribute("data-cms-orig-src");
        if (!origSrc) {
          origSrc = img.getAttribute("src") || img.src;
          if (origSrc) img.setAttribute("data-cms-orig-src", origSrc);
        }
        if (!origSrc) return;
        const override = cms.state.imageOverrides[origSrc];
        if (override && img.getAttribute("src") !== override) {
          img.src = override;
        } else if (!override && img.getAttribute("src") !== origSrc) {
          img.src = origSrc;
        }
      });

      // Apply text overrides
      const els = document.querySelectorAll(EDITABLE_TEXT_SELECTOR);
      els.forEach((el) => {
        if (!isLeafTextElement(el)) return;
        let origText = el.getAttribute("data-cms-orig-text");
        if (!origText) {
          origText = el.textContent?.trim() || "";
          if (origText) el.setAttribute("data-cms-orig-text", origText);
        }
        if (!origText) return;
        const override = cms.state.textOverrides[origText];
        if (override !== undefined && el.textContent?.trim() !== override) {
          el.textContent = override;
        } else if (override === undefined && el.textContent?.trim() !== origText) {
          el.textContent = origText;
        }
      });
    };

    applyOverrides();

    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new MutationObserver(() => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(applyOverrides, 120);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      if (timer) clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname, cms.state.textOverrides, cms.state.imageOverrides]);

  // 2. Click-to-edit interceptor when Visual Editor Mode is active
  useEffect(() => {
    if (!cms.visualEditMode || interactionMode !== "edit" || pathname.startsWith("/admin")) {
      return;
    }

    const handleClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target) return;
      if (target.closest("[data-visual-editor-ui]")) return;

      // Check if clicked an image
      const img = target.closest("img");
      if (img && !img.closest("[data-visual-editor-ui]")) {
        e.preventDefault();
        e.stopPropagation();
        const origSrc = img.getAttribute("data-cms-orig-src") || img.getAttribute("src") || img.src;
        const currentSrc = cms.state.imageOverrides[origSrc] || origSrc;
        setEditingImage({
          originalSrc: origSrc,
          currentSrc,
          alt: img.alt || "Image",
        });
        return;
      }

      // Check if clicked a leaf text element (or find nearest leaf inside target)
      let textEl: HTMLElement | null = null;
      if (isLeafTextElement(target)) {
        textEl = target;
      } else {
        const candidate = target.closest(EDITABLE_TEXT_SELECTOR);
        if (candidate && isLeafTextElement(candidate)) {
          textEl = candidate;
        }
      }

      if (textEl) {
        e.preventDefault();
        e.stopPropagation();
        const origText = textEl.getAttribute("data-cms-orig-text") || textEl.textContent?.trim() || "";
        const current = cms.state.textOverrides[origText] ?? origText;
        setEditingText({
          original: origText,
          current,
        });
      }
    };

    window.addEventListener("click", handleClick, true);
    return () => window.removeEventListener("click", handleClick, true);
  }, [cms.visualEditMode, interactionMode, pathname, cms.state.textOverrides, cms.state.imageOverrides]);

  if (!cms.visualEditMode || pathname.startsWith("/admin") || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div data-visual-editor-ui="true">
      {/* Subtle visual cue style when Edit Mode is active */}
      {interactionMode === "edit" && (
        <style>{`
          main h1:hover, main h2:hover, main h3:hover, main h4:hover,
          main p:hover, main blockquote:hover, main li:hover, main img:hover {
            outline: 2px dashed #b88a3b !important;
            outline-offset: 3px !important;
            cursor: pointer !important;
          }
        `}</style>
      )}

      {/* Floating Bottom Admin Bar */}
      <div className="fixed bottom-5 left-1/2 z-[998] flex -translate-x-1/2 flex-wrap items-center gap-2 rounded-full border border-[#b88a3b]/40 bg-[#0c1836] px-4 py-2.5 text-xs text-white shadow-2xl">
        <span className="flex items-center gap-1.5 font-bold text-[#dfbe7a]">
          <Pencil size={13} />
          <span>Visual Editor</span>
        </span>
        <span className="hidden sm:inline text-white/30">|</span>
        <button
          type="button"
          onClick={() => setInteractionMode((m) => (m === "edit" ? "navigate" : "edit"))}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-bold transition ${
            interactionMode === "edit"
              ? "bg-[#b88a3b] text-white"
              : "bg-white/10 text-white hover:bg-white/20"
          }`}
        >
          <MousePointer size={12} />
          <span>{interactionMode === "edit" ? "Click-to-Edit: ON" : "Navigate Mode (Click links)"}</span>
        </button>
        <Link
          to="/admin"
          onClick={() => cms.setVisualEditMode(false)}
          className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-bold text-white hover:bg-white/20"
        >
          <ArrowLeft size={12} />
          <span>Admin</span>
        </Link>
        <button
          type="button"
          onClick={() => cms.setVisualEditMode(false)}
          className="rounded-full bg-rose-500/20 px-3 py-1 font-bold text-rose-200 hover:bg-rose-500/30"
        >
          Exit
        </button>
      </div>

      {/* Text Edit Modal */}
      {editingText && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#070f24]/70 p-4 backdrop-blur-sm">
          <form
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              cms.setTextOverride(editingText.original, editingText.current);
              setEditingText(null);
            }}
            className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl md:p-8 text-[#0c1836]"
          >
            <div className="flex items-center justify-between border-b border-[#0c1836]/10 pb-3">
              <h3 className="font-display text-lg font-bold">Edit Website Text</h3>
              <button
                type="button"
                onClick={() => setEditingText(null)}
                className="grid size-8 place-items-center rounded-full bg-[#fbf9f5]"
              >
                <X size={16} />
              </button>
            </div>
            <p className="mt-3 text-[11px] font-mono text-[#4e5e7b]">
              Original: <span className="italic">{editingText.original.slice(0, 140)}</span>
            </p>
            <textarea
              required
              rows={4}
              value={editingText.current}
              onChange={(e) => setEditingText({ ...editingText, current: e.target.value })}
              className="mt-3 w-full rounded-xl border border-[#0c1836]/15 bg-[#fbf9f5] p-3 text-sm text-[#0c1836] outline-none focus:border-[#b88a3b]"
            />
            <div className="mt-4 flex flex-wrap justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  cms.removeTextOverride(editingText.original);
                  setEditingText(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#0c1836]/15 px-4 py-2 text-xs font-bold text-[#0c1836]"
              >
                <RotateCcw size={13} /> Restore Original
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0c1836] px-5 py-2 text-xs font-bold text-[#dfbe7a]"
              >
                <Check size={14} /> Save Text
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Image Replace Modal */}
      {editingImage && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#070f24]/70 p-4 backdrop-blur-sm">
          <form
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              cms.setImageOverride(editingImage.originalSrc, editingImage.currentSrc);
              setEditingImage(null);
            }}
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl md:p-8 text-[#0c1836]"
          >
            <div className="flex items-center justify-between border-b border-[#0c1836]/10 pb-3">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                <ImageIcon size={18} className="text-[#b88a3b]" />
                <span>Replace Image</span>
              </h3>
              <button
                type="button"
                onClick={() => setEditingImage(null)}
                className="grid size-8 place-items-center rounded-full bg-[#fbf9f5]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-4 flex justify-center rounded-2xl border border-[#0c1836]/10 bg-[#fbf9f5] p-3">
              <img
                src={editingImage.currentSrc}
                alt={editingImage.alt}
                className="max-h-48 rounded-xl object-contain"
              />
            </div>

            <div className="mt-4 space-y-3">
              <label className="block text-xs font-bold">
                Image URL
                <input
                  required
                  value={editingImage.currentSrc}
                  onChange={(e) => setEditingImage({ ...editingImage, currentSrc: e.target.value })}
                  className="mt-1.5 h-10 w-full rounded-xl border border-[#0c1836]/15 bg-[#fbf9f5] px-3 text-xs"
                />
              </label>
              <label className="block text-xs font-bold">
                Or Upload New Image File
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      if (typeof reader.result === "string") {
                        setEditingImage((prev) =>
                          prev ? { ...prev, currentSrc: reader.result as string } : prev,
                        );
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                  className="mt-1.5 block w-full text-xs text-[#4e5e7b] file:mr-3 file:rounded-lg file:border-0 file:bg-[#0c1836] file:px-3 py-1.5 file:text-xs file:font-bold file:text-[#dfbe7a]"
                />
              </label>
            </div>

            <div className="mt-5 flex flex-wrap justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  cms.removeImageOverride(editingImage.originalSrc);
                  setEditingImage(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#0c1836]/15 px-4 py-2 text-xs font-bold text-[#0c1836]"
              >
                <RotateCcw size={13} /> Restore Original
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0c1836] px-5 py-2 text-xs font-bold text-[#dfbe7a]"
              >
                <Check size={14} /> Save Image
              </button>
            </div>
          </form>
        </div>
      )}
    </div>,
    document.body,
  );
}
