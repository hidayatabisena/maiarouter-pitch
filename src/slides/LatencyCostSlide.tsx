import Slide from "../deck/Slide";

export default function LatencyCostSlide() {
  return (
    <Slide printBreak>
      <h2 className="text-3xl font-semibold mb-6">Latency &amp; Cost Model</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="panel p-5">
          <h3 className="text-white/90 font-medium mb-2">Adaptive Timeouts</h3>
          <p className="text-white/70 text-sm">
            Percentile-based SLAs per route. Slow replicas trigger hedging to
            faster providers. Backpressure prevents cascading failure.
          </p>
        </div>
        <div className="panel p-5">
          <h3 className="text-white/90 font-medium mb-2">Cost Guardrails</h3>
          <p className="text-white/70 text-sm">
            Token-aware budgets with per-tenant ceilings. Opportunistic
            downgrades under load maintain UX while protecting spend.
          </p>
        </div>
        <div className="panel p-5 md:col-span-2">
          <h3 className="text-white/90 font-medium mb-2">Quality Feedback</h3>
          <p className="text-white/70 text-sm">
            Human ratings and automated checks feed a simple bandit that
            incrementally shifts traffic toward better outcomes.
          </p>
        </div>
      </div>
    </Slide>
  );
}
