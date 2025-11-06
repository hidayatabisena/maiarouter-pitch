import { useMemo, useState } from "react";
import Slide from "../deck/Slide";

const RAW_VIDEO_URL = "http://sena.smmall.cloud/MTc1OTI5MTAxMjUxOA";

export default function IframeDemoSlide() {
  const [videoError, setVideoError] = useState(false);

  const videoUrl = useMemo(() => {
    if (typeof window === "undefined") return RAW_VIDEO_URL;
    if (
      window.location.protocol === "https:" &&
      RAW_VIDEO_URL.startsWith("http://")
    ) {
      return RAW_VIDEO_URL.replace("http://", "https://");
    }
    return RAW_VIDEO_URL;
  }, []);

  return (
    <Slide printBreak>
      <h2 className="text-3xl font-semibold mb-6">Demo Fitur MAIA</h2>
      <div className="flex-1 rounded-2xl border border-white/10 bg-black/40 p-3 shadow-soft">
        {!videoError ? (
          <video
            key={videoUrl}
            className="h-full w-full rounded-xl bg-black"
            controls
            preload="metadata"
            playsInline
            controlsList="nodownload"
            onError={() => setVideoError(true)}
            crossOrigin="anonymous"
          >
            <source src={`${videoUrl}#t=0.1`} type="video/mp4" />
            Browser Anda tidak mendukung pemutaran video.
          </video>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/20 bg-maia-base/60 p-6 text-center text-sm text-white/70">
            <p>Video tidak dapat diputar langsung di browser ini.</p>
            <a
              href={RAW_VIDEO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-maia-accent/40 bg-maia-accent/10 px-4 py-2 text-maia-accent transition hover:bg-maia-accent/20"
            >
              Buka Video di Tab Baru
            </a>
          </div>
        )}
      </div>
    </Slide>
  );
}
