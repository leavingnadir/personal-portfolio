/* eslint-disable react/jsx-no-comment-textnodes */
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";

export default function CredlyWallet() {
  return (
    <section
      className="relative max-w-6xl mx-auto px-4 sm:px-8 py-16 md:py-20 text-white"
      id="credly-wallet"
    >
      {/* Main Expanded Credly Wallet Container */}
      <div className="group/card relative z-10 w-full rounded-3xl overflow-hidden bg-gradient-to-br from-[#160e09] via-[#0d0b10] to-[#140c07] p-8 sm:p-12 lg:p-16 border border-orange-500/45 hover:border-orange-400/80 shadow-[0_0_70px_rgba(249,115,22,0.22),0_25px_70px_rgba(0,0,0,0.75)] transition-all duration-500">
        
        {/* Top & Bottom Luminous Orange Edge Lines */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-orange-400 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-orange-500/60 to-transparent pointer-events-none"
        />

        {/* Subtle Orange Micro-Grid Pattern (Desktop Only) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-[linear-gradient(to_right,rgba(249,115,22,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.06)_1px,transparent_1px)] bg-[size:44px_44px] pointer-events-none"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 80% at 35% 50%, #000 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 35% 50%, #000 30%, transparent 100%)",
          }}
        />

        {/* Inner Orange Corner Light Orbs (Desktop Only) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute -top-28 -left-24 w-96 h-96 bg-orange-500/20 rounded-full blur-[120px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute -bottom-28 right-1/4 w-80 h-80 bg-amber-500/15 rounded-full blur-[120px] pointer-events-none"
        />

        {/* Large Background Credly Watermark */}
        <img
          src="/assets/logos/credly.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute -right-8 -bottom-8 w-80 sm:w-[420px] h-auto object-contain opacity-[0.06] group-hover/card:opacity-[0.09] group-hover/card:scale-105 transition-all duration-500 pointer-events-none select-none"
        />

        {/* Main Content Layout */}
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 lg:gap-12">
          
          {/* Left Identity + Oversized 31 Badges Counter */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 sm:gap-10">
            
            {/* Credly Wordmark + 31 Counter Block */}
            <div className="shrink-0 flex flex-col items-start gap-4 pr-0 sm:pr-10 sm:border-r sm:border-orange-500/25">
              <img
                src="/assets/logos/credly.png"
                alt="Credly by Pearson"
                loading="lazy"
                decoding="async"
                className="h-14 sm:h-16 lg:h-20 w-auto object-contain drop-shadow-[0_0_24px_rgba(249,115,22,0.35)]"
              />

              <div className="flex items-baseline gap-3.5">
                <span
                  className="text-6xl sm:text-7xl lg:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-amber-200 via-orange-400 to-orange-600 leading-none drop-shadow-[0_0_25px_rgba(249,115,22,0.35)]"
                  style={{ fontFamily: "PPSupplyMono" }}
                >
                  31
                </span>
                <div className="flex flex-col">
                  <span className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-orange-300">
                    Earned
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-orange-400/90">
                    Badges
                  </span>
                </div>
              </div>
            </div>

            {/* Bold Title Block */}
            <div className="space-y-3 max-w-lg">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-400/35 font-mono text-xs text-orange-300 uppercase tracking-widest">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-400" />
                </span>
                <span>VERIFIED DIGITAL WALLET</span>
              </div>

              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
                Industry{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 via-orange-400 to-amber-200">
                  Certifications
                </span>{" "}
                &amp; Badges
              </h3>
            </div>
          </div>

          {/* Right Action Buttons (Full Orange Theme) */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col items-stretch gap-3.5 shrink-0">
            {/* External Credly Wallet Primary CTA */}
            <a
              href="https://www.credly.com/users/hirusha-ranaweera"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl border border-orange-300/60 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 font-mono text-xs sm:text-sm font-bold tracking-wider uppercase text-neutral-950 shadow-[0_0_35px_rgba(249,115,22,0.4)] hover:shadow-[0_0_45px_rgba(249,115,22,0.6)] transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Open Credly Wallet</span>
              <FiArrowUpRight className="size-4.5 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Internal Portfolio Certifications Route Secondary CTA */}
            <a
              href="/certifications"
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl border border-orange-400/40 bg-orange-500/10 hover:bg-orange-500/20 hover:border-orange-300 font-mono text-xs sm:text-sm tracking-wider uppercase text-orange-100 hover:text-white transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>All Certifications</span>
              <FiArrowRight className="size-4 text-orange-400 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}