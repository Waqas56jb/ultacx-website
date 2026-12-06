import { ArrowRight } from 'lucide-react'
import SiteLayout from '../components/SiteLayout.jsx'
import Section from '../components/ui/Section.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import TextReveal from '../components/ui/TextReveal.jsx'
import Icon from '../components/ui/Icon.jsx'
import { company, hero, workforce } from '../data/content.js'

/**
 * ULTA Workforce Solutions — the second division's page.
 * Every visible string comes from `workforce` in src/data/content.js,
 * reproduced verbatim from the client's copy and in its original order.
 */

function Intro() {
  return (
    <Section id="workforce" tone="dark" className="grain">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <h1 className="text-display-lg text-balance text-white">{workforce.title}</h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 text-balance font-display text-xl leading-snug text-gradient-brand sm:text-2xl">
            {workforce.tagline}
          </p>
        </Reveal>
      </div>
    </Section>
  )
}

function WhoWeAre() {
  const [lead, ...rest] = workforce.whoParagraphs
  return (
    <Section id="who-we-are" tone="light">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            title={<TextReveal text={workforce.whoHeading} as="span" stagger={60} delay={120} />}
          />
        </div>
        <div className="space-y-7 lg:col-span-7 lg:pt-3">
          <Reveal>
            <p className="text-lg leading-relaxed text-navy-500">{lead}</p>
          </Reveal>
          {rest.map((text, i) =>
            i === rest.length - 1 ? (
              <Reveal key={text} delay={(i + 1) * 70}>
                <p className="border-l-2 border-gold-400 pl-6 font-display text-xl leading-snug tracking-tight text-navy-800 sm:text-2xl">
                  {text}
                </p>
              </Reveal>
            ) : (
              <Reveal key={text} delay={(i + 1) * 70}>
                <p className="text-lg leading-relaxed text-navy-500">{text}</p>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </Section>
  )
}

function Solutions() {
  return (
    <Section id="workforce-solutions" tone="tint">
      <SectionHeading
        align="center"
        title={<TextReveal text={workforce.solutionsHeading} as="span" stagger={60} delay={90} />}
      />
      <ul className="mt-14 grid list-none gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-8">
        {workforce.solutions.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={i * 70}
            className={['h-full lg:col-span-2', i === 3 ? 'lg:col-start-2' : ''].join(' ')}
          >
            <article className="h-full rounded-2xl border border-navy-100 bg-white p-8 shadow-soft transition-shadow duration-300 hover:shadow-lift motion-reduce:transition-none">
              <span className="inline-flex rounded-xl bg-azure-50 p-3 text-azure-600">
                <Icon name={item.icon} className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h3 className="mt-6 font-display text-lg leading-snug text-navy-800">{item.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-navy-500">{item.body}</p>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}

function Industries() {
  return (
    <Section id="workforce-industries" tone="light">
      <SectionHeading
        align="center"
        title={<TextReveal text={workforce.industriesHeading} as="span" stagger={60} delay={90} />}
      />
      <ul className="mt-14 grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
        {workforce.industries.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 50} className="h-full">
            <div className="flex h-full items-center gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-soft">
              <span className="inline-flex shrink-0 rounded-xl bg-moss-50 p-3 text-moss-600">
                <Icon name={item.icon} className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <span className="font-display text-base leading-snug text-navy-800">{item.title}</span>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}

function Commitment() {
  return (
    <Section id="commitment" tone="tint">
      <SectionHeading
        align="center"
        title={<TextReveal text={workforce.commitmentHeading} as="span" stagger={60} delay={90} />}
      >
        <div className="mt-7 space-y-5">
          {workforce.commitmentParagraphs.map((text, i) => (
            <Reveal key={text} delay={170 + i * 70}>
              <p className="text-lg leading-relaxed text-navy-500">{text}</p>
            </Reveal>
          ))}
        </div>
      </SectionHeading>
    </Section>
  )
}

function PartnerWithUs() {
  return (
    <Section id="partner-with-us" tone="dark" className="grain">
      <SectionHeading
        align="center"
        dark
        title={<TextReveal text={workforce.partnerHeading} as="span" stagger={60} delay={90} />}
      >
        <Reveal delay={150}>
          <p className="mt-6 text-balance font-display text-2xl leading-snug text-gradient-brand sm:text-3xl">
            {workforce.partnerSubheading}
          </p>
        </Reveal>
        <div className="mt-8 space-y-4">
          {workforce.partnerParagraphs.map((text, i) => (
            <Reveal key={text} delay={220 + i * 70}>
              <p className="text-lg leading-relaxed text-navy-100/75">{text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={520}>
          <div className="mt-10 flex justify-center">
            <Button href="/contact" size="lg" variant="onDark">
              {hero.primaryCta}
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1"
              />
            </Button>
          </div>
        </Reveal>
      </SectionHeading>
    </Section>
  )
}

export default function WorkforcePage() {
  return (
    <SiteLayout title={`Workforce Solutions | ${company.name}`} skipHref="#workforce">
      <Intro />
      <WhoWeAre />
      <Solutions />
      <Industries />
      <Commitment />
      <PartnerWithUs />
    </SiteLayout>
  )
}
