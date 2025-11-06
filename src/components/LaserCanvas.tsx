import { useEffect, useMemo, useRef, useState } from "react";

type Mode = "laser" | "scribble";

type Hotkeys = {
  laser?: string;
  scribble?: string;
  clear?: string;
  toggleEnabled?: string;
};

type LaserCanvasProps = {
  initialMode?: Mode;
  laserFadeMs?: number;
  laserRadius?: number;
  laserColor?: string;
  scribbleWidth?: number;
  scribbleColor?: string;
  visible?: boolean;
  zIndex?: number;
  hotkeys?: Hotkeys;
};

type LaserPoint = { x: number; y: number; t: number };
type ScribblePoint = { x: number; y: number };
type Scribble = { points: ScribblePoint[]; width: number; color: string };

const TOOLBAR_SELECTOR = "[data-laser-toolbar]";
const INTERACTIVE_TAGS = new Set(["INPUT", "TEXTAREA", "SELECT", "BUTTON"]);

const isEditableElement = (element: HTMLElement | null) => {
  if (!element) return false;
  if (INTERACTIVE_TAGS.has(element.tagName)) return true;
  return Boolean(
    element.getAttribute("contenteditable") ||
      element.closest("[contenteditable=true]")
  );
};

const parseColor = (color: string) => {
  const trimmed = color.trim();
  const hexMatch = trimmed.match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  if (hexMatch) {
    let hex = hexMatch[1];
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("");
    }
    const int = parseInt(hex, 16);
    return {
      r: (int >> 16) & 255,
      g: (int >> 8) & 255,
      b: int & 255
    };
  }

  const rgbMatch = trimmed.match(
    /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i
  );
  if (rgbMatch) {
    return {
      r: Number(rgbMatch[1]),
      g: Number(rgbMatch[2]),
      b: Number(rgbMatch[3])
    };
  }

  return { r: 255, g: 77, b: 79 };
};

const LaserCanvas = ({
  initialMode = "laser",
  laserFadeMs = 800,
  laserRadius = 8,
  laserColor = "#FF4D4F",
  scribbleWidth = 5,
  scribbleColor = "#8AC44B",
  visible = true,
  zIndex = 60,
  hotkeys
}: LaserCanvasProps) => {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [isEnabled, setIsEnabled] = useState(false);
  const [scribbleCount, setScribbleCount] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const laserPointsRef = useRef<LaserPoint[]>([]);
  const scribblesRef = useRef<Scribble[]>([]);
  const activeStrokeRef = useRef<Scribble | null>(null);
  const pointerActiveRef = useRef(false);
  const dprRef = useRef<number>(window.devicePixelRatio || 1);
  const animationFrameRef = useRef<number>();
  const fadeRef = useRef(laserFadeMs);
  const radiusRef = useRef(laserRadius);
  const laserRgbRef = useRef(parseColor(laserColor));

  const resolvedHotkeys = useMemo(
    () => ({
      laser: (hotkeys?.laser ?? "l").toLowerCase(),
      scribble: (hotkeys?.scribble ?? "s").toLowerCase(),
      clear: (hotkeys?.clear ?? "c").toLowerCase(),
      toggleEnabled: hotkeys?.toggleEnabled ?? "Escape"
    }),
    [hotkeys]
  );

  useEffect(() => {
    fadeRef.current = laserFadeMs;
  }, [laserFadeMs]);

  useEffect(() => {
    radiusRef.current = laserRadius;
  }, [laserRadius]);

  useEffect(() => {
    laserRgbRef.current = parseColor(laserColor);
  }, [laserColor]);

  useEffect(() => {
    if (!visible) return;

    const canvas = canvasRef.current;
    const host = containerRef.current;
    if (!canvas || !host) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      dprRef.current = dpr;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    window.addEventListener("resize", resize);
    window.addEventListener("orientationchange", resize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("orientationchange", resize);
    };
  }, [visible]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!visible || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      const dpr = dprRef.current;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      ctx.clearRect(0, 0, width, height);

      for (const stroke of scribblesRef.current) {
        if (stroke.points.length === 0) continue;
        ctx.beginPath();
        ctx.lineWidth = stroke.width;
        ctx.strokeStyle = stroke.color;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        const [first, ...rest] = stroke.points;
        ctx.moveTo(first.x, first.y);
        for (const point of rest) {
          ctx.lineTo(point.x, point.y);
        }
        if (stroke.points.length === 1) {
          ctx.lineTo(first.x + 0.01, first.y + 0.01);
        }
        ctx.stroke();
      }

      const now = performance.now();
      const fadeMs = fadeRef.current;
      const radius = radiusRef.current;
      const { r, g, b } = laserRgbRef.current;

      const nextPoints: LaserPoint[] = [];
      for (const point of laserPointsRef.current) {
        const age = now - point.t;
        if (age >= fadeMs) continue;

        const alpha = 1 - age / fadeMs;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.35})`;
        ctx.arc(point.x, point.y, radius * 2.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
        ctx.fill();

        nextPoints.push(point);
      }
      laserPointsRef.current = nextPoints;

      animationFrameRef.current = window.requestAnimationFrame(draw);
    };

    animationFrameRef.current = window.requestAnimationFrame(draw);
    return () => {
      if (animationFrameRef.current) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [visible, scribbleColor, scribbleWidth]);

  useEffect(() => {
    if (!visible) return;

    const host = containerRef.current;
    if (!host) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const previousTouchAction = host.style.touchAction;
    host.style.touchAction = "none";

    const toLocal = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
      };
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!isEnabled) return;
      if (event.button !== 0 && event.pointerType !== "touch") return;
      const target = event.target as HTMLElement | null;
      if (target?.closest(TOOLBAR_SELECTOR)) return;

      pointerActiveRef.current = true;
      host.setPointerCapture(event.pointerId);
      event.preventDefault();

      const point = toLocal(event);
      if (mode === "laser") {
        laserPointsRef.current.push({ ...point, t: performance.now() });
      } else {
        const stroke: Scribble = {
          points: [point],
          width: scribbleWidth,
          color: scribbleColor
        };
        scribblesRef.current = [...scribblesRef.current, stroke];
        activeStrokeRef.current = stroke;
        setScribbleCount(scribblesRef.current.length);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!pointerActiveRef.current || !isEnabled) return;
      event.preventDefault();
      const point = toLocal(event);

      if (mode === "laser") {
        laserPointsRef.current.push({ ...point, t: performance.now() });
      } else {
        const stroke = activeStrokeRef.current;
        if (stroke) {
          const last = stroke.points[stroke.points.length - 1];
          if (
            !last ||
            Math.hypot(point.x - last.x, point.y - last.y) >= 1.5
          ) {
            stroke.points.push(point);
          }
        }
      }
    };

    const finishPointer = (event: PointerEvent) => {
      if (!pointerActiveRef.current) return;
      pointerActiveRef.current = false;
      try {
        host.releasePointerCapture(event.pointerId);
      } catch {
        // ignore
      }
      if (mode !== "laser") {
        activeStrokeRef.current = null;
      }
    };

    const cancelPointer = () => {
      pointerActiveRef.current = false;
      activeStrokeRef.current = null;
    };

    host.addEventListener("pointerdown", handlePointerDown, { passive: false });
    host.addEventListener("pointermove", handlePointerMove, { passive: false });
    host.addEventListener("pointerup", finishPointer, { passive: false });
    host.addEventListener("pointerleave", finishPointer, {
      passive: false
    });
    host.addEventListener("pointercancel", cancelPointer, { passive: false });

    return () => {
      host.removeEventListener("pointerdown", handlePointerDown);
      host.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerup", finishPointer);
      host.removeEventListener("pointerleave", finishPointer);
      host.removeEventListener("pointercancel", cancelPointer);
      host.style.touchAction = previousTouchAction;
    };
  }, [mode, isEnabled, visible, scribbleColor, scribbleWidth]);

  useEffect(() => {
    if (!visible) return;

    const handleKey = (event: KeyboardEvent) => {
      if (isEditableElement(event.target as HTMLElement | null)) return;

      const key = event.key.toLowerCase();
      if (key === resolvedHotkeys.laser) {
        event.preventDefault();
        setMode("laser");
        return;
      }
      if (key === resolvedHotkeys.scribble) {
        event.preventDefault();
        setMode("scribble");
        return;
      }
      if (key === resolvedHotkeys.clear) {
        if (scribblesRef.current.length === 0) return;
        event.preventDefault();
        scribblesRef.current = [];
        setScribbleCount(0);
        return;
      }
      if (event.key === resolvedHotkeys.toggleEnabled) {
        event.preventDefault();
        setIsEnabled((prev) => !prev);
        pointerActiveRef.current = false;
        activeStrokeRef.current = null;
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [visible, resolvedHotkeys]);

  if (!visible) {
    return null;
  }

  const overlayActive = isEnabled;
  const cursorClass = overlayActive
    ? mode === "laser"
      ? "cursor-none"
      : "cursor-crosshair"
    : "cursor-default";

  const clearScribbles = () => {
    scribblesRef.current = [];
    activeStrokeRef.current = null;
    setScribbleCount(0);
  };

  return (
    <>
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex }}>
        <div
          ref={containerRef}
          className={`absolute inset-0 ${cursorClass}`}
          style={{
            pointerEvents: overlayActive ? "auto" : "none",
            touchAction: overlayActive ? "none" : undefined
          }}
        >
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        </div>
      </div>

      <div
        data-laser-toolbar
        className="pointer-events-auto absolute top-4 right-4 flex items-center gap-1 rounded-lg border border-white/10 bg-slate-900/85 px-2.5 py-1.5 text-xs text-white shadow-lg backdrop-blur"
        style={{ zIndex: zIndex + 1 }}
      >
        <button
          type="button"
          className={`rounded-md px-2 py-1 transition ${
            mode === "laser"
              ? "bg-red-500/20 text-red-200 border border-red-400/40"
              : "border border-white/10 bg-white/5 text-white/80"
          }`}
          onClick={() => {
            setMode("laser");
            setIsEnabled(true);
          }}
          title="Laser mode (L)"
        >
          Laser
        </button>
        <button
          type="button"
          className={`rounded-md px-2 py-1 transition ${
            mode === "scribble"
              ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40"
              : "border border-white/10 bg-white/5 text-white/80"
          }`}
          onClick={() => {
            setMode("scribble");
            setIsEnabled(true);
          }}
          title="Scribble mode (S)"
        >
          Scribble
        </button>
        <span className="mx-1 h-4 w-px bg-white/20" />
        <button
          type="button"
          className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-white/80 transition enabled:hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          onClick={clearScribbles}
          disabled={scribbleCount === 0}
          title="Clear scribbles (C)"
        >
          Clear
        </button>
        <span className="mx-1 h-4 w-px bg-white/20" />
        <button
          type="button"
          className={`rounded-md border px-2 py-1 transition ${
            overlayActive
              ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
              : "border-white/10 bg-white/5 text-white/60"
          }`}
          onClick={() => setIsEnabled((value) => !value)}
          title="Enable / Disable overlay (Esc)"
        >
          {overlayActive ? "Disable" : "Enable"}
        </button>
      </div>
    </>
  );
};

export default LaserCanvas;
