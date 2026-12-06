import SiteLayout from '../components/SiteLayout.jsx'
import AboutCompany from '../components/sections/AboutCompany.jsx'
import About from '../components/sections/About.jsx'
import CoreValues from '../components/sections/CoreValues.jsx'
import WhyRwanda from '../components/sections/WhyRwanda.jsx'
import QualitySecurity from '../components/sections/QualitySecurity.jsx'
import { company } from '../data/content.js'

export default function AboutPage() {
  return (
    <SiteLayout title={`About Us | ${company.name}`} skipHref="#company">
      <AboutCompany />
      <About />
      <CoreValues />
      <WhyRwanda />
      <QualitySecurity />
    </SiteLayout>
  )
}
