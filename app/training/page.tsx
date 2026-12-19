import QuickDemos from './quick-demos'
import Image from 'next/image'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { BreadcrumbSchema, ServiceSchema } from '@/components/structured-data'
import { TrainingEnquiryLink } from '@/components/training/training-enquiry-link'
import { createMetadata, siteUrl } from '@/lib/seo'
import { DemoLab, ProductPicker, SectorPicker, StoryMotion, VoiceDemo, WorkingDay } from './interactions'
import { Enquiry } from './enquiry'
import { PortraitCard } from './portrait-card'
import { TimeValue } from './time-value'
import s from './training.module.css'

const url = `${siteUrl}/training`
const description = 'Practical AI training with Garry Lynch for business professionals. Realistic ChatGPT and Microsoft Copilot examples, in person or online across the UK.'

export const metadata = createMetadata({
  title: 'Practical AI Training for Business Professionals | Bear Media',
  description,
  path: '/training',
  image: '/assets/brand/training-share.jpg',
  imageAlt: 'Practical AI training with Garry Lynch from Bear Media',
})

function StoryStep({ href, children }: { href: string, children: React.ReactNode }) {
  return <a className={s.storyStep} href={href}>
    <span>{children}</span><span className={s.storyArrow}><ArrowDown size={17} aria-hidden="true" /></span>
  </a>
}

export default function TrainingPage() {
  const deliveryConfigured = !!process.env.RESEND_API_KEY
  return <div className={s.page}>
    <style>{`.${s.page}{--ink:#181921;--accent:#524388;--muted:#42434c;--gold:#ffda66}
.${s.hero}{background:#fff;border:0}
.${s.heroGrid}{background:#fff0b9;border-radius:32px;margin-top:24px;padding:clamp(30px,4vw,62px);gap:4%}
.${s.hero} h1{letter-spacing:-.078em;font-size:clamp(50px,6.3vw,88px)}
.${s.hero} h1 em,.${s.section} h2 em{font:italic 1.06em/.99 Georgia,serif;letter-spacing:-.068em;color:#4b397f}
.${s.hero} .${s.kicker}{color:#4b397f}
.${s.hero} .${s.lede}{font-size:clamp(17px,1.35vw,20px);line-height:1.45;max-width:42ch}
.${s.hero} .${s.outline}{border:1px solid #24212a;background:transparent}
.${s.hero} .${s.outline}:hover{background:white;color:black}
.${s.darkButton},.${s.outline},.${s.goldButton}{border-radius:40px;padding:13px 19px}
.${s.hero} [class*="_wrapper"]{position:relative}
.${s.hero} button[aria-pressed]{box-shadow:9px 9px 0 #c8bcfd}
.${s.hero} [class*="_hint"]{color:#564d38;margin-top:18px}
.${s.hero} [class*="_front"] img{animation:portrait 1.15s ease-out both}
.${s.hero} [class*="_front"]{overflow:hidden}
.${s.hero} [class*="_back"]{background:#27223b}
.${s.steps} li,.${s.packageCard}{border:0;border-radius:20px;padding:26px;background:#fff0ba}
.${s.steps} li:nth-child(2),.${s.packageCard}:nth-child(2){background:#c7f1df}
.${s.steps} li:nth-child(3),.${s.packageCard}:nth-child(3){background:#e5dcff}
.${s.packageCard} .${s.outline}{background:white;border:0;color:#191822}
.${s.packageCard} .${s.outline}:hover{background:#191822;color:white}
.${s.steps} li span,.${s.packagePeople}{color:#39314b}
#more{background:#fff;padding:0 0 44px}
#more>div{background:#252335;border-radius:24px;padding:32px}
#time{padding:clamp(28px,5vw,72px) 0;background:white}
.clockgrid{display:grid;grid-template-columns:1.15fr 1fr;gap:15px}
.clockgrid>div{padding:clamp(22px,4vw,54px);border-radius:26px;background:#e4ddff}
.clockgrid h2{font-size:clamp(34px,4.4vw,62px);line-height:1;letter-spacing:-.065em;max-width:14ch;margin-bottom:24px}
.clockgrid .answer{background:#bdf0da;display:flex;flex-direction:column;justify-content:center}
.answer strong{font-size:clamp(56px,6vw,96px);line-height:1.1;letter-spacing:-.07em;display:block;margin:12px 0}
.answer p{font-size:15px;max-width:40ch}
.clockgrid label{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:600}
.clockgrid input{width:100%;height:35px;accent-color:#332949;cursor:pointer}
.clockgrid output{font-weight:700;background:white;border-radius:10px;padding:4px 10px;white-space:nowrap}
#garry{background:#fff0ba}
@keyframes portrait{from{transform:scale(1.07)}to{transform:scale(1)}}
@keyframes rise{from{opacity:.25;transform:translateY(16px)}to{opacity:1;transform:none}}
.rise{animation:rise .46s ease-out both}
.${s.steps} li:nth-child(2),.${s.packageCard}:nth-child(2){animation-delay:70ms}
.${s.steps} li:nth-child(3),.${s.packageCard}:nth-child(3){animation-delay:140ms}
@media(max-width:779px){.${s.heroGrid}{width:calc(100% - 24px);margin-top:8px;gap:26px;padding:28px 19px 15px;border-radius:22px;grid-template-columns:1fr}.${s.hero} h1{font-size:clamp(43px,13.3vw,72px)}.${s.heroCopy} .${s.actions}{margin-top:18px}.${s.hero} .${s.actions} a{font-size:13px;padding:10px 12px}.clockgrid{grid-template-columns:1fr}.${s.hero} [class*="_inner"]{min-height:360px}.${s.hero} [class*="_back"]{padding:22px}.${s.hero} [class*="_benefits"]{gap:12px}.${s.hero} [class*="_title"]{font-size:26px}.${s.hero} [class*="_hint"]{font-size:10px}.clockgrid label{font-size:14px}#more>div{padding:24px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}

#quick{display:block;background:#faf9f5;padding-top:36px}
#time{padding-bottom:0}
#your-time{padding-top:42px}
.${s.page} #quick,.${s.page} #time{scroll-margin-top:80px}
.${s.page} .${s.header}{position:static}
.${s.scrollTrack}{display:none}
.${s.heroGrid}{box-sizing:border-box}
.${s.trainerCopy} .profile{background:#e1eaff;border-radius:16px;padding:20px;display:block;margin-top:18px;color:#142d57}
.profile b{display:flex;gap:12px;align-items:center;font-size:18px;letter-spacing:-.03em}
.profile b:before{content:'in';font:bold 21px Arial;letter-spacing:-1px;padding:3px 6px;color:white;background:#0a66c2;border-radius:5px}
.profile span{display:block;font-size:15px;margin-top:10px;line-height:1.5}
.profile:hover b{text-decoration:underline}
#training-main .indexnav{display:flex;justify-content:center;gap:12px;padding:20px;flex-wrap:wrap;background:#252335;color:white}
.indexnav a{padding:10px 15px;background:#ffffff18;border-radius:24px;font-size:14px;font-weight:600}
.indexnav a:hover{background:#fff;color:#222}

.bmExtra{max-width:1192px;width:calc(100% - 40px);margin:12px auto;background:#f6f5ef;border-radius:20px;overflow:hidden}
.bmExtra summary{padding:19px 24px;cursor:pointer;font-size:18px;font-weight:650}
.bmExtra[open] summary{background:#e8e3fb}
.bmExtra summary:hover{text-decoration:underline}
.bmGuide{display:flex;align-items:center;justify-content:space-between;gap:18px;border-radius:22px;background:#262235;color:#fff;margin:30px auto;padding:clamp(22px,4vw,44px);flex-wrap:wrap}
.bmGuide strong{display:block;font-size:clamp(26px,3.4vw,44px);letter-spacing:-.045em;line-height:1.08;margin-bottom:10px}
.bmGuide a{color:#211d18;background:#ffdc74;border-radius:40px;padding:14px 22px;font-weight:700}
#training-main #training{padding-block:48px 30px}
#training-main #garry{margin-top:42px;padding-block:44px}
#training-main #time{padding-top:16px}
#training-main #quick{margin-bottom:24px}
#training-main .bmExtra .${s.section}{padding-block:32px}
`}</style>
    <a className={s.skip} href="#training-main">Skip to training</a>
    <header className={s.header}>
      <div className={s.headerInner}>
        <a className={s.brand} href={siteUrl}>
          <Image src="/assets/brand/training-wordmark-light.webp" alt="Bear Media" width={480} height={301} sizes="76px" />
          <small>Practical AI training</small>
        </a>
        <nav aria-label="Training navigation">
          <a href="#quick">Quick demos</a><a href="/training/prompts">Prompt library</a><a href="#packages">Prices</a>
        </nav>
        <TrainingEnquiryLink className={s.headerCTA} href="#enquire" placement="header">Enquire <ArrowUpRight size={16} /></TrainingEnquiryLink>
      </div>
      <div className={s.scrollTrack} aria-hidden="true"><span /></div>
    </header>
    <main id="training-main" tabIndex={-1}>
      <StoryMotion />
      <BreadcrumbSchema items={[{ name: 'Home', url: siteUrl }, { name: 'AI training', url }]} />
      <ServiceSchema name="Practical AI Training" description={description} serviceType="Practical AI training" areaServed={['United Kingdom', 'Edinburgh', 'West Lothian', 'East Lothian', 'Midlothian']} provider="Bear Media" url={url} />
      <section className={s.hero} aria-labelledby="hero-title">
        <div className={`${s.shell} ${s.heroGrid}`}>
          <div className={s.heroCopy}>
            <p className={s.kicker}>Bear Media · Practical AI training</p>
            <h1 id="hero-title"><span>Less admin.</span><span>More time <em>for you.</em></span></h1>

            <p className={s.lede}>Still answering emails after dinner? I’ll show you how to turn rough notes into replies, quotes and follow-ups while the job’s still fresh in your mind.</p>
            <div className={s.actions}><a className={s.darkButton} href="#quick">Try a quick demo <ArrowDown size={17} /></a><TrainingEnquiryLink className={s.outline} href="#enquire" placement="hero">Enquire About Training <ArrowUpRight size={17} /></TrainingEnquiryLink></div>
            <a className={s.priceLink} href="#packages">Three-hour sessions from £750 · No VAT charged <ArrowDown size={14} aria-hidden="true" /></a>
          </div>
          <PortraitCard />
        </div>
        <div className={`${s.shell} ${s.delivery}`}>
          <span>In person across Edinburgh and the Lothians</span><span>Online across the UK</span>
          <a href="/training/prompts">Browse free prompts <ArrowDown size={15} /></a>
        </div>
      </section>

      <QuickDemos />
      <div className={s.shell+" bmGuide"}><div><strong>Try a prompt on your own work</strong><p>24 free prompts for quotes, client updates, marketing and more.</p></div><a href="/training/prompts">Open prompt library →</a></div>
      <section id="training" className={`${s.shell} ${s.section}`} aria-labelledby="training-title">
        <span id="how" className={s.legacyAnchor} aria-hidden="true" />
        <div className={s.chapterIntro} data-story-beat>
          <p className={s.kicker}>How the training works</p><h2 id="training-title">What happens <em>in three hours?</em></h2>

        </div>
        <ol className={s.steps} data-story-beat>
          {[
            ['Find', 'We look for repetitive tasks that take up time and pick a few worth improving.'],
            ['Set up', 'We explore suitable AI tools, settings and workflows for the way you work.'],
            ['Use', 'You practise with relevant examples and learn how to check and refine the results.'],
          ].map(([title, text], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
        <div id="packages" className={s.pricing} aria-labelledby="packages-title" data-story-beat>
          <h3 id="packages-title">Choose your training session.</h3>
          <p className={s.lede}>Prices cover everyone in the session.</p>
          <div className={s.packageGrid}>
            {[
              { title: 'One-to-one', people: '1 person', price: '£750', text: 'Focused on your own tasks, questions and pace.', placement: 'one-to-one' },
              { title: 'Small team', people: '2–3 people', price: '£950', text: 'Work through useful examples with a few colleagues.', placement: 'small-team' },
              { title: 'Team workshop', people: '4–5 people', price: '£1,250', text: 'Practise together around an agreed shared workflow.', placement: 'team-workshop' },
            ].map(item => <article className={s.packageCard} key={item.title}>
              <span className={s.packagePeople}>{item.people} · 3 hours</span><h4>{item.title}</h4>
              <p className={s.packagePrice}>{item.price}<span>per session · no VAT charged</span></p>
              <p>{item.text}</p>
              <TrainingEnquiryLink className={s.outline} href="#enquire" placement={`package-${item.placement}`}>Ask about {item.title.toLowerCase()} training <ArrowUpRight size={16} aria-hidden="true" /></TrainingEnquiryLink>
            </article>)}
          </div>
          <div className={s.packageDetails}>
            <p><strong>Where:</strong> In-person training in Edinburgh and the surrounding area, or online. Travel costs, if applicable, are agreed before booking.</p>
            <p><strong>Extra time:</strong> Additional training is £250/hour, agreed beforehand.</p>
            <p><strong>For teams:</strong> We agree a shared workflow and session scope before booking, so everyone gets useful practice.</p>
          </div>
        </div>
      </section>

      <section id="time" aria-label="Time savings calculator"><div className={s.shell+" clockgrid"}><div>
<p className={s.kicker}>Time calculator</p><h2>What could you get back each week?</h2>
<label htmlFor="minutes">Minutes saved per task <output id="mins">10 min</output></label><input type="range" id="minutes" min="1" max="60" defaultValue="10"/>
<label htmlFor="repeat">Tasks per week <output id="count">12</output></label><input type="range" id="repeat" min="1" max="50" defaultValue="12"/></div>
<div className="answer"><p className={s.kicker}>Your weekly estimate</p><strong id="total" aria-live="polite">2 hours</strong><p id="annual">That adds up to 96 hours over 48 working weeks.</p><p style={{marginTop:18}}>Try your own figures. Include time to check the draft when estimating how much you’d save.</p></div></div></section>


      <details className="bmExtra"><summary>Estimate the value of your time</summary>      <section id="your-time" className={`${s.shell} ${s.section}`} aria-labelledby="time-value-title">
        <h2 id="time-value-title">What are those hours worth?</h2>
        <div data-story-beat><TimeValue /></div>
      </section>

</details>
      <details className="bmExtra"><summary>Explore more demos by task, profession and AI tool</summary>      <section id="working-day" className={`${s.shell} ${s.section} ${s.split} ${s.dayScene}`} aria-labelledby="day-title">
        <span id="everyday" className={s.legacyAnchor} aria-hidden="true" />
        <div className={s.chapterIntro} data-story-beat>
          <p className={s.kicker}>A familiar working day</p>
          <h2 id="day-title">It all lands <em>at once.</em></h2>
          <p>A client changes a meeting. A supplier moves a delivery. The weekly update is still due.</p>
        </div>
        <div className={s.workingVisual} data-story-beat><WorkingDay /></div>
        <div className={s.dayOutro} data-story-beat>
          <h3>What if some of that became easier?</h3>
          <StoryStep href="#voice">Start with a voice note</StoryStep>
        </div>
      </section>

      <section id="voice" className={`${s.darkSection} ${s.section} ${s.voiceScene}`} aria-labelledby="voice-title">
        <div className={s.shell}>
          <div className={s.sceneIntro} data-story-beat>
            <p className={s.kicker}>Your office on the move</p>
            <h2 id="voice-title">Say it while it’s <em>fresh.</em></h2>
            <p className={s.lede}>Discover how voice conversations can help you capture ideas, organise notes and prepare your next actions while you’re away from your desk.</p>
          </div>
          <div data-story-beat><VoiceDemo /></div>
          <p className={s.note}>This illustrative example uses a synthetic voice, a prepared transcript and drafts. Use voice hands-free only when it is safe and legal, keep your attention on driving, and park safely before reviewing the screen, sending anything or giving approval.</p>
          <StoryStep href="#examples">Back at your desk, try another task</StoryStep>
        </div>
      </section>

      <section id="examples" className={`${s.shell} ${s.section}`} aria-labelledby="demos-title">
        <span id="try" className={s.legacyAnchor} aria-hidden="true" />
        <div className={s.chapterIntro} data-story-beat>
          <p className={s.kicker}>Try AI for yourself</p><h2 id="demos-title">Turn loose ends <em>into next steps.</em></h2>
          <p className={s.lede}>Choose a task and see what a useful first draft could look like.</p>
        </div>
        <div data-story-beat><DemoLab /></div>
        <p className={s.note}>Prepared examples use fictional information. Check facts, figures, tone and commitments before using an AI draft.</p>
        <StoryStep href="#professions">See how it fits your business</StoryStep>
      </section>

      <section className={`${s.tinted} ${s.section}`} id="professions" aria-labelledby="sector-title">
        <div className={s.shell}><div className={s.chapterIntro} data-story-beat><p className={s.kicker}>Choose your profession</p><h2 id="sector-title">Different businesses. <em>Familiar challenges.</em></h2></div>
          <div data-story-beat><SectorPicker /></div><p className={s.note}>Use these examples to prepare work for review. Qualified professionals remain responsible for advice and decisions.</p></div>
      </section>

      <section className={`${s.shell} ${s.section}`} aria-labelledby="products-title">
        <div className={s.chapterIntro} data-story-beat><p className={s.kicker}>ChatGPT, Work &amp; Copilot</p><h2 id="products-title">Pick the tool <em>for the task.</em></h2></div>
        <div data-story-beat><ProductPicker /></div><p className={s.note}>Features depend on your plan, connected services, permissions and organisational settings. Review drafts and give approval where required before third-party actions can proceed.</p>
      </section>

</details>
      <section id="garry" className={`${s.tinted} ${s.section}`} aria-labelledby="trainer-title">
        <div className={`${s.shell} ${s.trainer}`}>
          <div data-story-beat><p className={s.kicker}>Meet your trainer · West Lothian, Scotland</p><h2 id="trainer-title">Hi, I’m Garry Lynch.</h2></div>
          <div className={s.trainerCopy} data-story-beat>
            <p>I use AI in my own business to plan shoots, draft quotes and turn client feedback into a list of changes. I’ll show you the checks I make before anything goes to a client.</p>

            <a href="https://www.linkedin.com/in/garrylynch70/" className="profile" target="_blank" rel="noopener noreferrer"><b>Follow me on LinkedIn →</b><span>I share how I use AI at Bear Media and what forward deployed engineering (FDE) looks like in everyday business.</span></a></div>
        </div>
      </section>

      <section id="enquire" className={`${s.darkSection} ${s.section}`} aria-labelledby="enquire-title">
        <span id="contact" className={s.legacyAnchor} aria-hidden="true" />
        <div className={`${s.shell} ${s.split}`}>
          <div data-story-beat><p className={s.kicker}>Get started</p><h2 id="enquire-title">Let’s make your working day easier.</h2><p className={s.lede}>Tell me a little about your business and what you’d like help with. I’ll recommend a practical starting point.</p></div>
          <Enquiry deliveryConfigured={deliveryConfigured} />
        </div>
      </section>
    </main>
    <footer className={s.footer}>
      <div className={s.shell}>
        <a href={siteUrl}><Image src="/assets/brand/training-wordmark-light.webp" alt="Bear Media" width={480} height={301} sizes="88px" /></a>
        <span>West Lothian, Scotland</span>
        <a href="/privacy">Privacy</a>
        <a href="#training-main">Back to top ↑</a>
      </div>
    </footer>
  </div>
}

