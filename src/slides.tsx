import TitleSlide from "./slides/TitleSlide";
import AgendaSlide from "./slides/AgendaSlide";
import ArchitectureSlide from "./slides/ArchitectureSlide";
import LatencyCostSlide from "./slides/LatencyCostSlide";
import PoliciesSlide from "./slides/PoliciesSlide";
import IframeDemoSlide from "./slides/IframeDemoSlide";
import RoadmapSlide from "./slides/RoadmapSlide";
import ThanksSlide from "./slides/ThanksSlide";

export type SlideComponent = () => JSX.Element;

const slides: SlideComponent[] = [
  TitleSlide,
  AgendaSlide,
  ArchitectureSlide,
  LatencyCostSlide,
  PoliciesSlide,
  IframeDemoSlide,
  RoadmapSlide,
  ThanksSlide
];

export default slides;
