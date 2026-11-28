import Photo from "../components/Photo";
import Prose from "../components/Prose";
import { biography } from "../data";

/** Red-dominant page: the laughing portrait sits on a full-bleed red block. */
export default function Biography() {
  const section = biography.sections[0];
  return (
    <>
      <section className="bg-red text-paper">
        <div className="mx-auto grid max-w-6xl items-end gap-10 px-6 pt-20 md:grid-cols-12 md:pt-28">
          <div className="md:col-span-5">
            <div className="aspect-[4/5] overflow-hidden">
              <Photo
                name="DSC09800_portrait_really_happy"
                alt="Pierce Wang smiling, holding the violin"
                sizes="(min-width: 768px) 40vw, 100vw"
                position="50% 20%"
                priority
              />
            </div>
          </div>
          <div className="pb-16 md:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-paper/80">About</p>
            <h1 className="mt-4 font-display text-[clamp(4rem,11vw,9rem)] leading-[0.9] font-semibold tracking-tight">
              Biography
            </h1>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <Prose html={section?.body ?? null} className="text-lg leading-relaxed text-ink/90 md:text-xl" />
        </div>
      </section>
    </>
  );
}
