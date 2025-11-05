import TitleSlide from "./slides/TitleSlide";
import AgendaSlide from "./slides/AgendaSlide";
import ArchitectureSlide from "./slides/ArchitectureSlide";
import LatencyCostSlide from "./slides/LatencyCostSlide";
import PoliciesSlide from "./slides/PoliciesSlide";
import IframeDemoSlide from "./slides/IframeDemoSlide";
import RoadmapSlide from "./slides/RoadmapSlide";
import ThanksSlide from "./slides/ThanksSlide";

const slides = [
  <TitleSlide key="title" />,
  <AgendaSlide key="agenda" />,
  <ArchitectureSlide key="architecture" />,
  <LatencyCostSlide key="latency" />,
  <PoliciesSlide key="policies" />,
  <IframeDemoSlide key="iframe" />,
  <RoadmapSlide key="roadmap" />,
  <ThanksSlide key="thanks" />
];

export default slides;
