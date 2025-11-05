import Slide from "../deck/Slide";
import Accent from "./Accent";

const llmIcons = [
  {
    src: "/openai.svg",
    alt: "OpenAI",
    top: "5%",
    left: "54%",
    animate: "animate-float-fast",
  },
  {
    src: "/gemini-color.webp",
    alt: "Anthropic Claude",
    top: "18%",
    left: "75%",
    animate: "animate-float-medium",
  },
  {
    src: "/openrouter.svg",
    alt: "Google Gemini",
    top: "36%",
    left: "84%",
    animate: "animate-float-slow",
  },
  {
    src: "/mistral-color.svg",
    alt: "Mistral AI",
    top: "55%",
    left: "85%",
    animate: "animate-float-medium",
  },
  {
    src: "/huggingface-color.svg",
    alt: "Hugging Face",
    top: "74%",
    left: "80%",
    animate: "animate-float-fast",
  },
  {
    src: "/deepseek-color.svg",
    alt: "DeepSeek",
    top: "85%",
    left: "62%",
    animate: "animate-float-slow",
  },
  {
    src: "/zai.svg",
    alt: "Z.AI",
    top: "88%",
    left: "40%",
    animate: "animate-float-fast",
  },
  {
    src: "/claude-color.svg",
    alt: "OpenRouter",
    top: "5%",
    left: "34%",
    animate: "animate-float-medium",
  },
  {
    src: "/perplexity-color.svg",
    alt: "Perplexity",
    top: "74%",
    left: "17%",
    animate: "animate-float-slow",
  },
  {
    src: "/qwen-color.svg",
    alt: "Alibaba Qwen",
    top: "55%",
    left: "6%",
    animate: "animate-float-medium",
  },
  {
    src: "/meta-color.svg",
    alt: "Meta Llama",
    top: "36%",
    left: "6%",
    animate: "animate-float-fast",
  },
  {
    src: "/grok.svg",
    alt: "xAI Grok",
    top: "16%",
    left: "18%",
    animate: "animate-float-medium",
  },
];

export default function ArchitectureSlide() {
  return (
    <Slide printBreak>
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.35em] text-white/50">
              Unified LLM Control Plane
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-tight">
              MAIA mengubah integrasi{" "}
              <Accent>multi-LLM menjadi pengalaman tunggal</Accent> yang siap
              pakai.
            </h2>
            <p className="text-white/75 text-base leading-relaxed max-w-xl">
              Semua model favorit—OpenAI, Claude, Gemini, Mistral, dan
              lainnya—ada dalam satu dashboard. Tidak perlu mengelola langganan
              terpisah, role-based access, ataupun API key yang bertebaran.
            </p>
          </div>
          <ul className="grid gap-3 text-sm text-white/80">
            <li className="panel flex gap-3 p-4">
              <span className="text-maia-accent font-semibold">01</span>
              <div>
                <p className="font-medium text-white/90">
                  Satu pintu untuk semua provider
                </p>
                <p className="text-white/65">
                  Simpan kredensial, anggaran, dan kebijakan di control plane
                  MAIA. Tenant tinggal klik untuk memilih model yang tersedia.
                </p>
              </div>
            </li>
            <li className="panel flex gap-3 p-4">
              <span className="text-maia-accent font-semibold">02</span>
              <div>
                <p className="font-medium text-white/90">
                  Routing cerdas &amp; fleksibel
                </p>
                <p className="text-white/65">
                  MAIA otomatis menangani fallback, mixing model, serta metadata
                  audit sehingga developer fokus pada pengalaman pengguna.
                </p>
              </div>
            </li>
            <li className="panel flex gap-3 p-4">
              <span className="text-maia-accent font-semibold">03</span>
              <div>
                <p className="font-medium text-white/90">
                  Observability konsisten
                </p>
                <p className="text-white/65">
                  Token usage, latensi, dan feedback dinormalisasi untuk seluruh
                  provider—mudah dibandingkan dan dioptimalkan.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md translate-y-8 md:translate-y-6 lg:translate-y-4">
          <div className="relative aspect-square rounded-full border border-white/10 bg-gradient-to-br from-maia-panel/80 via-maia-panel to-maia-panel/50 shadow-soft overflow-hidden">
            <div className="absolute inset-[18%] rounded-full border border-white/5 bg-black/25 backdrop-blur animate-orbit pointer-events-none" />

            {llmIcons.map((icon) => (
              <figure
                key={icon.alt}
                className={`absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg border border-white/10 bg-maia-panel/90 shadow-soft backdrop-blur ${icon.animate}`}
                style={{ top: icon.top, left: icon.left }}
              >
                <img
                  src={icon.src}
                  alt={icon.alt}
                  className="h-8 w-8 object-contain"
                  loading="lazy"
                />
              </figure>
            ))}

            <div className="absolute inset-[27%] flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-maia-base/90 p-6 text-center shadow-soft">
              <span className="text-xs uppercase tracking-[0.4em] text-white/40">
                MAIA Hub
              </span>
              <p className="text-lg font-semibold text-white leading-snug">
                Routing dinamis.
                <br />
                Billing terpusat.
                <br />
                <Accent>Satu klik pilih LLM.</Accent>
              </p>
              <p className="text-xs text-white/60 max-w-[14rem]">
                Panel orkestrasi real-time yang menghubungkan tim Anda ke model
                terbaik tanpa migrasi platform.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
