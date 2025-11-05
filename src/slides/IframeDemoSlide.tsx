import Slide from "../deck/Slide";
import IframeSlide from "../components/IframeSlide";

export default function IframeDemoSlide() {
  return (
    <Slide printBreak>
      <h2 className="text-3xl font-semibold mb-6">Embedded Demo</h2>
      <IframeSlide
        title="Docs (example.com)"
        src="https://example.com"
        className="flex-1"
      />
    </Slide>
  );
}
