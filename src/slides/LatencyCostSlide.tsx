import { useState } from "react";
import Slide from "../deck/Slide";
import Accent from "./Accent";

type UseCase = {
  title: string;
  summary: string;
  details: Array<{ heading: string; description: string }>;
};

const useCases: UseCase[] = [
  {
    title: "Realtime Support Triage",
    summary:
      "Chat agent memerlukan respons <100ms saat lonjakan tiket. MAIA menyeimbangkan model premium dan ekonomis secara adaptif.",
    details: [
      {
        heading: "Model Mix Dinamis",
        description:
          "Mulai dari GPT-4o mini untuk klasifikasi cepat, naik ke Claude 3.5/ Gemini 1.5 untuk kasus eskalasi bernilai tinggi.",
      },
      {
        heading: "Hedging & Timeout Pintar",
        description:
          "Hedging otomatis ke provider cadangan jika latensi melewati P95. MAIA menjaga SLA tanpa membakar biaya berlebih.",
      },
      {
        heading: "Feedback Loop",
        description:
          "Rating agent langsung menyesuaikan bobot routing pada jam sibuk sehingga kualitas tetap konsisten.",
      },
    ],
  },
  {
    title: "Batch Prompting yang Sensitif Budget",
    summary:
      "Tim riset menjalankan ribuan evaluasi prompt tiap malam. Fokusnya menjaga konsistensi hasil sambil mengontrol spend.",
    details: [
      {
        heading: "Policy Cost Guardrail",
        description:
          "MAIA mendistribusikan pekerjaan ke Mistral Large, Qwen-QA, dan Deepseek sesuai target kualitas yang ditetapkan boss fight.",
      },
      {
        heading: "Token Budget Awareness",
        description:
          "Batas token per eksperimen dan per tenant dijaga. Jika mendekati limit, MAIA otomatis mengurangi konteks atau fallback.",
      },
      {
        heading: "Observability Terpadu",
        description:
          "Dashboard memperlihatkan spend, kualitas, dan latensi per model sehingga tim tahu kapan perlu tune ulang prompt.",
      },
    ],
  },
];

export default function LatencyCostSlide() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <Slide printBreak>
      <div className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/50">
            Optimasi Latensi &amp; Cost
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold leading-tight">
            <Accent>MAIA Orchestrator</Accent> menjaga pengalaman cepat sekaligus
            efisien — cukup pilih use case yang ingin diatur.
          </h2>
          <p className="mt-3 text-sm text-white/70 max-w-2xl">
            Klik salah satu kartu untuk melihat bagaimana MAIA mengatur model,
            anggaran, dan feedback loop sesuai kebutuhan tim Anda.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {useCases.map((useCase, idx) => {
            const isActive = idx === activeIdx;
            const panelId = `usecase-panel-${idx}`;
            return (
              <button
                key={useCase.title}
                type="button"
                aria-expanded={isActive}
                aria-controls={panelId}
                onClick={() => setActiveIdx(idx)}
                className={`panel group flex flex-col items-start gap-3 p-6 text-left transition ${
                  isActive
                    ? "border-maia-accent/40 bg-maia-panel/90 shadow-soft"
                    : "hover:border-maia-accent/20 hover:bg-maia-panel/80"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-semibold transition ${
                      isActive
                        ? "border-maia-accent/60 bg-maia-accent/20 text-maia-accent"
                        : "border-white/10 bg-white/5 text-white/60 group-hover:border-maia-accent/40 group-hover:text-maia-accent"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-white/90">
                      {useCase.title}
                    </h3>
                    <p className="text-sm text-white/70">{useCase.summary}</p>
                  </div>
                </div>

                <div
                  id={panelId}
                  className={`w-full overflow-hidden transition-all duration-300 ${
                    isActive ? "max-h-[340px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="mt-4 space-y-4 border-t border-white/10 pt-4 text-sm text-white/70">
                    {useCase.details.map((detail) => (
                      <div key={detail.heading} className="space-y-1.5">
                        <h4 className="text-white/90 font-medium">
                          {detail.heading}
                        </h4>
                        <p>{detail.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </Slide>
  );
}
