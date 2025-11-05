import { PropsWithChildren } from "react";
import LaserCanvas from "../components/LaserCanvas";

type SlideProps = PropsWithChildren<{
  className?: string;
  printBreak?: boolean;
}>;

export default function Slide({
  children,
  className = "",
  printBreak = true
}: SlideProps) {
  return (
    <div className="w-[1280px] max-w-[95vw] aspect-video mx-auto print:w-full print:max-w-none print:aspect-auto print:h-auto">
      <div
        className={`relative slide panel w-full h-full rounded-2xl shadow-soft p-10 flex flex-col justify-center overflow-hidden print:h-auto print:min-h-[720px] ${className} ${
          printBreak ? "print-page-break" : ""
        }`}
      >
        <div className="relative z-10 h-full w-full">{children}</div>
        <LaserCanvas />
      </div>
    </div>
  );
}
