import Slide from "../deck/Slide";

export default function RoadmapSlide() {
  return (
    <Slide printBreak>
      <h2 className="text-3xl font-semibold mb-6">Roadmap</h2>
      <ul className="space-y-3 text-white/90">
        <li className="panel p-4">• Evaluators API and red-teaming harness</li>
        <li className="panel p-4">• Retries with semantic de-duplication</li>
        <li className="panel p-4">• Built-in prompt registry &amp; variants</li>
        <li className="panel p-4">• Provider health scoring &amp; drift alerts</li>
      </ul>
    </Slide>
  );
}
