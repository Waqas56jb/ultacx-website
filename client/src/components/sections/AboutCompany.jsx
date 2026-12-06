import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import TextReveal from '../ui/TextReveal.jsx'
import Icon from '../ui/Icon.jsx'
import { aboutCompany } from '../../data/content.js'

/**
 * "About ULTA CX Ltd" — the company statement that opens the About page.
 * Copy is the client's statement verbatim, in its original order: lead,
 * the two-divisions sentence, one card per division, then the closing
 * belief as a gold-ruled callout.
 */
export default function AboutCompany() {
  return (
    <Section id="company" tone="light">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            eyebrow={aboutCompany.eyebrow}
            title={<TextReveal text={aboutCompany.heading} as="span" stagger={60} delay={120} />}
          />
        </div>

        <div className="space-y-7 lg:col-span-7 lg:pt-3">
          <Reveal>
            <p className="text-lg leading-relaxed text-navy-500">{aboutCompany.lead}</p>
          </Reveal>
          <Reveal delay={70}>
            <p className="text-lg leading-relaxed text-navy-500">{aboutCompany.divisionsIntro}</p>
          </Reveal>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
        {aboutCompany.divisions.map((division, i) => (
          <Reveal key={division.title} delay={i * 70} className="h-full">
            <article className="h-full rounded-3xl border border-navy-100 bg-white p-9 shadow-soft transition-shadow duration-300 hover:shadow-lift motion-reduce:transition-none">
              <span className="inline-flex rounded-xl bg-moss-50 p-3 text-moss-600">
                <Icon name={division.icon} className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h3 className="mt-7 text-display-sm text-navy-800">{division.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-navy-500">{division.body}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12 lg:mt-16">
        <p className="max-w-4xl border-l-2 border-gold-400 pl-6 font-display text-xl leading-snug tracking-tight text-navy-800 sm:text-2xl">
          {aboutCompany.closing}
        </p>
      </Reveal>
    </Section>
  )
}
