import Slide from "../deck/Slide";

export default function PoliciesSlide() {
  return (
    <Slide printBreak>
      <h2 className="text-3xl font-semibold mb-6">Routing Policies</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="panel p-4">
          <div className="text-sm text-white/60 mb-1">Policy</div>
          <div className="text-white font-medium">maia.low_latency</div>
          <div className="text-xs text-white/60 mt-2">
            Hedge early, cut slow, prefer minimum effective context.
          </div>
        </div>
        <div className="panel p-4">
          <div className="text-sm text-white/60 mb-1">Policy</div>
          <div className="text-white font-medium">maia.cost_saver</div>
          <div className="text-xs text-white/60 mt-2">
            Route to mid-tier models with burst to premium on failure.
          </div>
        </div>
        <div className="panel p-4">
          <div className="text-sm text-white/60 mb-1">Policy</div>
          <div className="text-white font-medium">maia.quality_bias</div>
          <div className="text-xs text-white/60 mt-2">
            Favor top models for critical prompts; shrink context adaptively.
          </div>
        </div>
      </div>
    </Slide>
  );
}
