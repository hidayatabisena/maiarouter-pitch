import Slide from "../deck/Slide";
import Accent from "./Accent";

export default function TitleSlide() {
  return (
    <Slide printBreak>
      <div className="h-full grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-10 items-center">
        <div className="flex flex-col items-start gap-6">
          <div className="text-white/70 text-sm uppercase tracking-[0.2em]">
            MAIA AI Platform
          </div>
          <h1 className="text-5xl sm:text-6xl font-semibold leading-tight">
            Launch Your Own <Accent>Private AI</Accent> Workspace — In Minutes.
          </h1>
          <p className="text-white/80 text-lg max-w-xl">
            Untuk tim & komunitas Anda, akses beragam AI model dalam satu
            platform, dan konteks data internal.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://ai.moyahexagon.com/auth/register"
              target="_blank"
              rel="noreferrer"
              className="btn inline-flex items-center gap-2"
            >
              Get Started
            </a>
            <a
              href="https://docs.maia.id/introduction"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost inline-flex items-center gap-2"
            >
              Docs
            </a>
          </div>
          <div className="mt-auto text-xs text-white/50">
            Press → to continue • P for print • F for fullscreen
          </div>
        </div>
        <figure className="relative w-full h-full flex items-center justify-center">
          <img
            src="https://res.cloudinary.com/moyadev/image/upload/v1762311439/maia/openai-token_re1bl2.jpg"
            alt="MAIA Router hero visual with mint signal path"
            className="w-full max-h-[420px] object-cover rounded-2xl border border-white/10 shadow-soft"
            loading="lazy"
          />
          <figcaption className="sr-only">
            Open AI recognition for PT. Mayar Kernel Supernova.
          </figcaption>
        </figure>
      </div>
    </Slide>
  );
}
