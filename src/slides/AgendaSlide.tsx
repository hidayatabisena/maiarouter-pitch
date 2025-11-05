import Slide from "../deck/Slide";
import Accent from "./Accent";

export default function AgendaSlide() {
  return (
    <Slide printBreak>
      <h2 className="text-3xl font-semibold mb-6">Agenda</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-white/90">
        <li className="panel p-4">
          • What is <Accent>MAIA Router</Accent>?
        </li>
        <li className="panel p-4">• Architecture &amp; Data Plane</li>
        <li className="panel p-4">• Policies: Cost, Latency, Quality</li>
        <li className="panel p-4">• Observability &amp; Feedback Loops</li>
        <li className="panel p-4">• Demo Embed</li>
        <li className="panel p-4">• Roadmap &amp; Q&amp;A</li>
      </ul>
    </Slide>
  );
}
