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
    title: "Internal Tools",
    summary:
      "MAIA digunakan sebagai ChatGPT versi Internal kantor, dimana tim bisa mengakses beragam AI dalam satu domain perusahaan. Private serta menggunakan branding sendiri.",
    details: [
      {
        heading: "Private",
        description:
          "Data tidak digunakan untuk training model publik. AI Model di MAIA tidak membawa keluar data Anda.",
      },
      {
        heading: "Akses Terbatas",
        description:
          "Hanya untuk pengguna yang sudah diberi izin dan untuk internal perusahaan. Bukan umum seperti ChatGPT.",
      },
      {
        heading: "Kontrol Penuh",
        description:
          "Anda bisa hapus, kelola, invite user, upload data kapan saja.",
      },
      {
        heading: "Budget",
        description:
          "Biaya yang lebih terjangkau dibandingkan user langganan satu-persatu AI modelnya.",
      },
    ],
  },
  {
    title: "New Business Unit",
    summary:
      "Dengan MAIA yang bisa di Whitelabel sehingga Tenant bisa punya own-branded AI nya sendiri, maka Tenant bisa membuka akses AI agar publik bisa berlangganan.",
    details: [
      {
        heading: "Unlimited Team",
        description:
          "Bisa memisahkan mana akses internal, mana akses untuk publik dengan cara membuat Team.",
      },
      {
        heading: "Limit Model",
        description:
          "Bisa leluasa mengatur limit model untuk internal maupun external.",
      },
      {
        heading: "Support User dalam jumlah besar",
        description:
          "Invite User sebanyak-banyaknya ke dalam platform AI Anda. Dan bisa di monetisasi tentunya.",
      },
      {
        heading: "Monetisasi",
        description:
          "Tentukan harga langganan yang jauh lebih murah dari ChatGPT, tapi user bisa dapat akses AI bukan hanya ChatGPT.",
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
            Use Case MAIA
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold leading-tight">
            <Accent>SECARA UMUM</Accent> ada dua use case dari hasil Whitelabel
            MAIA.
          </h2>
          <p className="mt-3 text-sm text-white/70 max-w-2xl">
            Klik salah satu kartu untuk melihat bagaimana use case MAIA setelah
            di Whitelabel.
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
