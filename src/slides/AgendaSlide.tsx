import Slide from "../deck/Slide";
import Accent from "./Accent";

export default function AgendaSlide() {
  return (
    <Slide printBreak>
      <h2 className="text-3xl font-semibold mb-6">Agenda</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-white/90">
        <li className="panel p-4">
          • What is <Accent>MAIA Router</Accent>?
        </li>
        <li className="panel p-4">• Architecture &amp; Data Plane</li>
        <li className="panel p-4">• Policies: Cost, Latency, Quality</li>
      </ul>
      <div className="mt-6">
        <img
          src="https://res.cloudinary.com/moyadev/image/upload/v1762307117/maia/ai-subscriptions_qbvmma.jpg"
          alt="MAIA Router subscription orchestration overview"
          className="w-full max-h-[360px] object-cover object-top rounded-2xl border border-white/10 shadow-soft"
          loading="lazy"
        />
      </div>
    </Slide>
  );
}
