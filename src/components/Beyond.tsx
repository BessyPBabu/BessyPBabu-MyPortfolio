import { beyond, sections, site } from '../data/content'
import Section from './Section'

export default function Beyond() {
  return (
    <Section id="beyond" meta={sections.beyond}>
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <img
            src="/working.jpg"
            alt={site.workingAlt}
            width={873}
            height={841}
            loading="lazy"
            decoding="async"
            className="aspect-[873/841] w-full rounded-sm border border-line object-cover"
          />
        </div>
        <div className="lg:col-span-7">
          <p className="font-serif text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{beyond.text}</p>
          <ul className="mt-7 flex flex-wrap gap-1.5">
            {beyond.tags.map((t) => (
              <li key={t} className="mtag">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
