import { PropsWithChildren } from "react";
import LaserCanvas from "../components/LaserCanvas";

type ImageSlideProps = PropsWithChildren<{
  className?: string;
  printBreak?: boolean;
}>;

/**
 * Displays the MAIA Router hero image as the entire slide surface.
 */
export default function ImageSlide({
  className = "",
  printBreak = true,
}: ImageSlideProps) {
  return (
    <div
      className={`w-[1280px] max-w-[95vw] aspect-video mx-auto print:w-full print:max-w-none print:aspect-auto print:h-auto ${
        printBreak ? "print-page-break" : ""
      }`}
    >
      <div
        className={`relative w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-soft bg-black/60 ${className}`}
      >
        <img
          src="https://res.cloudinary.com/moyadev/image/upload/v1762307117/maia/ai-subscriptions_qbvmma.jpg"
          alt="MAIA AI Platform"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <LaserCanvas />
      </div>
    </div>
  );
}
