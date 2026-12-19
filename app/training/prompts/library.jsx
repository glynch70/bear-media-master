"use client";
import React, { useState, useRef, useEffect } from "react";
const groups = [
  [
    "Trades & construction",
    "estimate tools builder joiner construction site shed garden",
    [
      [
        "Reply to a decking enquiry",
        "A customer wants a price before you’ve seen the garden.",
        "Write a warm reply under 85 words. Ask about approximate size, preferred material, access and photos. Skip anything already answered. Explain what I need before I can quote. Don’t promise a visit or start date.",
        "Customer enquiry",
        "Looking for a timber deck about 4m by 3m. Can you price it?",
      ],
      [
        "Check a supplier quote",
        "Two suppliers have priced different parts of a job.",
        "Compare the quotes in a table covering quantities, units, delivery, VAT treatment and lead times. Flag differences that prevent a fair comparison. Show arithmetic for comparable totals only. Draft one short clarification email for each supplier.",
        "Quotes A and B",
        "A includes delivery. B lists a collection price only.",
      ],
      [
        "Turn site notes into a client update",
        "A delivery delay changes the plan for the week.",
        "Write a client update in three short paragraphs covering progress, changes and the next decision. Separate confirmed dates from estimates. Finish with one question if a decision is needed. Keep internal comments out.",
        "Site notes",
        "Base complete. Panels delayed. Supplier to call tomorrow.",
      ],
    ],
  ],
  [
    "Property & legal",
    "estate agents lettings solicitor new build property photography",
    [
      [
        "Plan a property shoot",
        "You need photos, a walkthrough and aerial views in one visit.",
        "Build a room-by-room shot list for stills and a vertical walkthrough. Order it to minimise doubling back. Mark anything needing access or tidying. Put aerial shots in a separate optional list subject to the operator’s checks.",
        "Property features and deliverables",
        "Six bedrooms, open-plan kitchen, garden and driveway.",
      ],
      [
        "Draft a property listing",
        "Turn viewing notes into a clear first draft.",
        "Write a 100-word property description followed by five factual selling points. Use only confirmed features. List missing details separately. Don’t infer room sizes, condition, school catchments or travel times.",
        "Verified property notes",
        "Upper flat, two bedrooms, shared garden, separate kitchen.",
      ],
      [
        "Prepare a first enquiry reply",
        "A buyer needs to know what happens next.",
        "Draft an acknowledgement for a solicitor to review. Ask for only the missing non-sensitive basics and explain the supplied next step. Give no legal advice, fee estimate or completion promise. Direct private documents to the firm’s approved secure process.",
        "Enquiry summary and approved process",
        "First-time buyer requesting a fee quote. Team to arrange an introductory call.",
      ],
    ],
  ],
  [
    "Health & wellbeing",
    "pharmacy therapist counselling aesthetics clinic healthcare vet",
    [
      [
        "Check holiday opening hours",
        "Several branches need separate opening-hours posts.",
        "Read my branch schedule. First flag missing dates, conflicting times and any mismatch between weekday and date. Produce one short Facebook notice per complete branch. Include reopening times only where confirmed. Do not add clinical advice.",
        "Branch codes, dates and times",
        "Branch A closed 25 December. Reopens 27 December at 9am.",
      ],
      [
        "Explain a first appointment",
        "People want to know what to expect before booking.",
        "Turn the approved service description into four plain-English FAQs covering booking, arrival, the session and follow-up. Leave unanswered questions for staff to check. Avoid advice, outcome claims and assumptions about the reader’s health.",
        "Public service information",
        "Introductory call available. Appointments by prior arrangement.",
      ],
      [
        "Reply to a sensitive review",
        "A public comment needs a discreet response.",
        "Draft a calm public reply under 55 words. Acknowledge the concern without confirming the person used our service or repeating private details. Invite them to use the supplied private contact route. Don’t make findings or promise compensation.",
        "General theme and approved contact route",
        "Concern about waiting times. Ask for the practice manager by phone.",
      ],
    ],
  ],
  [
    "Charities & community",
    "heritage trust event volunteer charity headshots archive",
    [
      [
        "Scope a charity event shoot",
        "An organiser needs a quote for photography and reels.",
        "Write a friendly scoping email. Ask only unanswered questions about timings, venues, permissions, interviews, deliverables, turnaround and use. Separate optional extras. Don’t imply free work or a discount.",
        "Event brief",
        "Evening fundraiser with speeches. Photos and a short reel requested.",
      ],
      [
        "Build a volunteer photo rota",
        "You have a short window for team headshots.",
        "Prepare a rota using anonymous participant numbers. Allow setup, individual slots, a group photo if requested and a buffer. Check the total minutes. If it won’t fit, suggest a workable alternative. Add a short reminder about consent.",
        "Headcount, time window and requirements",
        "15 volunteers, 90 minutes, 10 minutes setup and 10 minutes spare.",
      ],
      [
        "Write a heritage photo caption",
        "An archive image has an uncertain date.",
        "Write a 60-word exhibition caption using only verified notes. Put uncertain dates and identifications in a separate research list. End with one question local residents could help answer. Do not identify people from appearance.",
        "Archive notes",
        "Former village shop. Date unknown. Original sign visible.",
      ],
    ],
  ],
  [
    "Retail & local services",
    "sheds pet dogs grooming shops products bespoke market",
    [
      [
        "Turn a finished job into a post",
        "Show a bespoke build without sounding salesy.",
        "Write a 65-word Facebook post and a shorter Instagram caption. Open with the customer’s practical need, explain one design choice and close with a useful question. Don’t invent a testimonial, price or specification.",
        "Build notes",
        "Timber market huts with serving hatches for a seasonal market.",
      ],
      [
        "Send a customer handover note",
        "A made-to-order product is ready for collection.",
        "Draft a handover message with confirmed collection arrangements, what to bring and any approved care instructions. Separate anything I need to confirm. Don’t invent warranty terms, payment status or care advice.",
        "Confirmed arrangements",
        "Garden store ready. Collection by appointment. Customer to confirm vehicle access.",
      ],
      [
        "Write a year-end thank you",
        "A local dog business needs a caption for its reel.",
        "Write two warm thank-you captions under 55 words for a New Year reel. Mention one detail from the footage and thank customers. Use first person singular. No sales pitch, pet names or exaggerated claims.",
        "Footage and tone",
        "Clips of muddy walks and happy dogs. Light Scottish humour.",
      ],
    ],
  ],
  [
    "Marketing & media",
    "social video linkedin photography drone filming google business profile maps footage licensing",
    [
      [
        "Plan a 30-second reel",
        "You have footage but need an edit plan.",
        "Build a 30-second vertical edit using only the listed clips. Give start and end times, shot choice, short on-screen text and optional voiceover. Include a closing frame. Verify the timings total 30 seconds and flag missing shots.",
        "Available footage and aim",
        "Workshop detail, assembly, finished build, wide reveal. Encourage enquiries.",
      ],
      [
        "Adapt a story for three channels",
        "One job needs different posts for different audiences.",
        "Write a LinkedIn post focused on a lesson, a friendly Facebook update and a concise Google Business Profile post. Use the same verified facts. Give each a distinct opening and one appropriate next step. Avoid hashtags and invented results.",
        "Job notes and next step",
        "Photographed a newly finished kitchen. Wide shots and close-ups of joinery. Invite portfolio enquiries.",
      ],
      [
        "Qualify a footage licence request",
        "A producer wants to use a drone clip.",
        "Draft an email asking for missing information on clip ID, intended use, channels, territory, licence duration, exclusivity, required format and deadline. Don’t quote a fee, grant rights or promise delivery.",
        "Producer enquiry",
        "Looking for bridge aerials for a documentary. Worldwide online release.",
      ],
    ],
  ],
  [
    "Websites & design",
    "web developer logo seo content website design",
    [
      [
        "Turn website feedback into a brief",
        "A client sends a long list of changes.",
        "Group the requests into navigation, copy, visuals and functionality. Give each a clear acceptance check for mobile and desktop. Flag contradictions and requests outside the agreed scope. End with just the decisions I need from the client.",
        "Feedback and agreed scope",
        "Make the quote button stand out, move property search higher and shorten the homepage.",
      ],
      [
        "Chase missing website content",
        "A launch is waiting on client material.",
        "Write one polite email listing only outstanding assets, grouped by page. Distinguish launch blockers from items that can follow. Mention the agreed deadline only if supplied and ask for a single point of contact.",
        "Received and missing items",
        "Logo received. Need approved team bios, opening hours and permission to use photos.",
      ],
      [
        "Check a landing page for repetition",
        "A service page has become too long.",
        "Review the copy from a first-time customer’s perspective. Identify repeated claims with short quotes, recommend what to keep, merge or cut and propose a mobile reading order. Preserve prices, limitations and contact routes.",
        "Page copy",
        "Paste headings, paragraphs, offers and buttons in reading order.",
      ],
    ],
  ],
  [
    "Admin & sales",
    "small business meetings email invoice accounts follow up cost quote pricing",
    [
      [
        "Turn a voice note into actions",
        "You’ve just finished a client meeting.",
        "Create a table of actions, owners, deadlines and dependencies. Mark missing information as unconfirmed. Produce a short follow-up email that separates decisions from suggestions. Never assign work that wasn’t agreed.",
        "Anonymised meeting notes",
        "Client to approve images on Friday. Need a launch date. Draft copy after approval.",
      ],
      [
        "Follow up an unpaid invoice",
        "A payment reminder needs to sound human.",
        "Write a polite email and a shorter text. Include only supplied invoice details. If the due date is unclear, ask for payment status without calling it overdue. Ask when payment can be expected. Add no fees or threats.",
        "Invoice reference, amount, terms and status",
        "Invoice A, £300, due on receipt. No payment showing.",
      ],
      [
        "Spot unpaid extras",
        "A small revision has become a separate job.",
        "Compare the original scope with the new request. Separate included work from extras. Calculate additional time and cost using only my supplied figures, show the calculation and draft a friendly approval request before work starts.",
        "Scope, request, hours and rate",
        "One revision included and used. Two extra edits at 45 minutes each. Rate £75 per hour.",
      ],
    ],
  ],
];
const items = groups.flatMap(([group, tags, rows], index) =>
  rows.map(([title, desc, task, field, example]) => ({
    group,
    tags,
    title,
    desc,
    task,
    field,
    example,
    index,
    id: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  })),
);
const colours = [
  "#ffe096",
  "#c8baef",
  "#abe5ce",
  "#ffceb6",
  "#ffe096",
  "#abe5ce",
  "#c8baef",
  "#ffceb6",
];
const promptFor = (i) =>
  i.task +
  "\n\n" +
  i.field +
  ":\n[Paste your anonymised details here]\n\nUse UK English. Use only the facts supplied. Flag anything I need to check before using the result.";
export default function Library() {
  const [query, setQuery] = useState(""),
    [group, setGroup] = useState(""),
    [active, setActive] = useState(""),
    [status, setStatus] = useState("");
  const box = useRef(null);
  const matches = items.filter(
    (i) =>
      (!group || i.group === group) &&
      query
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .every((w) => Object.values(i).join(" ").toLowerCase().includes(w)),
  );
  const current = matches.find((i) => i.id === active) || matches[0];
  useEffect(() => {
    function sync() {
      const id = location.hash.slice(1);
      if (items.some((i) => i.id === id)) {
        setGroup("");
        setQuery("");
        setActive(id);
        setStatus("");
        requestAnimationFrame(() =>
          box.current?.scrollIntoView({ block: "start" }),
        );
      }
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function select(i) {
    setActive(i.id);
    setStatus("");
    history.replaceState(null, "", "#" + i.id);
    if (innerWidth <= 780) box.current?.scrollIntoView({ block: "start" });
  }
  function clear() {
    setActive("");
    setStatus("");
    history.replaceState(null, "", location.pathname + location.search);
  }
  async function copy(i) {
    try {
      await navigator.clipboard.writeText(promptFor(i));
      setStatus(i.id);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(box.current.querySelector("blockquote"));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      setStatus("manual");
    }
  }
  return (
    <div className="bmLibrary">
      <style>{`
.bmLibrary{background:#faf9f5;color:#21201e;min-height:100vh;font:16px/1.5 Arial,sans-serif;padding:0 5% 50px}.bmLibrary *{box-sizing:border-box}.bmLibrary a{color:inherit;text-decoration:none}.bmLibrary :is(button,select,input){font:inherit;color:inherit}.bmLibrary :is(a,button,select){cursor:pointer}.bmLibrary :focus-visible{outline:3px solid #7041c7;outline-offset:3px}
.bmLibrary header,.bmLibrary main{max-width:1170px;margin:auto}.bmLibrary header{display:flex;align-items:center;justify-content:space-between;height:90px;font-weight:bold;font-size:15px}.bmLibrary header img{width:86px;mix-blend-mode:multiply}.bmLibrary header a:hover{text-decoration:underline}
.bmLibrary .intro{background:#ffe59d;border-radius:26px;padding:clamp(22px,4vw,50px);display:flex;gap:24px;align-items:center;justify-content:space-between}
.bmLibrary h1{font-size:clamp(44px,6vw,82px);font-weight:750;letter-spacing:-.075em;line-height:.99;margin:0 0 16px}.bmLibrary em{font:italic 1.06em Georgia;letter-spacing:-.07em;color:#483478}.bmLibrary .intro p{max-width:580px;font-size:18px}.bmLibrary .stack{width:26%;position:relative;display:grid;place-items:center;min-height:145px}.bmLibrary .stack span,.bmLibrary .stack:before,.bmLibrary .stack:after{content:'';grid-area:1/1;width:145px;height:105px;border:2px solid #242226;border-radius:16px;background:#bfeada;transform:rotate(-15deg) translate(-12px,-5px)}.bmLibrary .stack:after{background:#c8b9f7;transform:rotate(12deg) translate(12px,-4px)}.bmLibrary .stack span{display:grid;place-items:center;background:#fffdf8;font:bold 51px monospace;transform:rotate(-3deg) translateY(12px);z-index:1;box-shadow:0 5px #242226}
.bmLibrary .find{display:flex;gap:12px;margin:24px 0 12px}.bmLibrary input,.bmLibrary select{background:white;border:1px solid #cfcac1;min-width:0;min-height:54px;border-radius:14px;padding:12px 16px}.bmLibrary input{flex:1}.bmLibrary .count{display:flex;align-items:center;justify-content:space-between;font-size:14px;margin-bottom:12px;color:#55514b}
.bmLibrary .layout{display:grid;grid-template-columns:38% 1fr;gap:22px;align-items:start}.bmLibrary .results{max-height:650px;overflow:auto;padding:5px 10px 5px 5px}.bmLibrary button{background:none;border:none;min-height:44px}.bmLibrary .results button{display:block;text-align:left;background:white;border:1px solid #dedcd6;border-radius:15px;padding:16px 18px;margin-bottom:10px;width:100%;font-size:18px;font-weight:bold;line-height:1.25;letter-spacing:-.025em}.bmLibrary small{font-size:13px;font-weight:500;display:block;letter-spacing:0;margin-bottom:6px}.bmLibrary .results button:hover{border-color:#555}.bmLibrary .results button[aria-pressed=true]{background:var(--tint);border-color:#222;box-shadow:0 3px #222}
.bmLibrary article{background:white;border-radius:22px;border:1px solid #dedcd6;overflow:hidden;scroll-margin-top:15px}.bmLibrary .cap{background:var(--tint);padding:25px 30px}.bmLibrary h2{font-size:clamp(29px,3vw,43px);font-weight:700;letter-spacing:-.055em;line-height:1.05;margin-bottom:10px}.bmLibrary .body{padding:24px 30px}.bmLibrary blockquote{white-space:pre-line;margin:0;line-height:1.54}.bmLibrary .copy{background:#201f20;color:white;border-radius:35px;padding:13px 26px;font-weight:bold;margin:20px 0 14px}.bmLibrary .sample{background:#f6f5f1;padding:16px;border-radius:14px;font-size:15px}.bmLibrary .tip{color:#57534e;font-size:14px;margin:14px 0}.bmLibrary .back{display:none}.bmLibrary .end{display:flex;justify-content:space-between;align-items:center;gap:15px;flex-wrap:wrap;background:#242136;color:white;padding:26px;border-radius:18px;margin-top:28px}.bmLibrary .end a{background:#ffe59d;color:#222;padding:12px 18px;border-radius:26px;font-weight:bold}
@media(max-width:780px){.bmLibrary header{height:72px}.bmLibrary header img{width:67px}.bmLibrary .intro p{font-size:16px}.bmLibrary .stack{display:none}.bmLibrary .find,.bmLibrary .layout{display:grid;grid-template-columns:minmax(0,1fr);gap:9px}.bmLibrary .results{max-height:220px}.bmLibrary .results button{padding:12px;font-size:16px}.bmLibrary .cap,.bmLibrary .body{padding:20px}.bmLibrary .back{display:block;text-decoration:underline}.bmLibrary .copy{width:100%}.bmLibrary input,.bmLibrary select{width:100%}}
`}</style>
      <header>
        <a href="/">
          <img
            src="/assets/brand/training-wordmark-light.webp"
            alt="Bear Media"
          />
        </a>
        <a href="/training">← AI training</a>
      </header>
      <main>
        <div className="intro">
          <div>
            <h1>
              AI prompt <em>library</em>
            </h1>
            <p>
              24 prompts based on tasks I’ve tackled with small businesses. Pick
              one, copy it into ChatGPT or Copilot and replace the text in
              brackets with your own notes.
            </p>
          </div>
          <div className="stack" aria-hidden="true">
            <span>&gt;_</span>
          </div>
        </div>
        <div className="find" id="search">
          <input
            type="search"
            aria-label="Search prompts"
            placeholder="Search quotes, photos, invoices…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              clear();
            }}
          />
          <select
            aria-label="Business area"
            value={group}
            onChange={(e) => {
              setGroup(e.target.value);
              clear();
            }}
          >
            <option value="">All business areas</option>
            {groups.map(([g]) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </div>
        <div className="count">
          <span role="status">
            {matches.length} of {items.length} prompts
          </span>
          {(query || group) && (
            <button
              onClick={() => {
                clear();
                setGroup("");
                setQuery("");
              }}
            >
              Clear filters ×
            </button>
          )}
        </div>
        {current ? (
          <div className="layout">
            <div className="results" aria-label="Matching prompts">
              {matches.map((i) => (
                <button
                  key={i.id}
                  style={{ "--tint": colours[i.index] }}
                  aria-pressed={i === current}
                  onClick={() => select(i)}
                >
                  <small>{i.group}</small>
                  {i.title}
                </button>
              ))}
            </div>
            <article ref={box} style={{ "--tint": colours[current.index] }}>
              <div className="cap">
                <small>{current.group}</small>
                <h2>{current.title}</h2>
                <p>{current.desc}</p>
              </div>
              <div className="body">
                <blockquote>{promptFor(current)}</blockquote>
                <button
                  className="copy"
                  aria-live="polite"
                  onClick={() => copy(current)}
                >
                  {status === current.id ? "Prompt copied ✓" : "Copy prompt"}
                </button>
                {status === "manual" && (
                  <p>Text selected. Choose Copy on your device.</p>
                )}
                <div className="sample">
                  <strong>Example input</strong>
                  <p>{current.example}</p>
                </div>
                <p className="tip">
                  Leave out names, addresses, patient details and confidential
                  information. Check the draft before you use it.
                </p>
                <a className="back" href="#search">
                  ↑ Choose another prompt
                </a>
              </div>
            </article>
          </div>
        ) : (
          <p>No matching prompts. Try a shorter search or clear the filters.</p>
        )}
        <div className="end">
          <strong>Want to practise with your own business tasks?</strong>
          <a href="/training#enquire">Ask about training →</a>
        </div>
      </main>
    </div>
  );
}
