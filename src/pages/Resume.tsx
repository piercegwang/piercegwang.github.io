/** The artistic resume PDF, served from public/resume.pdf. */
export default function Resume() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal">Curriculum</p>
        <h1 className="mt-4 font-display text-[clamp(4rem,11vw,9rem)] leading-[0.9] font-semibold tracking-tight">
          Resume
        </h1>
        <p className="mt-8 flex flex-wrap items-center gap-6">
          <a
            href="/resume.pdf"
            download
            className="inline-block rounded-full bg-teal px-6 py-3 font-semibold text-paper transition hover:bg-ink"
          >
            Download PDF
          </a>
          <a href="/resume.pdf" className="font-semibold underline underline-offset-8 hover:text-red">
            Open in a new tab
          </a>
        </p>
        <iframe
          src="/resume.pdf"
          title="Artistic resume"
          className="mt-12 h-[85vh] w-full border border-ink/20 bg-white"
        />
      </div>
    </section>
  );
}
