import Photo from "../components/Photo";
import Prose from "../components/Prose";
import { studio } from "../data";

/** Teal page with the approachable portrait. Studio policies come from content/studio.org. */
export default function Teaching() {
  return (
    <>
      <section className="bg-teal text-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-seafoam">Private studio</p>
            <h1 className="mt-4 font-display text-[clamp(4rem,11vw,9rem)] leading-[0.9] font-semibold tracking-tight">
              Teaching
            </h1>
            <p className="mt-8 max-w-xl text-lg text-paper/85">
              Lessons for students of all ages, in New York.
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="aspect-[3/4] overflow-hidden">
              <Photo
                name="DSC09853"
                alt="Pierce Wang smiling and holding the violin in front of glass windows"
                sizes="(min-width: 768px) 40vw, 100vw"
                position="50% 30%"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl space-y-16 px-6 py-20">
          {studio.sections.map((s) => (
            <article key={s.id} id={s.id} className="scroll-mt-28">
              <h2 className="font-display text-4xl text-teal">{s.title}</h2>
              <Prose html={s.body} className="mt-6 text-lg leading-relaxed text-ink/90" />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
