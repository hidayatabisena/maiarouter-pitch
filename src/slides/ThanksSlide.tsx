import Slide from "../deck/Slide";
import Accent from "./Accent";

export default function ThanksSlide() {
  return (
    <Slide printBreak={false}>
      <div className="h-full flex flex-col items-center justify-center text-center gap-4">
        <h2 className="text-4xl font-semibold">
          Thanks from <Accent>MAIA Router</Accent>
        </h2>
        <p className="text-white/70">
          Questions? Feedback? Ping the team. Happy routing.
        </p>
        <div className="mt-2 text-xs text-white/50">
          Print this deck: press P • One slide per page
        </div>
      </div>
    </Slide>
  );
}
