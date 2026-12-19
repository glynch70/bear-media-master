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
const bank = [
  [
    "Construction & trades",
    "Builder",
    [
      [
        "Finish the site diary before you leave",
        "Turn [site notes] into a dated site diary. Group labour, work completed, deliveries, delays and outstanding decisions. Keep planned work separate from completed work. Flag missing facts. Finish with tomorrow’s actions, owners and deadlines. Never assume a check was passed. Use UK English and only the facts supplied.",
        "Tuesday. Three joiners. Six doors hung out of eight. Two frames missing. Foreman to chase by 8am Wednesday.",
      ],
      [
        "Variation request",
        "Compare the signed scope with the proposed change. Itemise extra labour, materials and delay for written approval.",
      ],
      [
        "Delivery clash",
        "Check the delivery diary against access windows. Flag overlaps and draft a rescheduling request.",
      ],
      [
        "Snagging list",
        "Group handover notes by room, responsible trade and outstanding evidence. Mark unresolved defects.",
      ],
      [
        "Weekly update",
        "Turn the week’s site reports into a client email separating completed work, delays and decisions due.",
      ],
    ],
  ],
  [
    "Construction & trades",
    "Electrician",
    [
      [
        "Which quote actually costs less?",
        "Compare [two wholesaler quotes] for [quantity and exact product code]. Check pack sizes, VAT basis and delivery. Show packs required, spare units and the delivered total for each. Flag mismatched codes or missing costs. Only recommend the cheaper option if the products and terms match. Use UK English and only the facts supplied.",
        "18 units of DL01. A sells packs of 10 for £96 delivered. B sells singles at £10 plus £15 delivery per order. Both include VAT.",
      ],
      [
        "Enquiry triage",
        "Turn the enquiry into questions about room, access, desired outcome and timing. Leave technical decisions for the site visit.",
      ],
      [
        "Quote exclusions",
        "Compare the estimate with the customer's request. Flag missing fittings, making good and disposal costs.",
      ],
      [
        "Return visits",
        "Sort open jobs by parts arrival and confirmed access. List customers needing a call before booking.",
      ],
      [
        "Handover pack",
        "Compare the supplied paperwork checklist with the documents received. Flag missing files without certifying compliance.",
      ],
    ],
  ],
  [
    "Construction & trades",
    "Plumber",
    [
      [
        "Avoid a second trip to the merchant",
        "Compare [my confirmed parts list] with [usable van stock]. Match exact product codes and units only. Show required, on hand and still needed. List unclear items separately. Draft a collection enquiry asking the branch to confirm stock and price. Don’t suggest substitutes or place an order. Use UK English and only the facts supplied.",
        "Need six valves V15 and four elbows E22. Van has two V15 and five E22. One loose valve has no label.",
      ],
      [
        "Extra fitting",
        "Compare the agreed bathroom quote with a new tap request. Draft a separate approval text showing supplied costs.",
      ],
      [
        "Parts delay",
        "Write a customer update from supplier notes. Distinguish expected delivery from a confirmed return visit.",
      ],
      [
        "Call-out record",
        "Turn job notes into a work record with reported issue, observations, work done and outstanding items.",
      ],
      [
        "Merchant returns",
        "Match unused stock to receipts by code. List quantities, return deadlines and missing proof.",
      ],
    ],
  ],
  [
    "Construction & trades",
    "Joiner",
    [
      [
        "Get the details before a site visit",
        "Draft a reply under 90 words to [wardrobe enquiry]. Ask only for missing details about approximate width, height, depth, obstacles, internal layout and finish. Ask for a photo without personal items. Explain final measurements need checking on site. Don’t quote or promise a fitting date. Use UK English and only the facts supplied.",
        "Two alcoves, each roughly 1.2m wide. Painted doors, shelves on one side and hanging space on the other.",
      ],
      [
        "Cut list check",
        "Compare the approved cutting list with the order. Flag missing quantities, unit differences and duplicate labels without changing dimensions.",
      ],
      [
        "Finish choices",
        "Summarise approved finish samples and costs in a customer sign-off email with one decision per item.",
      ],
      [
        "Workshop schedule",
        "Sequence confirmed workshop jobs around material deliveries and fitting dates. Flag unrealistic overlaps.",
      ],
      [
        "Decking enquiry",
        "Draft a reply asking only for missing information on size, material, access and photos before quoting.",
      ],
    ],
  ],
  [
    "Clinics & healthcare",
    "Vet practice",
    [
      [
        "Answer new pet registration queries",
        "Use [approved practice registration policy] to draft a short reception reply to [general enquiry]. Separate registration from booking an appointment. Explain how to arrange transfer of records. Never ask for private details in a public message. Flag gaps for staff and leave clinical questions to the vet. Use UK English and only the facts supplied.",
        "New owner asks if registering books a visit. Policy says register via secure form, book separately and phone reception about previous records.",
      ],
      [
        "Reception handover",
        "Group anonymous reception tasks by booking, records and payment. Route clinical questions to a vet without assessing them.",
      ],
      [
        "Holiday hours",
        "Check branch hours for conflicting dates. Draft a notice per branch with verified out-of-hours contacts only.",
      ],
      [
        "Repeat enquiries",
        "Group general phone topics into FAQs using approved practice wording. Flag answers requiring a vet.",
      ],
      [
        "Review reply",
        "Draft a discreet response to a waiting-time complaint. Invite private contact without confirming attendance.",
      ],
    ],
  ],
  [
    "Clinics & healthcare",
    "Optician",
    [
      [
        "Is the whole order ready?",
        "Use [anonymous order notes] and [collection policy] to draft a short collection text. Distinguish delivered, checked and ready. If only part of the order is ready, say exactly which part. Don’t invent a date. If nothing is cleared, write an internal action instead. Exclude prescription details. Use UK English and only the facts supplied.",
        "Everyday glasses checked and ready. Sunglasses delivered but awaiting checks. Separate collection allowed by appointment.",
      ],
      [
        "Frame availability",
        "Match requested frame references, colours and sizes against stock. List exact matches and items to order.",
      ],
      [
        "Booking FAQs",
        "Turn approved appointment instructions into five concise questions and answers for first-time visitors.",
      ],
      [
        "Lab delays",
        "Convert anonymous lab updates into order status messages. Avoid promising collection until staff confirm readiness.",
      ],
      [
        "Display audit",
        "Compare frame display counts with inventory by model. List discrepancies and what to recount.",
      ],
    ],
  ],
  [
    "Clinics & healthcare",
    "Dental practice",
    [
      [
        "Fill a gap in the diary",
        "Draft a text under 160 characters for [available slot] using [approved booking policy]. Include the date, time and how to respond. Make clear the slot needs confirmation. Use no patient details. Don’t choose recipients or assign clinical priority. Show the character count for me to check. Use UK English and only the facts supplied.",
        "Tuesday 9 February at 2pm. Phone reception to request it. Booking is confirmed only by the team.",
      ],
      [
        "New patient reply",
        "Use the registration policy to explain availability, waiting lists and how to apply without promising acceptance.",
      ],
      [
        "Reception rota",
        "Compare reception shifts with opening times. List uncovered periods and possible swaps for manager review.",
      ],
      [
        "Fee queries",
        "Turn the public fee list into a short reply distinguishing fixed fees and estimates. Leave individual costs to the practice.",
      ],
      [
        "Feedback themes",
        "Group anonymised comments by booking, waiting and communication. Suggest one admin improvement per theme.",
      ],
    ],
  ],
  [
    "Clinics & healthcare",
    "Cosmetic clinic",
    [
      [
        "Explain the fee before booking",
        "Using [approved consultation policy], reply to [general fee question] in under 75 words. Explain the fee, what it covers and whether it comes off a later booking. Flag anything the policy doesn’t answer. Don’t recommend a treatment, assess suitability or promise results. Use UK English and only the facts supplied.",
        "Example policy only. £30 for a 20-minute consultation. Fee not deducted later. Customer also asks about cancellations.",
      ],
      [
        "Consultation enquiries",
        "Draft a neutral booking reply from the approved FAQ. Refer suitability questions to the clinician.",
      ],
      [
        "Rescheduling",
        "Compare the requested change with the cancellation terms. Flag unclear deadlines before drafting a reply.",
      ],
      [
        "Website review",
        "Highlight unsupported outcome claims in service copy. Suggest neutral alternatives for clinical review.",
      ],
      [
        "Room bookings",
        "Check the room diary against booking lengths and approved turnaround times. List conflicts without moving appointments.",
      ],
    ],
  ],
  [
    "Outdoor & property maintenance",
    "Landscaper",
    [
      [
        "Garden brief",
        "Turn site notes into a client brief covering intended use, access, retained features and undecided materials.",
      ],
      [
        "Compare paving prices",
        "Convert comparable pack prices into cost per square metre using stated coverage and delivery. Flag missing data.",
      ],
      [
        "Weather delays",
        "Use the revised programme to explain affected work and next update without guessing a restart date.",
      ],
      [
        "Plant order",
        "Reconcile the approved planting schedule with nursery availability by variety and size. Flag gaps without substitutions.",
      ],
      [
        "Handover",
        "Turn agreed care notes into a seasonal checklist separating customer tasks and booked visits.",
      ],
    ],
  ],
  [
    "Outdoor & property maintenance",
    "Gardener",
    [
      [
        "Round planning",
        "Group recurring jobs by supplied area, duration and visit frequency. Flag travel gaps and overbooked days.",
      ],
      [
        "First visit",
        "Draft questions about garden size, access, waste removal and priorities from a new enquiry.",
      ],
      [
        "Seasonal renewals",
        "Use last season's visit totals and current rates to draft a renewal with clear inclusions.",
      ],
      [
        "Visit summary",
        "Turn a voice note into a short list of work done, waste removed and tasks for next time.",
      ],
      [
        "Lost time",
        "Compare booked hours with logged visits and travel. Show which rounds consistently overrun.",
      ],
    ],
  ],
  [
    "Outdoor & property maintenance",
    "Tree surgeon",
    [
      [
        "Survey enquiries",
        "Draft a request for location context, access, photos and ownership information without assessing tree condition.",
      ],
      [
        "Permission tracker",
        "Organise supplied permission records by reference, status and expiry. Flag missing confirmations for professional review.",
      ],
      [
        "Waste options",
        "Compare quoted removal, chipping and log retention options in plain language with stated costs.",
      ],
      [
        "Neighbour notice",
        "Write a polite notice using agreed dates, expected disruption and contact arrangements.",
      ],
      [
        "Crew diary",
        "Compare scheduled jobs with confirmed crew and equipment availability. Flag gaps for supervisor review.",
      ],
    ],
  ],
  [
    "Outdoor & property maintenance",
    "Fencing contractor",
    [
      [
        "Fence enquiry",
        "Ask about approximate length, preferred style, gates, access and existing fence removal before survey.",
      ],
      [
        "Supplier order",
        "Match approved panel and post quantities to supplier pack sizes. Show surplus and cost including delivery.",
      ],
      [
        "Boundary questions",
        "List unresolved boundary and access questions from site notes for written client confirmation.",
      ],
      [
        "Gate changes",
        "Compare the original gate specification with requested upgrades. Summarise price differences for approval.",
      ],
      [
        "Completion record",
        "Create a handover checklist covering agreed work, outstanding snags and supplied warranty documents.",
      ],
    ],
  ],
  [
    "Motoring & transport",
    "Driving instructor",
    [
      [
        "Lesson summary",
        "Turn anonymous lesson notes into two specific strengths, one agreed practice goal and a friendly pupil recap. Don’t assess test readiness.",
      ],
      [
        "Lesson gaps",
        "Compare lesson durations, pickup areas and travel allowances. Find bookable gaps without moving pupils.",
      ],
      [
        "Block bookings",
        "Reconcile prepaid hours against lessons used and confirmed cancellations. Show the remaining balance and disputed entries.",
      ],
      [
        "Parent update",
        "Rewrite approved progress points in encouraging language for an authorised recipient. Exclude private notes.",
      ],
      [
        "Test-day diary",
        "Compare confirmed test slots with lessons and travel buffers. Flag vehicle conflicts and draft rearrangement texts.",
      ],
    ],
  ],
  [
    "Motoring & transport",
    "Independent garage",
    [
      [
        "Explain a repair",
        "Translate technician notes into plain English. Separate findings from recommendations without adding a diagnosis.",
      ],
      [
        "Parts quotes",
        "Compare exact part references across suppliers including delivery, exchange surcharge and return conditions.",
      ],
      [
        "Authorise extras",
        "Draft a request for approval showing original work, additional findings and revised total before proceeding.",
      ],
      [
        "Workshop capacity",
        "Compare booked labour hours with technician availability and parts arrival. Flag uncertain completion times.",
      ],
      [
        "Collection text",
        "Turn signed-off job notes into a collection message with confirmed opening hours and balance due.",
      ],
    ],
  ],
  [
    "Motoring & transport",
    "Car detailer",
    [
      [
        "Package match",
        "Compare the customer request with published packages. Explain inclusions and flag work that needs inspection.",
      ],
      [
        "Before and after",
        "Turn verified work notes into a short reel script showing the actual stages without promising permanent results.",
      ],
      [
        "Mobile visit",
        "Draft a pre-visit checklist from the business’s access, parking and utility requirements.",
      ],
      [
        "Product costs",
        "Calculate cost per job from recorded product use and purchase prices. Show unit conversions and missing quantities.",
      ],
      [
        "Rebooking",
        "Draft a friendly maintenance reminder based on the agreed schedule without assuming a booking.",
      ],
    ],
  ],
  [
    "Motoring & transport",
    "Private hire operator",
    [
      [
        "Airport quote",
        "Identify missing pickup, flight, luggage and passenger details. Draft a quote request without promising capacity.",
      ],
      [
        "Dispatch clashes",
        "Check anonymous journeys against driver shifts, vehicle capacity and supplied travel times. Flag clashes.",
      ],
      [
        "Waiting charges",
        "Calculate waiting time using recorded arrival, departure and approved tariff. Show any disputed assumptions.",
      ],
      [
        "Pickup instructions",
        "Turn confirmed pickup arrangements into a short text with meeting point and contact instructions.",
      ],
      [
        "Account journeys",
        "Match journey references to monthly billing lines and list duplicates or missing trips.",
      ],
    ],
  ],
  [
    "Property",
    "Estate agent",
    [
      [
        "Listing draft",
        "Write a 100-word listing from verified features. Flag missing measurements and unsupported location claims.",
      ],
      [
        "Viewing feedback",
        "Group anonymous viewing comments into recurring themes and questions for the seller. Separate opinion from fact.",
      ],
      [
        "Valuation follow-up",
        "Draft a follow-up summarising services and agreed next steps without implying an instruction.",
      ],
      [
        "Launch checklist",
        "Compare photography, floor plan and listing approvals with the target launch. Flag missing sign-offs.",
      ],
      [
        "Viewing route",
        "Arrange viewings using supplied travel times, keys and access windows. List impossible connections.",
      ],
    ],
  ],
  [
    "Property",
    "Letting agent",
    [
      [
        "Repair reports",
        "Group anonymous requests by property code and trade. Flag safety mentions for immediate human review without diagnosing.",
      ],
      [
        "Inventory comparison",
        "Compare check-in and checkout notes room by room. Flag changes and missing evidence without assigning liability.",
      ],
      [
        "Contractor access",
        "Match contractor slots with confirmed access windows. Draft messages requesting agreement.",
      ],
      [
        "Advert checks",
        "Compare listing copy with approved property facts, dates and fees. Flag discrepancies.",
      ],
      [
        "Owner update",
        "Summarise completed repairs, outstanding quotes and decisions required in a short monthly email.",
      ],
    ],
  ],
  [
    "Property",
    "Property developer",
    [
      [
        "Plot tracker",
        "Summarise progress by plot, trade, blocker and next milestone from site reports.",
      ],
      [
        "Selections deadline",
        "Turn approved finish options into a buyer decision list with confirmed cut-off dates.",
      ],
      [
        "Show home content",
        "Plan a walkthrough using only completed rooms. Flag features that are optional upgrades.",
      ],
      [
        "Change register",
        "Extract proposed changes from meeting notes and separate authorised items from pending costs.",
      ],
      [
        "Handover gaps",
        "Compare the approved handover checklist with available documents per plot and list missing items.",
      ],
    ],
  ],
  [
    "Property",
    "Property inspector",
    [
      [
        "Inspection prep",
        "Turn the agreed scope and access notes into a visit checklist highlighting inaccessible areas.",
      ],
      [
        "Photo index",
        "Group photo filenames and captions by room and observation. Flag unmatched images.",
      ],
      [
        "Report consistency",
        "Compare summary findings with detailed notes and flag conflicting descriptions or missing references.",
      ],
      [
        "Plain English summary",
        "Rewrite signed-off observations for a homeowner without changing severity, certainty or recommendations.",
      ],
      [
        "Reinspection",
        "Match previous observations with supplied evidence and list items awaiting professional confirmation.",
      ],
    ],
  ],
  [
    "Hair, beauty & personal care",
    "Hairdresser",
    [
      [
        "Cancellation slot",
        "Use the diary gap and service durations to list appointments that fit including turnaround. Draft a short availability post.",
      ],
      [
        "Colour booking",
        "Turn approved consultation requirements into a booking reminder without giving personalised advice.",
      ],
      [
        "Chair revenue",
        "Calculate revenue per booked hour across services from anonymised totals. Flag missing time or cost data.",
      ],
      [
        "Salon stock",
        "Compare recorded usage with retail and backwash stock. List items below reorder levels.",
      ],
      [
        "Rebooking message",
        "Write two friendly reminders using the agreed return interval and booking link.",
      ],
    ],
  ],
  [
    "Hair, beauty & personal care",
    "Barber",
    [
      [
        "Walk-in board",
        "Turn today's rota and appointments into a walk-in availability notice without promising wait times.",
      ],
      [
        "Service menu",
        "Rewrite the price list so customers can distinguish cuts, beard trims and combined appointments.",
      ],
      [
        "Quiet periods",
        "Group anonymised bookings by weekday and hour. Identify gaps and suggest one trial change.",
      ],
      [
        "No-show reminder",
        "Turn the published cancellation policy into a friendly SMS without inventing penalties.",
      ],
      [
        "Portfolio captions",
        "Write three short captions using approved cut descriptions and avoiding identifying details.",
      ],
    ],
  ],
  [
    "Hair, beauty & personal care",
    "Nail technician",
    [
      [
        "Design enquiry",
        "Ask about length, design complexity, removal and preferred dates. Leave price open until confirmed.",
      ],
      [
        "Slot length",
        "Combine supplied service and add-on durations to check whether the requested set fits the gap.",
      ],
      [
        "Product reorder",
        "Compare weekly colour usage against stock and lead times. Prioritise low stock by booked demand.",
      ],
      [
        "Price breakdown",
        "Turn the selected service and published extras into an itemised estimate with assumptions marked.",
      ],
      [
        "Gallery planning",
        "Group approved designs by style and season into five posts with different hooks.",
      ],
    ],
  ],
  [
    "Hair, beauty & personal care",
    "Beauty therapist",
    [
      [
        "Booking guide",
        "Summarise the approved service menu by duration, price and booking process without suitability claims.",
      ],
      [
        "Room turnaround",
        "Check appointments against supplied reset times and flag gaps needing manager review.",
      ],
      [
        "Gift vouchers",
        "Match voucher codes to redemption records. Flag partial balances and unclear expiry terms.",
      ],
      [
        "First visit",
        "Create a short arrival email using approved timings, directions and check-in instructions.",
      ],
      [
        "Feedback replies",
        "Draft private follow-up wording for anonymous service concerns without confirming attendance publicly.",
      ],
    ],
  ],
  [
    "Food & hospitality",
    "Restaurant",
    [
      [
        "Ingredient prices",
        "Compare invoices by unit cost, allowing for pack size. Rank increases by impact on weekly spend.",
      ],
      [
        "Menu costing",
        "Calculate ingredient cost per portion from recipe quantities, purchase prices and yield. Identify missing costs.",
      ],
      [
        "Shift briefing",
        "Turn booking totals, events and approved specials into a five-point front-of-house briefing.",
      ],
      [
        "Table plan",
        "Match group sizes and confirmed times to available tables and turnover allowances. Flag clashes.",
      ],
      [
        "Review themes",
        "Group comments by food, service and wait times. Suggest one operational check per recurring issue.",
      ],
    ],
  ],
  [
    "Food & hospitality",
    "Takeaway",
    [
      [
        "Rush-hour orders",
        "Group anonymous orders by collection window and item. Flag duplicate references and unusual totals.",
      ],
      [
        "Deal margins",
        "Compare bundle revenue with listed ingredient, packaging and platform fees. Show missing cost assumptions.",
      ],
      [
        "Menu consistency",
        "Compare app and counter menus for mismatched prices and availability. Escalate allergen differences to staff.",
      ],
      [
        "Opening post",
        "Draft one local announcement with verified opening hours, collection options and ordering link.",
      ],
      [
        "Stock count",
        "Turn packaging counts and order volumes into a reorder list using stated minimum levels.",
      ],
    ],
  ],
  [
    "Food & hospitality",
    "Coffee shop",
    [
      [
        "Bake planning",
        "Use sell-through and waste logs by weekday to suggest a trial batch count. Show the evidence.",
      ],
      [
        "Milk deliveries",
        "Compare recorded usage by milk type with delivery dates and on-hand quantities. Flag potential shortages.",
      ],
      [
        "Specials board",
        "Turn the approved menu into a short chalkboard layout preserving prices and names.",
      ],
      [
        "Loyalty totals",
        "Reconcile loyalty redemptions with till records. Flag duplicate codes and unexplained differences.",
      ],
      [
        "Opening rota",
        "Assign listed opening tasks to available roles using supplied shift times. Flag uncovered tasks.",
      ],
    ],
  ],
  [
    "Food & hospitality",
    "Hotel or B&B",
    [
      [
        "Guest arrival",
        "Write a pre-arrival email with verified check-in, parking and breakfast information. Exclude codes and personal details.",
      ],
      [
        "Housekeeping list",
        "Group room codes by departure, stayover and arrival deadline. Flag early check-in conflicts.",
      ],
      [
        "Group enquiry",
        "Extract room nights, meal requests and missing information from a group brief. Draft a provisional reply.",
      ],
      [
        "Rate comparison",
        "Compare gross and net room revenue after supplied commissions and fees by booking channel.",
      ],
      [
        "Event photography",
        "Turn the event schedule into a shot list covering room setup, key moments and consent restrictions.",
      ],
    ],
  ],
  [
    "Pet businesses",
    "Dog walker",
    [
      [
        "Walking rounds",
        "Group anonymised bookings by area and time. Respect supplied group limits and exclusions. Flag conflicts.",
      ],
      [
        "Owner update",
        "Turn walk notes into a short message about the owner's dog without naming other dogs or locations.",
      ],
      [
        "Key handover",
        "Compare anonymous pickup codes with confirmed access status. List arrangements to confirm without storing key details.",
      ],
      [
        "Weekly billing",
        "Reconcile completed walks with prepaid packages and cancellation rules. Show disputed items separately.",
      ],
      [
        "Holiday cover",
        "Compare planned leave with recurring bookings and draft advance notices without promising alternative cover.",
      ],
    ],
  ],
  [
    "Pet businesses",
    "Dog groomer",
    [
      [
        "Grooming enquiry",
        "Ask for missing coat, size and requested service details. Leave price and time subject to assessment.",
      ],
      [
        "Appointment planning",
        "Check supplied grooming durations and cleaning buffers against the diary. Identify usable gaps.",
      ],
      [
        "Collection update",
        "Turn confirmed completion notes into a pickup text with agreed price and time.",
      ],
      [
        "Service history",
        "Summarise anonymous previous groom notes into requested preferences and questions for the owner.",
      ],
      [
        "Reel captions",
        "Write a consent-aware before-and-after caption using verified grooming steps only.",
      ],
    ],
  ],
  [
    "Pet businesses",
    "Dog trainer",
    [
      [
        "Session recap",
        "Turn trainer-approved notes into a brief owner recap preserving the exact agreed exercises and limits.",
      ],
      [
        "Course bookings",
        "Compare anonymised enrolments with capacity and payment status. Flag unconfirmed places.",
      ],
      [
        "Class reminder",
        "Draft a reminder with venue, arrival window and approved equipment list.",
      ],
      [
        "Progress summary",
        "Compare two sets of observations and describe recorded changes without diagnosing behaviour.",
      ],
      [
        "Workshop outline",
        "Organise supplied lesson material into a timed workshop with breaks and questions.",
      ],
    ],
  ],
  [
    "Pet businesses",
    "Boarding kennels or cattery",
    [
      [
        "Occupancy chart",
        "Build a daily occupancy table from anonymous bookings and capacity by unit. Flag overlaps and missing dates.",
      ],
      [
        "Check-in pack",
        "Create a packing reminder using the facility’s approved requirements and secure paperwork process.",
      ],
      [
        "Stay estimate",
        "Calculate nights and extras using published rates and check-out rules. Show unclear charges separately.",
      ],
      [
        "Daily handover",
        "Group anonymised operational notes by unit and outstanding task. Refer care queries to authorised staff.",
      ],
      [
        "Holiday enquiries",
        "Draft a waiting-list response for requested dates without guaranteeing a space.",
      ],
    ],
  ],
  [
    "Professional services",
    "Solicitor",
    [
      [
        "Initial enquiry",
        "Draft a neutral acknowledgement using the approved intake process. Avoid advice or implying an engagement.",
      ],
      [
        "Document checklist",
        "Compare an anonymous file index with the supplied checklist. Flag missing versions for solicitor review.",
      ],
      [
        "Meeting record",
        "Separate recorded instructions, open questions and follow-up actions from redacted attendance notes.",
      ],
      [
        "Plain language",
        "Rewrite approved client information for readability. Flag wording that may change legal meaning.",
      ],
      [
        "Matter timeline",
        "Order anonymised events by supplied dates. Highlight inconsistencies without calculating legal deadlines.",
      ],
    ],
  ],
  [
    "Professional services",
    "Accountant",
    [
      [
        "Receipts chase",
        "Compare anonymised transaction references against evidence received. Draft one grouped request for missing receipts.",
      ],
      [
        "Duplicate entries",
        "Flag possible duplicate invoices by date, amount and reference. Preserve all rows for review.",
      ],
      [
        "Month-end checklist",
        "Turn close notes into a task table by owner, dependency and due date.",
      ],
      [
        "Variance explanation",
        "Show actual versus budget differences by category and ask questions about unexplained movements.",
      ],
      [
        "Meeting agenda",
        "Turn outstanding bookkeeping questions into a prioritised agenda without making tax recommendations.",
      ],
    ],
  ],
  [
    "Professional services",
    "Mortgage adviser",
    [
      [
        "Document tracker",
        "Compare anonymous file statuses with the approved lender list and flag missing or unclear evidence.",
      ],
      [
        "Appointment prep",
        "Draft a reminder using supplied meeting details and secure document instructions.",
      ],
      [
        "Case update",
        "Translate the recorded lender status into plain English without predicting approval or completion.",
      ],
      [
        "Lender questions",
        "Group unanswered process questions by case reference for a follow-up call.",
      ],
      [
        "Review audit",
        "Check a draft email for unsupported promises, implied guarantees or unverified rates and flag them for review.",
      ],
    ],
  ],
  [
    "Professional services",
    "Financial adviser",
    [
      [
        "Review agenda",
        "Turn anonymised meeting topics into a timed agenda without suggesting products or investments.",
      ],
      [
        "Action summary",
        "Separate agreed admin tasks from matters awaiting adviser sign-off and list owners.",
      ],
      [
        "Fee wording",
        "Rewrite approved fee information in plain English without changing amounts, conditions or exclusions.",
      ],
      [
        "File completeness",
        "Compare anonymous records with the firm’s review checklist. Flag missing dates and approvals.",
      ],
      [
        "Newsletter checks",
        "Highlight unsupported performance statements and ambiguous wording in the supplied draft for compliance review.",
      ],
    ],
  ],
  [
    "Fitness & wellbeing",
    "Personal trainer",
    [
      [
        "Session summary",
        "Turn agreed coaching notes into a recap without adding exercises or changing the programme.",
      ],
      [
        "Package balance",
        "Compare attended sessions with prepaid blocks and cancellation records. Flag disputed deductions.",
      ],
      [
        "Weekly diary",
        "Find available appointment slots around supplied travel and preparation times.",
      ],
      [
        "Client check-in",
        "Draft three open questions about scheduling, enjoyment and support without asking for private health data.",
      ],
      [
        "Class launch",
        "Write a short introductory post using confirmed format, time and capacity without promising outcomes.",
      ],
    ],
  ],
  [
    "Fitness & wellbeing",
    "Physiotherapist",
    [
      [
        "Referral admin",
        "Compare anonymised referral document statuses with the clinic checklist. Flag gaps for staff without triage.",
      ],
      [
        "Clinic letters",
        "Proofread approved generic appointment instructions and flag ambiguous directions or dates.",
      ],
      [
        "Equipment rota",
        "Compare room and equipment bookings across the diary. Flag resource conflicts.",
      ],
      [
        "Reception FAQ",
        "Create a plain-language guide to booking, payment and cancellation using only published policies.",
      ],
      [
        "Attendance report",
        "Compare anonymous appointment counts by day and calculate cancellation rates with denominators.",
      ],
    ],
  ],
  [
    "Fitness & wellbeing",
    "Yoga or Pilates instructor",
    [
      [
        "Class timetable",
        "Arrange confirmed class lengths and reset times around studio availability. Flag overlaps.",
      ],
      [
        "Waiting list",
        "Compare anonymous bookings with capacity and draft a vacancy message using the published allocation policy.",
      ],
      [
        "Workshop page",
        "Draft a workshop listing from the agreed theme, venue, equipment and price without health claims.",
      ],
      [
        "Pass balances",
        "Reconcile attendance with class packs and expiry policy. Flag unclear cases.",
      ],
      [
        "First class",
        "Turn approved studio guidance into a welcome note covering arrival, facilities and what to bring.",
      ],
    ],
  ],
  [
    "Fitness & wellbeing",
    "Counsellor or therapist",
    [
      [
        "First contact",
        "Draft a warm administrative reply using the published intake process. Leave all clinical questions to the practitioner.",
      ],
      [
        "Availability note",
        "Turn public appointment windows into a brief availability message without revealing existing bookings.",
      ],
      [
        "Room bookings",
        "Compare anonymous room reservations with sessions and required buffers. Flag conflicts.",
      ],
      [
        "Website tone",
        "Review service copy for confusing jargon, pressure or promised outcomes. Suggest calmer wording.",
      ],
      [
        "Policy FAQ",
        "Summarise the approved fee and cancellation policy. Flag exceptions requiring practitioner confirmation.",
      ],
    ],
  ],
  [
    "Creative businesses",
    "Photographer",
    [
      [
        "Shoot brief",
        "Turn the enquiry into a shot list by location, people, intended use and missing permissions.",
      ],
      [
        "Headshot rota",
        "Fit the supplied headcount into the available time with setup and breaks. Show minutes per person.",
      ],
      [
        "Selection chase",
        "Draft a friendly reminder with the agreed number of selects, gallery deadline and next step.",
      ],
      [
        "Usage request",
        "Compare the new usage request with the original licence. List differences and questions for review.",
      ],
      [
        "Job costing",
        "Total planning, travel, shooting, editing and delivery time at the supplied rate. Compare with the quoted fee.",
      ],
    ],
  ],
  [
    "Creative businesses",
    "Videographer",
    [
      [
        "Edit plan",
        "Build a timed 30-second edit from the available clips with a hook, captions and closing frame.",
      ],
      [
        "Interview questions",
        "Write five open questions based on the brief that invite concrete stories rather than scripted praise.",
      ],
      [
        "Revision tracker",
        "Group timecoded feedback by sequence. Flag contradictory requests and additions outside scope.",
      ],
      [
        "Filming schedule",
        "Arrange scenes by location, daylight windows and talent availability. Allow stated setup time.",
      ],
      [
        "Footage licence",
        "Draft a reply asking for missing channels, duration, territory, exclusivity and delivery format without granting rights.",
      ],
    ],
  ],
  [
    "Creative businesses",
    "Graphic designer",
    [
      [
        "Creative brief",
        "Turn scattered feedback into a brief covering audience, format, hierarchy and required assets.",
      ],
      [
        "Revision boundaries",
        "Compare the latest changes with the signed scope and draft a cost approval request for extras.",
      ],
      [
        "Print handover",
        "Compare export notes with printer requirements for dimensions, bleed and colour mode. Flag anything unverified.",
      ],
      [
        "Brand consistency",
        "Check supplied copy against brand terminology and capitalisation rules. List proposed edits.",
      ],
      [
        "Concept rationale",
        "Explain each supplied design option in terms of the client’s stated goals without inventing research.",
      ],
    ],
  ],
  [
    "Creative businesses",
    "Social media manager",
    [
      [
        "Content calendar",
        "Build a four-week plan using only approved assets and realistic posting capacity.",
      ],
      [
        "Repurpose a shoot",
        "Turn one shoot summary into different angles for a reel, carousel and local business update.",
      ],
      [
        "Monthly report",
        "Compare reach, clicks and enquiries across equal periods. Flag missing data and avoid causal claims.",
      ],
      [
        "Approval chase",
        "Summarise pending posts by deadline and draft a single clear approval request.",
      ],
      [
        "Comment bank",
        "Group anonymised recurring questions and draft replies from approved facts. Flag complaints for personal review.",
      ],
    ],
  ],
  [
    "Independent retail",
    "Florist",
    [
      [
        "Wedding enquiry",
        "Extract arrangements, date, venue and delivery requirements. Ask for missing quantities and budget without promising stock.",
      ],
      [
        "Stem order",
        "Total approved stem recipes across confirmed arrangements and round up by supplied bunch sizes.",
      ],
      [
        "Delivery rounds",
        "Group anonymous deliveries by postcode area and time window using supplied travel times. Flag clashes.",
      ],
      [
        "Substitution approval",
        "Draft a message explaining the unavailable bloom, authorised alternatives and any price difference.",
      ],
      [
        "Seasonal preorder",
        "Write an order deadline reminder with verified collection times and remaining product choices.",
      ],
    ],
  ],
  [
    "Independent retail",
    "Gift shop owner",
    [
      [
        "Gift shortlist",
        "Match in-stock items to the requested occasion and budget. Include wrapping costs and totals.",
      ],
      [
        "Slow sellers",
        "Compare units sold with opening stock and receipts. Flag slow lines without assuming a discount.",
      ],
      [
        "Window display",
        "Group available products into three display themes with a price range for each.",
      ],
      [
        "Supplier chase",
        "Compare outstanding orders with promised dates and draft a concise request for updates.",
      ],
      [
        "Click and collect",
        "Turn the approved collection process into a ready-to-collect message with opening hours and required proof.",
      ],
    ],
  ],
  [
    "Independent retail",
    "Furniture retailer",
    [
      [
        "Delivery access",
        "Draft a checklist asking customers to confirm doorway, stair and lift measurements without guaranteeing fit.",
      ],
      [
        "Range comparison",
        "Compare verified dimensions, finishes, delivery terms and prices for shortlisted products.",
      ],
      [
        "Lead time update",
        "Turn supplier changes into a customer message separating estimates from confirmed delivery dates.",
      ],
      [
        "Display stock",
        "Reconcile showroom item codes against sellable stock and floor samples. Flag differences.",
      ],
      [
        "After-sales issue",
        "Turn an anonymised damage report into a factual supplier request listing evidence and missing photos.",
      ],
    ],
  ],
  [
    "Independent retail",
    "Online retailer",
    [
      [
        "Listing refresh",
        "Turn verified product specs into a concise title, five benefits and a factual description.",
      ],
      [
        "Returns analysis",
        "Group anonymous returns by SKU and reason. Show rates only where order counts are available.",
      ],
      [
        "Dispatch backlog",
        "Sort outstanding orders by promised date and stock status. Flag orders requiring customer contact.",
      ],
      [
        "Marketplace fees",
        "Calculate contribution per item using supplied price, fees, postage and product cost. List missing costs.",
      ],
      [
        "Size guide",
        "Turn approved measurements into a consistent table. Highlight conflicting units and missing variants.",
      ],
    ],
  ],
  [
    "Weddings & events",
    "Wedding planner",
    [
      [
        "Running order",
        "Merge supplier timings with the couple’s priorities. Flag conflicts and build in stated travel buffers.",
      ],
      [
        "Supplier confirmations",
        "Group missing arrival times, contacts and setup requirements into individual supplier emails.",
      ],
      [
        "Seating plan",
        "Check anonymous guest codes against table capacity and supplied grouping rules. Flag duplicates and omissions.",
      ],
      [
        "Budget tracker",
        "Compare confirmed costs, deposits and balances. Separate provisional quotes from committed spend.",
      ],
      [
        "Wet weather plan",
        "Turn the venue’s approved alternative arrangements into a supplier checklist with decision deadlines.",
      ],
    ],
  ],
  [
    "Weddings & events",
    "Wedding venue",
    [
      [
        "Show round",
        "Create a personalised tour route from the enquiry, available rooms and stated priorities.",
      ],
      [
        "Package comparison",
        "Calculate totals for the same guest count across packages including supplied compulsory extras.",
      ],
      [
        "Room changeover",
        "Build a timed reset checklist from ceremony and reception layouts with staff assignments to confirm.",
      ],
      [
        "Final numbers",
        "Compare guest totals across seating, catering and evening lists. Flag inconsistencies.",
      ],
      [
        "Wedding follow-up",
        "Draft a friendly post-tour email covering requested dates, package choices and next steps without reserving a date.",
      ],
    ],
  ],
  [
    "Weddings & events",
    "DJ or musician",
    [
      [
        "Set planning",
        "Group the supplied song list by event stage and energy. Respect must-play and exclusion lists.",
      ],
      [
        "Equipment brief",
        "Compare the venue’s confirmed provision with the agreed rider. List missing items for the venue.",
      ],
      [
        "Booking estimate",
        "Calculate performance, travel, setup and agreed extra time from supplied rates.",
      ],
      [
        "Music requests",
        "Remove duplicate entries and flag requests that contradict the couple’s preferences.",
      ],
      [
        "Event cues",
        "Turn the running order into a cue sheet for introductions, speeches, first dance and finish.",
      ],
    ],
  ],
  [
    "Weddings & events",
    "Event caterer",
    [
      [
        "Portion totals",
        "Scale approved recipe quantities to confirmed covers and show pack rounding separately.",
      ],
      [
        "Dietary requests",
        "Organise anonymous requests by service and flag missing confirmations for the chef. Never infer allergen safety.",
      ],
      [
        "Delivery schedule",
        "Plan dispatch and arrival slots from agreed service times and venue access restrictions.",
      ],
      [
        "Menu quote",
        "Calculate food, staffing, equipment and delivery costs from supplied figures with clear exclusions.",
      ],
      [
        "Post-event review",
        "Compare planned and actual portions per dish. Identify waste patterns and questions for the next event.",
      ],
    ],
  ],
  [
    "Community & charities",
    "Charity manager",
    [
      [
        "Funding application",
        "Map verified project evidence to funder questions and word limits. Flag unsupported claims.",
      ],
      [
        "Impact report",
        "Turn verified activity figures into a short report separating attendance from demonstrated outcomes.",
      ],
      [
        "Donation thanks",
        "Draft a warm thank-you using approved project facts without inventing individual impact.",
      ],
      [
        "Event costs",
        "Compare venue, photography and catering quotes against the event budget. Show outstanding costs.",
      ],
      [
        "Volunteer brief",
        "Turn an event schedule into role cards with times, tasks and the approved escalation route.",
      ],
    ],
  ],
  [
    "Community & charities",
    "Community trust",
    [
      [
        "Heritage caption",
        "Write a short exhibition caption from archive notes. Keep disputed dates separate from verified facts.",
      ],
      [
        "Committee minutes",
        "Extract decisions, actions and owners from redacted minutes. Separate proposals from votes.",
      ],
      [
        "Consultation themes",
        "Group anonymised responses by theme and count mentions without claiming representativeness.",
      ],
      [
        "Website content",
        "Compare approved page outlines with received material. List missing images, permissions and copy.",
      ],
      [
        "Public meeting",
        "Draft a plain-language invitation using confirmed agenda, venue, access information and joining details.",
      ],
    ],
  ],
  [
    "Community & charities",
    "Sports club",
    [
      [
        "Fixture notice",
        "Turn confirmed fixture details into a public post excluding personal details and private team arrangements.",
      ],
      [
        "Equipment audit",
        "Compare kit stock by size with aggregate requirements and calculate shortfalls.",
      ],
      [
        "Sponsor update",
        "Summarise delivered sponsorship commitments and identify missing evidence for the next update.",
      ],
      [
        "Pitch allocation",
        "Check training slots against pitches, bookings and turnaround rules. Flag clashes.",
      ],
      [
        "Fundraiser report",
        "Reconcile ticket totals, donations and expenses. Separate pledged funds from cash received.",
      ],
    ],
  ],
  [
    "Community & charities",
    "Volunteer coordinator",
    [
      [
        "Shift cover",
        "Match anonymous availability codes to required roles and times. Flag gaps without assuming qualifications.",
      ],
      [
        "Induction checklist",
        "Turn approved onboarding guidance into a first-day checklist and sign-off list.",
      ],
      [
        "Reminder text",
        "Draft a short reminder with arrival time, meeting point and how to report absence.",
      ],
      [
        "Hours report",
        "Sum volunteer hours by project and month. Flag duplicate shifts and missing finish times.",
      ],
      [
        "Handover brief",
        "Turn shift notes into completed tasks, open items and decisions needing coordinator review.",
      ],
    ],
  ],
  [
    "Cleaning & home services",
    "Domestic cleaner",
    [
      [
        "First clean",
        "Ask for missing room count, access arrangements and priorities. Separate deep-clean extras from routine work.",
      ],
      [
        "Round planning",
        "Sequence anonymous visits using supplied travel times and frequency. Flag unworkable gaps.",
      ],
      [
        "Recurring quote",
        "Estimate monthly costs using stated frequency and visit rate. Explain assumptions for five-week months.",
      ],
      [
        "Extra tasks",
        "Compare a customer’s latest request with the agreed checklist and draft a reply about additional time.",
      ],
      [
        "Visit update",
        "Turn notes into a short message covering completed work and anything deferred.",
      ],
    ],
  ],
  [
    "Cleaning & home services",
    "Commercial cleaner",
    [
      [
        "Tender review",
        "Map the site brief to room types, required frequencies and unanswered pricing questions.",
      ],
      [
        "Shift allocation",
        "Compare contracted cleaning hours with the rota by site. Show shortfalls and overlaps.",
      ],
      [
        "Inspection summary",
        "Group quality check notes by location and recurrence. Assign follow-up only where agreed.",
      ],
      [
        "Supply ordering",
        "Calculate consumable shortages from stock counts, usage and delivery schedule.",
      ],
      [
        "Contract review",
        "Compare requested extra areas with the agreed schedule and prepare a variation summary.",
      ],
    ],
  ],
  [
    "Cleaning & home services",
    "Window cleaner",
    [
      [
        "Route gaps",
        "Group customer codes by area and frequency. Identify nearby gaps using supplied travel times.",
      ],
      [
        "Weather postponement",
        "Draft a concise delay text stating when the next update is due without promising a new date.",
      ],
      [
        "Quote enquiry",
        "Ask for missing storeys, access, window count and inside or outside requirements before pricing.",
      ],
      [
        "Payment list",
        "Match reference codes to payments and flag uncertain matches before drafting reminders.",
      ],
      [
        "Round profitability",
        "Compare income with total cleaning and travel time per round. Show gross hourly revenue.",
      ],
    ],
  ],
  [
    "Cleaning & home services",
    "Carpet or upholstery cleaner",
    [
      [
        "Enquiry checklist",
        "Ask for room sizes, furniture type, access and relevant photos without promising stain removal.",
      ],
      [
        "Job estimate",
        "Calculate a provisional total from approved room rates and extras. Show any minimum charge.",
      ],
      [
        "Booking prep",
        "Write a pre-visit message from the business’s approved preparation notes only.",
      ],
      [
        "Job record",
        "Convert inspection notes into observed condition, agreed work and limitations for customer review.",
      ],
      [
        "Aftercare message",
        "Rewrite approved aftercare instructions in everyday language preserving all stated cautions.",
      ],
    ],
  ],
  [
    "Specialist trades",
    "Roofer",
    [
      [
        "Survey record",
        "Group inspection notes by roof area, observation and photo reference. Keep suspected causes separate.",
      ],
      [
        "Quote options",
        "Compare approved repair and replacement options by inclusions, exclusions and cost without choosing for the client.",
      ],
      [
        "Access booking",
        "Reconcile access equipment hire dates with the programme and flag gaps for the site lead.",
      ],
      [
        "Weather notice",
        "Draft a delay update using the site lead’s decision and next review time.",
      ],
      [
        "Supplier order",
        "Compare approved material quantities with pack sizes and delivery dates. Flag shortfalls for review.",
      ],
    ],
  ],
  [
    "Specialist trades",
    "Painter and decorator",
    [
      [
        "Room estimate",
        "Calculate paint quantities from supplied net areas, coats and stated coverage. Show rounding to available tins.",
      ],
      [
        "Colour sign-off",
        "Build a room-by-room schedule of approved finish, colour code and outstanding choices.",
      ],
      [
        "Prep work",
        "Separate agreed preparation from additional repairs in the survey notes. Draft an approval request.",
      ],
      [
        "Access plan",
        "Sequence rooms using the customer's availability and supplied drying times. Flag conflicts.",
      ],
      [
        "Snag visit",
        "Group touch-up requests by room and finish. Identify missing colour references before attending.",
      ],
    ],
  ],
  [
    "Specialist trades",
    "Kitchen fitter",
    [
      [
        "Delivery check",
        "Reconcile the approved kitchen schedule with delivered unit codes and quantities. Flag missing panels and duplicates.",
      ],
      [
        "Trade coordination",
        "Sequence confirmed visits and dependencies across trades. Flag any work waiting on sign-off.",
      ],
      [
        "Client decisions",
        "Extract outstanding handle, finish and appliance choices with supplied order deadlines.",
      ],
      [
        "Extra work",
        "Compare site changes with the agreed installation quote and draft an itemised variation.",
      ],
      [
        "Handover list",
        "Group outstanding snags, manuals and warranty documents by responsible supplier.",
      ],
    ],
  ],
  [
    "Specialist trades",
    "Bathroom fitter",
    [
      [
        "Survey brief",
        "Turn customer notes into a checklist of layout preferences, retained fittings and missing measurements.",
      ],
      [
        "Tile order",
        "Use supplied net area, agreed allowance and box coverage to calculate whole boxes. Show surplus separately.",
      ],
      [
        "Fixture tracker",
        "Compare approved product codes with order confirmations, delivery dates and missing accessories.",
      ],
      [
        "Progress update",
        "Summarise completed stages and next visits. Flag access arrangements and delays needing agreement.",
      ],
      [
        "Final walkthrough",
        "Turn signed-off scope into a room checklist for finishes, outstanding work and documents to hand over.",
      ],
    ],
  ],
];
const aliases = [
  "construction company contractor builders construction companies",
  "sparky electrical contractor",
  "plumbing heating",
  "chippy carpenter woodworking",
  "vet vetinary veterinary surgeon",
  "optometrist eyewear",
  "dentist dentistry",
  "aesthetics cosmetics beautician",
  "landscaping garden design",
  "gardening",
  "arborist arboriculture",
  "fencing decking contractor fencer",
  "driving school lessons",
  "mechanic repairs MOT",
  "valeter valet valeting",
  "taxi cab chauffeur",
  "estate agency real estate",
  "letting agency lettings rental",
  "housing development",
  "surveyor property inspection",
  "salon hair stylist",
  "barbershop",
  "nails manicure",
  "beauty salon",
  "food dining",
  "take away takeaway fish chip shop",
  "cafe café barista",
  "bed breakfast b&b guest house",
  "dog walking",
  "dog grooming",
  "dog training",
  "kennels cattery boarding",
  "lawyer legal law firm",
  "bookkeeping bookkeeper accounting",
  "mortgage broker advisor",
  "IFA financial planning advisor",
  "PT fitness coach gym",
  "physio physiotherapy",
  "yoga pilates teacher",
  "counselling therapy counselor",
  "photography",
  "video production filming drone",
  "graphic design branding",
  "social media marketing",
  "flowers",
  "gift shop",
  "furniture shop",
  "ecommerce e-commerce shop",
  "weddings planner coordinator",
  "events venue",
  "DJ band music musician",
  "catering",
  "charity charities nonprofit",
  "trust heritage",
  "sports football rugby",
  "voluntary organisation volunteering",
  "domestic cleaning house cleaner",
  "office cleaning",
  "window cleaning",
  "carpets upholstery cleaning",
  "roofing",
  "painting decorating",
  "kitchens fitter installation",
  "bathrooms installation",
];
const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const sectors = [...new Set(bank.map((r) => r[0]))];
const roles = bank.map(([sector, name, rows], idx) => ({
  sector,
  name,
  alias: aliases[idx] + " " + name + "s",
  id: slug(name),
  tone: colours[[0, 2, 1, 3][Math.floor(idx / 4) % 4]],
  tasks: rows.map(([title, body, example]) => ({
    title,
    body,
    example,
    id: slug(name + " " + title),
  })),
}));
const general = {
  name: "Everyday business",
  id: "everyday",
  tone: "#ffe096",
  tasks: items.map((i) => ({ ...i, body: promptFor(i) })),
};
const all = [general, ...roles];
function build(r, t) {
  if (r === general) return t.body;
  let limit = [
    "Clinics & healthcare",
    "Fitness & wellbeing",
    "Professional services",
  ].includes(r.sector)
    ? "Keep this to administration. Do not give clinical, legal or financial advice, assess suitability or make a decision for a professional. "
    : "";
  return (
    "My business area: " +
    r.name +
    ".\n\n" +
    t.body +
    "\n\n" +
    limit +
    "Use plain UK English. Use only the information I supply. Flag missing details or conflicting figures instead of guessing. Show your working for any calculations. Keep customer-facing copy separate from internal checks.\n\nMy notes:\n[Paste anonymised details here]"
  );
}
const goals = [
  [
    "Find where I could save time",
    "Ask me up to three short questions about the repetitive work I do, the tools I use and what takes longest. Wait for my answers. Then suggest five practical tasks specific to my job, with an example input and a ready-to-copy prompt for each. Start with the easiest one to try this week. Do not guess how much time I will save.",
  ],
  [
    "Reply to an enquiry",
    "Draft a friendly reply of up to 100 words. Address what was asked and ask only for missing details that would change the next step. Do not promise availability or quote prices I have not supplied. Include a shorter text message version.",
  ],
  [
    "Prepare a quote",
    "Separate included work, exclusions and optional extras. Create an itemised draft from the quantities and prices I provide. Show calculations and flag unclear tax, travel or materials costs. If costs are missing, give me a checklist of what to price.",
  ],
  [
    "Organise a busy day",
    "Build a realistic running order around fixed commitments, travel and preparation. Separate urgent work from tasks that can wait. Highlight clashes and tell me what needs confirming. Do not move any appointments.",
  ],
  [
    "Turn notes into actions",
    "Extract decisions and actions from my notes. Show the owner, due date and any dependencies for each action. Mark gaps as unconfirmed. Finish with a brief follow-up message.",
  ],
  [
    "Write a social post",
    "Turn one example of my work into a short post for local customers. Open with the problem, explain what I did and finish with one useful question. Include a photo idea. Do not invent results, testimonials or locations.",
  ],
  [
    "Help with my own task",
    "Help me complete the task below. Ask for essential missing information first. Then give me a usable first draft in the most suitable format for my job and a short checklist for reviewing it.",
  ],
];
function Builder({ initial = "", back }) {
  const [job, setJob] = useState(initial.slice(0, 80)),
    [goal, setGoal] = useState(0),
    [notes, setNotes] = useState(""),
    [feedback, feedbackSet] = useState("");
  const output = useRef(null);
  const valid =
    job.trim().length > 1 && (goal !== 6 || notes.trim().length > 1);
  const prompt = valid
    ? [
        "My profession: " + job.trim() + ".",
        goals[goal][1],
        notes.trim()
          ? "My task and context: " + notes.trim()
          : goal
            ? "Ask me for the details you need before drafting anything."
            : "",
        "Use plain UK English and examples that fit my work. Keep facts separate from suggestions. Flag anything I need to verify. Do not request confidential or identifying information.",
      ]
        .filter(Boolean)
        .join("\n\n")
    : "";
  function clear() {
    feedbackSet("");
    setJob("");
    setGoal(0);
    setNotes("");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      feedbackSet("Prompt copied");
    } catch {
      const r = document.createRange();
      r.selectNodeContents(output.current);
      const s = window.getSelection();
      s.removeAllRanges();
      s.addRange(r);
      feedbackSet("Select the prompt and choose Copy on your device.");
    }
  }
  return (
    <>
      <button className="return" onClick={back}>
        ← Back to the library
      </button>
      <section className="maker">
        <div className="brief">
          <span className="brow">Your own prompt</span>
          <h1>
            What do <em>you do?</em>
          </h1>
          <label>
            Job or profession
            <input
              autoComplete="off"
              type="text"
              value={job}
              maxLength={80}
              placeholder="e.g. Piano tuner"
              onChange={(e) => {
                setJob(e.target.value);
                feedbackSet("");
              }}
            />
          </label>
          <label>
            What would you like help with?
            <select
              value={goal}
              onChange={(e) => {
                setGoal(Number(e.target.value));
                feedbackSet("");
              }}
            >
              {goals.map(([name], i) => (
                <option key={name} value={i}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label>
            {goal === 6
              ? "Describe the task"
              : "Add a little detail (optional)"}
            <textarea
              autoComplete="off"
              value={notes}
              maxLength={500}
              onChange={(e) => {
                setNotes(e.target.value);
                feedbackSet("");
              }}
              placeholder="e.g. I visit customers at home and spend evenings organising repeat bookings."
            />
          </label>
          <p>Leave out names, addresses and confidential details.</p>
          <button className="return" onClick={clear}>
            Start again
          </button>
        </div>
        <div className="draft">
          <span className="brow">Your prompt</span>
          <h2>{valid ? goals[goal][0] : "Start with your job title"}</h2>
          {valid ? (
            <>
              <div ref={output} className="draftText">
                {prompt}
              </div>
              <button className="original" onClick={copy}>
                Copy prompt
              </button>
              <div className="notice" role="status">
                {feedback}
              </div>
              <p>
                Paste this into ChatGPT or Copilot. Check the answer before
                using it.
              </p>
            </>
          ) : (
            <p>
              {goal === 6 && job.trim().length > 1
                ? "Describe what you want to get done."
                : "Type your profession and a prompt will appear here. Choose a task to make it more specific."}
            </p>
          )}
        </div>
      </section>
    </>
  );
}

export default function Library() {
  const [term, search] = useState(""),
    [filter, change] = useState(""),
    [selected, set] = useState(""),
    [notice, status] = useState("");
  const [oldTerm, setOldTerm] = useState("");
  const input = useRef(null),
    copyArea = useRef(null);
  const role = all.find((r) => r.tasks.some((t) => t.id === selected)),
    task = role?.tasks.find((t) => t.id === selected);
  function sync() {
    const hash = location.hash.slice(1);
    const match = all.find((r) => r.id === hash);
    set(match ? match.tasks[0].id : hash);
    status("");
  }
  useEffect(() => {
    sync();
    const navigate = () => {
      setOldTerm("");
      sync();
    };
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  function go(id) {
    setOldTerm("");
    history.pushState(null, "", "#" + id);
    sync();
    window.scrollTo(0, 0);
  }
  function reset() {
    setOldTerm("");
    history.pushState(null, "", location.pathname + location.search);
    set("");
    change("");
    search("");
    status("");
    window.scrollTo(0, 0);
  }
  const tokens = term.toLowerCase().trim().split(/\s+/);
  const matches = (s) => tokens.every((w) => s.toLowerCase().includes(w));
  const filtered = roles.filter(
    (r) =>
      (!filter || r.sector === filter) &&
      matches(
        r.name +
          " " +
          r.alias +
          " " +
          r.sector +
          " " +
          r.tasks.map((t) => t.title).join(" "),
      ),
  );
  async function clipboard(link) {
    const value = link
      ? location.origin + location.pathname + "#" + task.id
      : build(role, task);
    try {
      await navigator.clipboard.writeText(value);
      status(link ? "Link copied" : "Prompt copied");
    } catch {
      const area = copyArea.current;
      area.hidden = false;
      area.value = value;
      area.select();
      status("Select the text and choose Copy.");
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

.bmLibrary header{height:82px}.bmLibrary header img{width:76px}.bmLibrary .intro{background:#ffe59d;padding:clamp(24px,4vw,52px);border-radius:26px}.bmLibrary .intro h1{font-size:clamp(47px,5.8vw,84px);line-height:1.02;letter-spacing:-.071em;margin:14px 0}.bmLibrary .intro em{white-space:nowrap;line-height:1}.bmLibrary .intro p{font-size:17px;max-width:610px}.bmLibrary .brow{font-size:12px;font-weight:700;letter-spacing:1.7px;text-transform:uppercase}.bmLibrary .find{margin:22px 0}.bmLibrary .find input{min-width:0;width:100%}.bmLibrary .sectors{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.bmLibrary .industry{background:white;border:1px solid #ddd9d1;border-radius:19px;overflow:hidden}.bmLibrary .industry h2{font-size:21px;line-height:1.1;display:flex;align-items:center;min-height:82px;background:var(--tone);padding:15px 18px;margin:0;letter-spacing:-.04em}.bmLibrary .industry button,.bmLibrary .task{border-bottom:1px solid #eeeae4;width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px;text-align:left;padding:13px 16px;font-size:15px;min-height:54px;line-height:1.23}.bmLibrary .industry button:hover,.bmLibrary .task:hover{background:#f4f1ea}.bmLibrary .industry button:after{content:'→';color:#56534c}.bmLibrary .count{font-size:15px}.bmLibrary .count button,.bmLibrary .return{text-decoration:underline;text-underline-offset:4px}.bmLibrary .return{margin-bottom:8px}
.bmLibrary .roleTitle{font-size:clamp(34px,5vw,63px);font-weight:750;line-height:1.1;margin:8px 0 22px;letter-spacing:-.055em}.bmLibrary .task{font-size:17px;font-weight:600;border-radius:12px;padding:17px;background:#fff;margin:0 0 9px}.bmLibrary .task[aria-pressed=true]{background:var(--tone);box-shadow:inset 0 0 0 2px #252329}.bmLibrary .tools{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:20px 0 12px}.bmLibrary .tools button{padding:13px 19px;border:1px solid #222;border-radius:30px;margin:0;font-weight:bold;width:auto}.bmLibrary .tools button:hover{background:#453375;color:white}.bmLibrary .legacy{max-height:630px;overflow:auto;padding:3px}.bmLibrary textarea{width:100%;min-height:120px}.bmLibrary .original{background:#272338;color:white;border-radius:30px;padding:12px 20px;font-weight:bold}.bmLibrary .notice{color:#225a43;font-weight:700}.bmLibrary .cap small{font-weight:700}.bmLibrary .intro .stack span{font:italic bold 38px Georgia}
@media(max-width:1030px){.bmLibrary .sectors{grid-template-columns:repeat(3,1fr)}}
@media(max-width:780px){.bmLibrary .sectors{grid-template-columns:repeat(2,1fr);gap:12px}.bmLibrary .intro h1{font-size:clamp(40px,8vw,60px)}.bmLibrary .count{gap:9px;flex-wrap:wrap}.bmLibrary .original{font-size:14px;padding:10px 14px}.bmLibrary .legacy{max-height:195px}.bmLibrary .task{font-size:15px;min-height:44px;padding:12px}.bmLibrary .tools{gap:8px}.bmLibrary .tools button{font-size:14px;padding:12px}.bmLibrary header{height:67px}.bmLibrary .intro p{font-size:16px}.bmLibrary .find{margin:14px 0 8px}}
@media(max-width:550px){.bmLibrary .sectors{grid-template-columns:1fr}.bmLibrary .industry h2{min-height:55px}.bmLibrary .intro{padding:22px 18px}.bmLibrary .intro h1{font-size:clamp(34px,9.6vw,50px)}.bmLibrary .industry button{min-height:47px}.bmLibrary .brow{font-size:11px}}

.bmLibrary .createBar{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:17px 23px;background:#e6deff;border-radius:18px;margin:16px 0}.bmLibrary .createBar p{font-size:15px;margin:0}.bmLibrary .createBar strong{font-size:19px;letter-spacing:-.04em}.bmLibrary .createBar button{flex-shrink:0}
.bmLibrary .maker{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.07fr);gap:20px;align-items:start}.bmLibrary .maker>div{border-radius:24px;padding:clamp(22px,3.2vw,42px)}.bmLibrary .brief{background:#ffe59d}.bmLibrary .maker h1{font-size:clamp(44px,5vw,69px);line-height:1.02;letter-spacing:-.07em;margin:14px 0 28px;font-weight:750}.bmLibrary .maker em{font:italic 1em Georgia;color:#47347a;white-space:nowrap}.bmLibrary .maker label{font-weight:650;display:block;margin:16px 0 0}.bmLibrary .maker :is(input,select,textarea){display:block;border:1px solid #37302a36;width:100%;background:white;border-radius:12px;padding:13px 14px;font:400 16px/1.4 Arial;margin:6px 0}.bmLibrary .maker textarea{resize:vertical;min-height:100px}.bmLibrary .maker p{font-size:15px;margin:12px 0 0}.bmLibrary .draft{background:#caf0dd;overflow-wrap:anywhere}.bmLibrary .draft h2{margin:16px 0;letter-spacing:-.055em;font-size:clamp(30px,3vw,40px);max-width:22ch}.bmLibrary .draftText{background:#fffefa;white-space:pre-line;padding:21px;border-radius:15px;margin-bottom:18px;line-height:1.45}.bmLibrary .notice{margin-top:10px}.bmLibrary .original:hover{background:#4b3886}.bmLibrary .brief .return{margin:10px 0 0}
@media(max-width:780px){.bmLibrary .maker{grid-template-columns:minmax(0,1fr)}.bmLibrary .createBar{align-items:stretch;flex-direction:column;gap:10px;padding:16px}.bmLibrary .draft button{width:100%}.bmLibrary .maker h1{font-size:39px}.bmLibrary .maker>div{padding:20px}.bmLibrary .maker select{font-size:16px}.bmLibrary .draftText{padding:15px}}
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
        {selected === "build" ? (
          <Builder initial={term} back={reset} />
        ) : !role ? (
          <>
            <div className="intro">
              <div>
                <div className="brow">Free AI prompt library</div>
                <h1>
                  What do you do
                  <br />
                  for <em>a living?</em>
                </h1>
                <p>
                  Choose your profession for five prompts you can use in ChatGPT
                  or Copilot.
                </p>
              </div>
              <div className="stack" aria-hidden="true">
                <span>&gt;_</span>
              </div>
            </div>
            <div className="find">
              <input
                ref={input}
                maxLength={80}
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    !filtered.length &&
                    !e.nativeEvent.isComposing
                  )
                    go("build");
                }}
                type="search"
                aria-label="Search jobs and tasks"
                placeholder="Try driving instructor, landscaper or quote"
                value={term}
                onChange={(e) => search(e.target.value)}
              />
              <select
                aria-label="Industry"
                value={filter}
                onChange={(e) => change(e.target.value)}
              >
                <option value="">All industries</option>
                {sectors.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="createBar">
              <div>
                <strong>
                  {filtered.length
                    ? "Can’t see your job?"
                    : "No matches for this search"}
                </strong>
                <p>
                  {filtered.length
                    ? "Build a prompt for any profession."
                    : "Use your own job title or clear the filters."}
                </p>
              </div>
              <button onClick={() => go("build")} className="original">
                Build my prompt →
              </button>
            </div>
            <div className="count">
              <span role="status">
                {filtered.length}{" "}
                {filtered.length === 1 ? "profession" : "professions"} ·{" "}
                {filtered.length * 5} prompts
              </span>
              {(filter || term) && (
                <button onClick={reset}>Clear filters</button>
              )}
              <button className="original" onClick={() => go("everyday")}>
                24 everyday prompts →
              </button>
            </div>

            <div className="sectors">
              {sectors.map((s) => {
                const rows = filtered.filter((r) => r.sector === s);
                return rows.length ? (
                  <div
                    key={s}
                    className="industry"
                    style={{ "--tone": rows[0].tone }}
                  >
                    <h2>{s}</h2>
                    {rows.map((r) => (
                      <button key={r.id} onClick={() => go(r.id)}>
                        {r.name}
                      </button>
                    ))}
                  </div>
                ) : null;
              })}
            </div>
          </>
        ) : (
          <div style={{ "--tone": role.tone }}>
            <button className="return" onClick={reset}>
              ← All professions
            </button>
            <div className="brow">
              {role.tasks.length} prompts · {role.sector || "Original library"}
            </div>
            <h1 className="roleTitle">{role.name}</h1>
            {role === general && (
              <div className="find">
                <input
                  type="search"
                  aria-label="Search everyday prompts"
                  placeholder="Search everyday prompts"
                  value={oldTerm}
                  onChange={(e) => {
                    const v = e.target.value;
                    setOldTerm(v);
                    const hit = items.find((t) =>
                      (t.title + " " + t.desc + " " + t.group)
                        .toLowerCase()
                        .includes(v.toLowerCase()),
                    );
                    if (hit) {
                      history.replaceState(null, "", "#" + hit.id);
                      sync();
                    }
                  }}
                />
              </div>
            )}
            {role === general &&
            !items.some((t) =>
              (t.title + " " + t.desc + " " + t.group)
                .toLowerCase()
                .includes(oldTerm.toLowerCase()),
            ) ? (
              <p>No matches. Try a shorter search.</p>
            ) : (
              <div className="layout">
                <div className={role === general ? "legacy" : ""}>
                  {role.tasks
                    .filter(
                      (t) =>
                        role !== general ||
                        (t.title + " " + t.desc + " " + t.group)
                          .toLowerCase()
                          .includes(oldTerm.toLowerCase()),
                    )
                    .map((t) => (
                      <button
                        key={t.id}
                        className="task"
                        aria-pressed={t === task}
                        onClick={() => {
                          history.replaceState(null, "", "#" + t.id);
                          sync();
                          if (innerWidth <= 780)
                            requestAnimationFrame(() =>
                              document
                                .querySelector(".bmLibrary article")
                                .scrollIntoView(),
                            );
                        }}
                      >
                        {t.title}
                      </button>
                    ))}
                </div>
                <article key={task.id} style={{ "--tint": role.tone }}>
                  <div className="cap">
                    <small>{task.group || role.name}</small>
                    <h2>{task.title}</h2>
                    {task.desc && <p>{task.desc}</p>}
                  </div>
                  <div className="body">
                    <blockquote>{build(role, task)}</blockquote>
                    <div className="tools">
                      <button className="copy" onClick={() => clipboard(false)}>
                        Copy prompt
                      </button>
                      <button onClick={() => clipboard(true)}>Copy link</button>
                    </div>
                    <div className="notice" role="status">
                      {notice}
                    </div>
                    <textarea
                      aria-label="Text to copy"
                      hidden
                      readOnly
                      ref={copyArea}
                    />
                    {task.example && (
                      <div className="sample">
                        <strong>Example input</strong>
                        <p>{task.example}</p>
                      </div>
                    )}
                    <p className="tip">
                      Replace the brackets with your own notes. Leave out names,
                      patient details and confidential information. Check the
                      draft before using it.
                    </p>
                    <button
                      className="back"
                      onClick={() => window.scrollTo(0, 0)}
                    >
                      ↑ Choose another prompt
                    </button>
                  </div>
                </article>
              </div>
            )}
          </div>
        )}
        <div className="end">
          <strong>Want to practise with your own business tasks?</strong>
          <a href="/training#enquire">Ask about training →</a>
        </div>
      </main>
    </div>
  );
}
