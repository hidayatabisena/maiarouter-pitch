import { PropsWithChildren } from "react";

type SlideProps = PropsWithChildren<{
  className?: string;
  printBreak?: boolean;
}>;

/**
 * Standard slide wrapper with 16:9 aspect, responsive sizing,
 * centered content, and themed panel surface.
 */
export default function Slide({
  children,
  className = "",
  printBreak = true
}: SlideProps) {
  return (
    <div className="w-[1280px] max-w-[95vw] aspect-video mx-auto print:w-full print:max-w-none print:aspect-auto print:h-auto">
      <div
        className={`slide panel w-full h-full rounded-2xl shadow-soft p-10 flex flex-col justify-center print:h-auto print:min-h-[720px] ${className} ${
          printBreak ? "print-page-break" : ""
        }`}
      >
        {children}
      </div>
    </div>
  );
}
