import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function BlogSolarEditorialBento() {
  return (
    <section
      id="planning-notes"
      aria-labelledby="planning-notes-heading"
      className="wlr-bg-editorial-rules bg-surface py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-work-sans text-xs font-medium uppercase tracking-[0.14em] text-[#b45309]">
          Planning notes
        </p>
        <h2
          id="planning-notes-heading"
          className="mt-3 font-outfit text-balance text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl"
        >
          Explore Architectural Solar Blog
        </h2>
        <p className="mt-4 max-w-2xl font-work-sans text-base font-normal leading-relaxed text-[#1a1917]/80">
          Four questions to consider before you plan a solar or storage project.
        </p>
        <div className="mt-10">
          <DynamicPostFeed postTypeSlug="blog" limit={24} />
        </div>
      </div>
    </section>
  );
}
