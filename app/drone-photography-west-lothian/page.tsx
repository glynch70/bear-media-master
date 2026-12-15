import { DroneFootageExamples } from './drone-footage-examples'
import { ProductionPackages } from '@/components/services/production-packages'
import desktop from '@/components/desktop-refresh.module.css'
import type { Metadata } from 'next'
import Image from 'next/image'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import { FAQPageSchema, ServiceSchema } from '@/components/structured-data'

const title = 'Drone Photography West Lothian & Footage Licensing | Bear Media'
const description = 'Drone photography and video across West Lothian and Edinburgh. Licence archive drone footage for documentaries and productions, or commission new aerial filming.'
const footageEnquiry = `mailto:info@bear-media.com?subject=${encodeURIComponent('Drone footage enquiry')}&body=${encodeURIComponent('Hi Garry,\r\n\r\nI’m looking for drone footage.\r\n\r\nLocation and shots needed:\r\nDeadline:\r\nIntended use (project and where it will be shown):\r\n\r\nThanks,\r\n')}`

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: 'https://bear-media.com/drone-photography-west-lothian',
    siteName: 'Bear Media',
    images: [{ url: 'https://bear-media.com/brand/bear-media-social-share.jpg', width: 1200, height: 630, alt: 'Drone Photography in West Lothian', type: 'image/jpeg' }],
    type: 'website',
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['https://bear-media.com/brand/bear-media-social-share.jpg'],
  },
  alternates: {
    canonical: 'https://bear-media.com/drone-photography-west-lothian',
  },
}

const faqs = [
  {
    question: "Are you licensed to fly drones in West Lothian?",
    answer: "Yes, fully licensed and insured. All operations comply with CAA (Civil Aviation Authority) regulations.",
  },
  {
    question: "What weather conditions can you fly in?",
    answer: "Wind, rain and visibility can affect whether the planned shots are practical. I assess conditions for the location and discuss a change of date if the shoot cannot go ahead as planned.",
  },
  {
    question: "How high can drones fly?",
    answer: "The CAA Drone Code normally limits flights to below 120 metres (400 feet), measured from the closest point of the ground. Local airspace restrictions and conditions at the property can further limit what is possible.",
  },
  {
    question: "How long does a typical drone shoot take?",
    answer: "The time depends on site access, location checks and the number of photographs or clips required. I’ll scope the capture and editing before booking, including any ground-level photography or video you also need.",
  },
  {
    question: "Can you do 4K video?",
    answer: "Yes. I can capture 4K drone video. The final resolution, edit length and any portrait or landscape versions are agreed around where you plan to use the finished content.",
  },
  {
    question: "How quickly can you turn around drone footage?",
    answer: "The starting drone packages include delivery within five working days of the shoot. Larger productions have a delivery date agreed in the quote.",
  },
] as const

export default function DronePhotographyWestLothian() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className={`flex-1 ${desktop.standardPage} ${desktop.dronePage} ${desktop.servicePage}`}>
        <ServiceSchema
          name="Drone Photography West Lothian"
          description={description}
          serviceType="Drone photography, video and footage licensing"
          areaServed={['West Lothian', 'Edinburgh', 'Midlothian', 'East Lothian']}
          provider="Bear Media"
          url="https://bear-media.com/drone-photography-west-lothian"
          subjectOf={[
            { name: "C&G Developments Video Case Study", url: 'https://bear-media.com/projects/cg-developments' },
          ]}
        />
        <FAQPageSchema questions={faqs} url="https://bear-media.com/drone-photography-west-lothian" />

        <section className="bg-gradient-to-b from-background to-muted py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Drone Photography West Lothian</h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              I capture considered aerial perspectives of your West Lothian property, event or business, with photography and video shaped around where you plan to use the finished content.
            </p>
            <p className="mb-5 font-semibold">Photography from £200 · photos and video from £300 · no VAT added</p>
            <div className="col-start-1 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href="#packages" className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                See drone packages
              </a>
              <a href="#drone-footage-licensing" className="font-semibold underline underline-offset-4">
                Drone footage licensing
              </a>
            </div>
            <figure className="mt-12 overflow-hidden rounded-3xl bg-muted shadow-sm">
              <Image
                src="/assets/client-work/bear-media/kelpies-miniature-aerial.jpg"
                alt="Aerial view of The Kelpies in Falkirk photographed by Bear Media"
                width={864}
                height={636}
                sizes="(max-width: 896px) calc(100vw - 2rem), 896px"
                quality={90}
                preload
                className="h-auto w-full"
              />
              <figcaption className="px-5 py-4 text-sm text-muted-foreground">
                The Kelpies, Falkirk · aerial photography by Bear Media
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          id="drone-footage-licensing"
          aria-labelledby="drone-footage-title"
          className="scroll-mt-28 border-b border-border bg-background px-4 py-12 md:px-6 md:py-16"
        >
          <div className="mx-auto max-w-4xl">
            <h2 id="drone-footage-title" className="mb-4 text-3xl font-bold text-balance">
              Drone footage licensing
            </h2>
            <div className="max-w-2xl space-y-4 text-lg text-muted-foreground">
              <p>
                Looking for a shot of the Forth Bridges, Edinburgh or the Lothians? I built Scottish Footage so you can search my drone footage by location, preview clips and shortlist the shots you’d like to license.
              </p>
              <p>
                Can’t find your location? Send me the shot you need, your deadline and where the footage will appear. I’ll check the rest of my archive or quote for a new shoot.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href="https://scottishfootage.com/footage/" className="inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90">
                Browse Scottish Footage
              </a>
              <a href={footageEnquiry} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                Ask about a specific shot
              </a>
            </div>
          </div>
        </section>

        <DroneFootageExamples />

        <ProductionPackages kind="drone" />

        <section className="py-16 md:py-24 px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Aerial Perspectives for Your West Lothian Business</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Aerial photography and video can help people understand a property, event or project from a different perspective. I’ll plan the capture around the location and where you need to use the finished content.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 md:px-6 bg-muted">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12">Drone Services I Offer</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-3">Real Estate Photography</h3>
                <p className="text-muted-foreground">Showcase properties in West Lothian with professional aerial photography and video. Highlight land, gardens, and buildings from unique angles.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Event Coverage</h3>
                <p className="text-muted-foreground">Capture aerial footage of events in West Lothian. Weddings, festivals, corporate events, and more from an impressive aerial perspective.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Construction Documentation</h3>
                <p className="text-muted-foreground">Monitor construction progress with drone time-lapses and aerial documentation for projects across West Lothian.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Commercial Marketing</h3>
                <p className="text-muted-foreground">Eye-catching aerial footage for your business marketing, social media, and advertising campaigns in West Lothian.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Land & Agriculture</h3>
                <p className="text-muted-foreground">Survey agricultural land, document field conditions, and capture aerial imagery for land-based businesses in West Lothian.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Environmental Documentation</h3>
                <p className="text-muted-foreground">Environmental surveys and documentation using aerial photography and video technology.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12">Why Choose Professional Drone Services?</h2>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <span className="text-primary font-bold text-xl">✓</span>
                <div>
                  <h3 className="font-bold mb-2">Professional Quality</h3>
                  <p className="text-muted-foreground">Enterprise-grade drone equipment and skilled pilots ensure stunning imagery every time.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-primary font-bold text-xl">✓</span>
                <div>
                  <h3 className="font-bold mb-2">Licensed & Insured</h3>
                <p className="text-muted-foreground">I plan each flight around the location, conditions and intended use of the finished photography or video.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-primary font-bold text-xl">✓</span>
                <div>
                  <h3 className="font-bold mb-2">Expert Editing</h3>
                <p className="text-muted-foreground">I edit the selected photography and video so it is ready for your website, social channels or marketing materials.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-primary font-bold text-xl">✓</span>
                <div>
                  <h3 className="font-bold mb-2">Unique Perspectives</h3>
                  <p className="text-muted-foreground">Aerial footage captures perspectives impossible with ground-level photography, making your content stand out.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-primary font-bold text-xl">✓</span>
                <div>
                  <h3 className="font-bold mb-2">Versatile Applications</h3>
                  <p className="text-muted-foreground">Drone footage works for real estate, marketing, social media, events, and so much more.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-primary font-bold text-xl">✓</span>
                <div>
                  <h3 className="font-bold mb-2">Cost-Effective</h3>
                  <p className="text-muted-foreground">More cost-effective than helicopter photography while delivering comparable results for West Lothian projects.</p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 md:px-6 bg-muted">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12">Why Bear Media for Your West Lothian Drone Needs?</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-3">Local Experience</h3>
                <p className="text-muted-foreground">I’m based in West Lothian and can work with businesses and property owners across Livingston, Broxburn, Linlithgow and the surrounding area.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Full Compliance</h3>
                <p className="text-muted-foreground">I’ll talk through the location and practical requirements before the shoot, then handle the agreed capture and editing.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Creative Vision</h3>
                <p className="text-muted-foreground">The aim is useful content, not aerial footage for its own sake: imagery that helps people understand the place, project or business.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Complete Production</h3>
                <p className="text-muted-foreground">From planning to final editing, I keep the process clear and deliver content ready for the places you want to use it.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12">Drone Photography FAQs</h2>
            <div className="space-y-8">
              <details className="border-b pb-6 cursor-pointer">
                <summary className="font-bold text-lg mb-3 hover:text-primary transition-colors">{faqs[0].question}</summary>
                <p className="text-muted-foreground">{faqs[0].answer}</p>
              </details>
              <details className="border-b pb-6 cursor-pointer">
                <summary className="font-bold text-lg mb-3 hover:text-primary transition-colors">{faqs[1].question}</summary>
                <p className="text-muted-foreground">{faqs[1].answer}</p>
              </details>
              <details className="border-b pb-6 cursor-pointer">
                <summary className="font-bold text-lg mb-3 hover:text-primary transition-colors">{faqs[2].question}</summary>
                <p className="text-muted-foreground">{faqs[2].answer} <a href="https://www.caa.co.uk/drones/open-category/drone-code/where-you-can-fly-points-3-to-9/" className="text-primary underline underline-offset-4">Read the CAA Drone Code.</a></p>
              </details>
              <details className="border-b pb-6 cursor-pointer">
                <summary className="font-bold text-lg mb-3 hover:text-primary transition-colors">{faqs[3].question}</summary>
                <p className="text-muted-foreground">{faqs[3].answer}</p>
              </details>
              <details className="border-b pb-6 cursor-pointer">
                <summary className="font-bold text-lg mb-3 hover:text-primary transition-colors">{faqs[4].question}</summary>
                <p className="text-muted-foreground">{faqs[4].answer} <a href="/projects/cg-developments" className="text-primary underline underline-offset-4">See drone work for C&amp;G Developments.</a></p>
              </details>
              <details className="border-b pb-6 cursor-pointer">
                <summary className="font-bold text-lg mb-3 hover:text-primary transition-colors">{faqs[5].question}</summary>
                <p className="text-muted-foreground">{faqs[5].answer}</p>
              </details>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 md:px-6 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready for Aerial Photography?</h2>
            <p className="text-lg mb-8 opacity-90">Let's capture stunning drone footage of your West Lothian property or event.</p>
            <a href="/contact?service=production#enquiry" className="inline-block bg-background text-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Discuss your drone project
            </a>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-8">Related Services in West Lothian</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <a href="/content-creation-west-lothian" className="p-6 border rounded-lg hover:border-primary transition-colors">
                <h3 className="font-bold mb-2">Content Creation</h3>
                <p className="text-sm text-muted-foreground">Professional photography and videography services</p>
              </a>
              <a href="/social-media-west-lothian" className="p-6 border rounded-lg hover:border-primary transition-colors">
                <h3 className="font-bold mb-2">Social Media Management</h3>
                <p className="text-sm text-muted-foreground">Share your drone footage across social platforms</p>
              </a>
              <a href="/services" className="p-6 border rounded-lg hover:border-primary transition-colors">
                <h3 className="font-bold mb-2">All Services</h3>
                <p className="text-sm text-muted-foreground">View complete service menu</p>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

