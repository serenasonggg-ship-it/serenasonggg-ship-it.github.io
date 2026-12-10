import type { Content } from '../data';

export default function Skills({ skills }: { skills: Content['skills'] }) {
  return (
    <section id="skills" className="scroll-mt-20 px-6 py-16 md:px-10 md:py-24 lg:px-14" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-6xl">
        <h2 id="skills-heading" className="text-3xl font-normal leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
          {skills.heading}
        </h2>
        <div className="mt-8 grid gap-px border border-white/20 bg-white/20 sm:grid-cols-2 lg:grid-cols-4">
          {skills.groups.map(({ title, items }) => (
            <div key={title} className="min-w-0 bg-[#1d2c30] p-5 sm:p-6">
              <h3 className="text-base font-medium text-white">{title}</h3>
              <ul className="mt-3 space-y-2 text-sm font-light leading-relaxed text-white/80">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
