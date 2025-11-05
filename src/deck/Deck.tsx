import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
} from "react";
import { Maximize2, Minimize2, Printer, PrinterCheck } from "lucide-react";
import useHashIndex from "./useHashIndex";

type DeckProps = {
  slides: ComponentType[];
  total: number;
  printMode?: boolean;
  onTogglePrint?: () => void;
};

function useFullscreen(targetRef: React.RefObject<HTMLElement>) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handler = () => {
      const doc: any = document;
      const fullscreenEl =
        doc.fullscreenElement ||
        doc.webkitFullscreenElement ||
        doc.mozFullScreenElement ||
        doc.msFullscreenElement;
      setActive(fullscreenEl === targetRef.current);
    };

    document.addEventListener("fullscreenchange", handler);
    document.addEventListener("webkitfullscreenchange", handler as any);
    document.addEventListener("mozfullscreenchange", handler as any);
    document.addEventListener("MSFullscreenChange", handler as any);
    handler();
    return () => {
      document.removeEventListener("fullscreenchange", handler);
      document.removeEventListener("webkitfullscreenchange", handler as any);
      document.removeEventListener("mozfullscreenchange", handler as any);
      document.removeEventListener("MSFullscreenChange", handler as any);
    };
  }, [targetRef]);

  const request = useCallback(async () => {
    const el: any = targetRef.current;
    if (!el) return;
    if (el.requestFullscreen) return el.requestFullscreen();
    if (el.webkitRequestFullscreen) return el.webkitRequestFullscreen();
    if (el.mozRequestFullScreen) return el.mozRequestFullScreen();
    if (el.msRequestFullscreen) return el.msRequestFullscreen();
  }, [targetRef]);

  const exit = useCallback(async () => {
    const doc: any = document;
    if (doc.exitFullscreen) return doc.exitFullscreen();
    if (doc.webkitExitFullscreen) return doc.webkitExitFullscreen();
    if (doc.mozCancelFullScreen) return doc.mozCancelFullScreen();
    if (doc.msExitFullscreen) return doc.msExitFullscreen();
  }, []);

  const toggle = useCallback(async () => {
    if (active) await exit();
    else await request();
  }, [active, exit, request]);

  return { active, toggle };
}

export default function Deck({
  slides,
  total,
  printMode = false,
  onTogglePrint,
}: DeckProps) {
  const { index, setIndex, next, prev, first, last, max } = useHashIndex(total);
  const containerRef = useRef<HTMLDivElement>(null);
  const { active: fullscreenActive, toggle: toggleFullscreen } =
    useFullscreen(containerRef);

  useEffect(() => {
    if (printMode && fullscreenActive) {
      const doc: any = document;
      if (doc.exitFullscreen) {
        doc.exitFullscreen().catch(() => {});
      } else if (doc.webkitExitFullscreen) {
        doc.webkitExitFullscreen();
      } else if (doc.mozCancelFullScreen) {
        doc.mozCancelFullScreen();
      } else if (doc.msExitFullscreen) {
        doc.msExitFullscreen();
      }
    }
  }, [printMode, fullscreenActive]);

  const onKey = useCallback(
    (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag &&
        (tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          target?.isContentEditable)
      ) {
        return;
      }

      switch (event.key) {
        case "ArrowRight":
        case " ":
        case "l":
        case "L":
          event.preventDefault();
          if (!printMode) next();
          break;
        case "ArrowLeft":
        case "h":
        case "H":
          event.preventDefault();
          if (!printMode) prev();
          break;
        case "Home":
          event.preventDefault();
          if (!printMode) first();
          break;
        case "End":
          event.preventDefault();
          if (!printMode) last();
          break;
        case "p":
        case "P":
          event.preventDefault();
          onTogglePrint?.();
          break;
        case "f":
        case "F":
          event.preventDefault();
          toggleFullscreen();
          break;
      }
    },
    [first, last, next, prev, printMode, onTogglePrint, toggleFullscreen],
  );

  useEffect(() => {
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onKey]);

  useEffect(() => {
    containerRef.current?.focus();
  }, [index, printMode]);

  const progress = useMemo(() => {
    if (max <= 1) return 0;
    return (index / (max - 1)) * 100;
  }, [index, max]);

  const ActiveSlide = slides[index];

  return (
    <div
      ref={containerRef}
      tabIndex={-1}
      data-fullscreen={fullscreenActive ? "true" : "false"}
      className="min-h-screen flex flex-col bg-maia-base focus:outline-none focus-visible:outline-none"
    >
      <header className="print-hidden sticky top-0 z-20 backdrop-blur supports-[backdrop-filter]:bg-maia-base/60 bg-maia-base/80 border-b border-white/10">
        <div className="mx-auto max-w-6xl w-full px-4 py-2 flex items-center justify-between">
          <div className="text-sm text-white/80">
            Slide {Math.min(index + 1, total)} / {total}
          </div>
          <div className="flex items-center gap-2">
            <button
              className="btn-ghost"
              onClick={() => setIndex(0)}
              aria-label="First slide (Home)"
              title="First slide (Home)"
            >
              ⌂
            </button>
            <button
              className="btn-ghost"
              onClick={() => setIndex(index - 1)}
              aria-label="Previous (←/H)"
              title="Previous (← / H)"
              disabled={index <= 0 || printMode}
            >
              ←
            </button>
            <button
              className="btn-ghost"
              onClick={() => setIndex(index + 1)}
              aria-label="Next (→/Space/L)"
              title="Next (→ / Space / L)"
              disabled={index >= total - 1 || printMode}
            >
              →
            </button>
            <button
              className="btn flex items-center justify-center"
              onClick={() => onTogglePrint?.()}
              aria-pressed={printMode}
              aria-label="Toggle print mode (P)"
              title="Toggle print mode (P)"
            >
              {printMode ? (
                <PrinterCheck className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Printer className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="sr-only">
                {printMode ? "Exit print mode" : "Enter print mode"}
              </span>
            </button>
            <button
              className="btn flex items-center justify-center"
              onClick={() => toggleFullscreen()}
              aria-pressed={fullscreenActive}
              aria-label="Toggle fullscreen (F)"
              title="Toggle fullscreen (F)"
            >
              {fullscreenActive ? (
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="sr-only">
                {fullscreenActive ? "Exit fullscreen" : "Enter fullscreen"}
              </span>
            </button>
          </div>
        </div>
        <div className="mx-auto max-w-6xl w-full px-4 pb-2">
          <div className="progress">
            <div
              className="progress-bar"
              style={{ width: `${progress}%` }}
              aria-hidden="true"
            />
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center py-6">
        {!printMode ? (
          <div
            key={index}
            className="w-full animate-slide motion-reduce:animate-none"
          >
            <ActiveSlide />
          </div>
        ) : (
          <div className="w-full space-y-8">
            {slides.map((SlideComponent, i) => (
              <div key={i} className="w-full">
                <SlideComponent />
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="print-hidden sticky bottom-0 z-10 px-4 py-2 text-center text-xs text-white/50">
        MAIA AI Platform - Unified any LLMs into single dashboard • Use ←/→,
        Space, Home/End • P: Print • F: Fullscreen • L: Laser • S: Scribble
      </footer>
    </div>
  );
}
