import Slide from "../deck/Slide";

export default function ArchitectureSlide() {
  return (
    <Slide printBreak>
      <h2 className="text-3xl font-semibold mb-6">Architecture</h2>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="panel p-4 md:col-span-2">
          <h3 className="text-white/90 font-medium mb-2">Control Plane</h3>
          <p className="text-white/70 text-sm">
            Policy definitions, provider credentials, safety rules, and routing
            strategies. Versioned and auditable. Hot-reload to the data plane.
          </p>
        </div>
        <div className="panel p-4 md:col-span-3">
          <h3 className="text-white/90 font-medium mb-2">Data Plane</h3>
          <p className="text-white/70 text-sm">
            Multi-provider dispatch with hedging, retries, and adaptive
            timeouts. Structured logging and traces power real-time analytics.
          </p>
        </div>
        <div className="panel p-4 md:col-span-5">
          <h3 className="text-white/90 font-medium mb-2">Providers</h3>
          <p className="text-white/70 text-sm">
            OpenAI, Anthropic, Google, Azure, and on-prem. Pluggable adapters
            normalize auth, schemas, and streaming semantics.
          </p>
        </div>
      </div>
    </Slide>
  );
}
