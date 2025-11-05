type IframeSlideProps = {
  src: string;
  title?: string;
  className?: string;
};

/**
 * Accessible iframe slide with safe defaults.
 * Note: sandbox is restrictive by default; adjust if your embed requires more.
 */
export default function IframeSlide({
  src,
  title,
  className = ""
}: IframeSlideProps) {
  const a11yTitle = title || "Embedded content";
  return (
    <div className={`w-full h-full flex flex-col ${className}`}>
      <div className="mb-3 text-sm text-white/70">{a11yTitle}</div>
      <div className="flex-1 rounded-xl overflow-hidden border border-white/10 bg-black/40">
        <iframe
          title={a11yTitle}
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox=""
          allowFullScreen
          className="w-full h-full"
        />
      </div>
      <div className="mt-3 text-xs text-white/50">
        Tip: Update src in slides.tsx to point at your demo.
      </div>
    </div>
  );
}
