import SectionReveal from "../components/SectionReveal";
import { education } from "../data/education";

const Education = () => (
  <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
    <SectionReveal>
      <div className="mb-14 max-w-3xl md:mb-20">
        <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
          <span className="h-px w-8 bg-indigo-400" />
          The learning journey
        </p>
        <h1 className="hero-display text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
          EDUCATION
          <span className="block text-indigo-400">TIMELINE<span className="text-white">.</span></span>
        </h1>
      </div>
    </SectionReveal>

    <div className="relative">
      <div className="absolute bottom-8 left-[7px] top-2 w-px bg-gradient-to-b from-indigo-400 via-indigo-400/40 to-transparent sm:left-[9px]" />

      <div className="space-y-2">
        {education.map((item, index) => (
          <SectionReveal key={item.level} delay={index * 0.1}>
            <article className="relative pb-12 pl-10 sm:pb-16 sm:pl-16">
              <span className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-indigo-300 bg-slate-900 shadow-[0_0_18px_#f43f5e80] sm:left-[2px]">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
              </span>

              <p className="mb-5 inline-flex rounded-full border border-indigo-400/20 bg-indigo-500/15 px-4 py-2 text-sm font-bold tracking-wide text-indigo-300">
                {item.period}
              </p>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                {item.level}
              </p>
              <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                {item.title}
              </h2>
              {item.institution && (
                <p className="mt-3 text-base font-semibold text-slate-300 sm:text-lg">
                  {item.institution}
                </p>
              )}
              <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
                {[item.subject, item.result, item.status]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </article>
          </SectionReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
