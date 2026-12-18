export type Prompt = { id: string; sector: string; short: string; task: string; title: string; benefit: string; example: string; instruction: string }
export const prompts: Prompt[] = [
  {
    "id": "1-1",
    "sector": "Every business",
    "short": "General admin",
    "task": "Admin",
    "title": "Inbox triage",
    "benefit": "Prioritise a busy inbox",
    "example": "Five anonymised messages: a customer needs a reply today; a supplier confirms a delivery next Thursday; an invoice is overdue; a meeting is moved; a newsletter arrives.",
    "instruction": "Sort the messages into urgent action, this week, waiting for someone else and reference. Create a table with next action, owner, deadline and unanswered questions. Draft short replies only where needed."
  },
  {
    "id": "1-2",
    "sector": "Every business",
    "short": "General admin",
    "task": "Admin",
    "title": "Voice notes to actions",
    "benefit": "Turn rough notes into a plan",
    "example": "Call the supplier tomorrow. Send a revised quote after checking costs. Customer prefers a morning visit. Need to confirm availability.",
    "instruction": "Turn the notes into a concise summary and a checklist. Separate agreed commitments from ideas and missing information. Put only explicitly stated dates into the schedule."
  },
  {
    "id": "1-3",
    "sector": "Every business",
    "short": "General admin",
    "task": "Planning",
    "title": "Weekly priorities",
    "benefit": "Make the week manageable",
    "example": "Two client meetings, a quote due Wednesday, admin backlog, one site visit and half a day of protected work.",
    "instruction": "Create a practical weekly plan in a table with priorities, preparation, work blocks and buffers. Mark any clashes and tasks that can wait. Do not assume travel times or deadlines."
  },
  {
    "id": "1-4",
    "sector": "Every business",
    "short": "General admin",
    "task": "Communication",
    "title": "Professional email",
    "benefit": "Write a difficult reply",
    "example": "The customer wants extra work beyond the agreed scope. I can offer a revised quote before starting.",
    "instruction": "Draft a friendly, firm email explaining what is included, what is additional and the next step. Do not agree to extra work, prices or dates I have not approved. Keep it under 150 words."
  },
  {
    "id": "1-5",
    "sector": "Every business",
    "short": "General admin",
    "task": "Planning",
    "title": "Business review",
    "benefit": "Find repeatable time savings",
    "example": "Every week I manually rewrite enquiries, chase information and prepare a short update.",
    "instruction": "List the repetitive steps, identify where AI could help draft or organise, and suggest the smallest useful experiment. Make a simple before/after workflow and an evaluation checklist. Do not claim verified savings."
  },
  {
    "id": "2-1",
    "sector": "Trades & joinery",
    "short": "Trades",
    "task": "Sales",
    "title": "Qualify an enquiry",
    "benefit": "Get the information before quoting",
    "example": "A homeowner asks for a fitted storage unit but supplies no dimensions or material choice.",
    "instruction": "Write a short WhatsApp reply asking for the measurements, photos, preferred finish, access and timing. Avoid estimating price until the scope is clear."
  },
  {
    "id": "2-2",
    "sector": "Trades & joinery",
    "short": "Trades",
    "task": "Sales",
    "title": "Build a quotation scope",
    "benefit": "Create a reviewable scope of work",
    "example": "Supply and fit shelving; customer to clear room; finish to be confirmed; disposal excluded.",
    "instruction": "Draft a quotation outline: work included, exclusions, assumptions, dependencies and optional extras. Leave prices, lead times and warranty terms as placeholders. Flag missing measurements and approvals."
  },
  {
    "id": "2-3",
    "sector": "Trades & joinery",
    "short": "Trades",
    "task": "Marketing",
    "title": "Turn a job into marketing",
    "benefit": "Make content from completed work",
    "example": "A completed kitchen refurbishment with approved before-and-after photos, new worktops and fitted units.",
    "instruction": "Write a Facebook caption, Instagram caption, Google Business Profile update and short review-request message. Use only confirmed details. Do not invent customer quotes, material specifications or location."
  },
  {
    "id": "2-4",
    "sector": "Trades & joinery",
    "short": "Trades",
    "task": "Planning",
    "title": "Site visit checklist",
    "benefit": "Prepare for a job survey",
    "example": "A customer wants bespoke external storage and has mentioned a sloping garden.",
    "instruction": "Prepare a non-technical survey checklist: dimensions to record, photographs, access, customer questions and items for a competent person to verify. Do not give structural, electrical or compliance advice."
  },
  {
    "id": "3-1",
    "sector": "Construction & development",
    "short": "Construction",
    "task": "Admin",
    "title": "Site update",
    "benefit": "Turn a site diary into a clear update",
    "example": "Groundworks progressing; materials expected Friday; one drawing needs clarification; next inspection date not yet confirmed.",
    "instruction": "Draft a short project update with progress, dependencies, decisions needed, risks to flag and next actions. Separate confirmed facts from unverified notes and leave technical judgements to the responsible person."
  },
  {
    "id": "3-2",
    "sector": "Construction & development",
    "short": "Construction",
    "task": "Planning",
    "title": "Compare supplier quotations",
    "benefit": "Prepare a like-for-like comparison",
    "example": "Supplier A includes delivery; Supplier B excludes it; lead times differ and a specification is unclear.",
    "instruction": "Make a comparison table of price, quantities, scope, exclusions, delivery, expiry and unknowns. Leave blanks where information is missing. Highlight questions for suppliers rather than choosing on price alone."
  },
  {
    "id": "3-3",
    "sector": "Construction & development",
    "short": "Construction",
    "task": "Planning",
    "title": "Weekly coordination",
    "benefit": "Prepare the next coordination meeting",
    "example": "A delivery is pending, a subcontractor has asked for the latest drawing, and access needs confirming.",
    "instruction": "Create a meeting agenda and action register with responsible roles, decisions required, dependencies and deadlines only where stated. Flag anything requiring a safety or technical review."
  },
  {
    "id": "4-1",
    "sector": "Property & estate agency",
    "short": "Property",
    "task": "Marketing",
    "title": "Draft a property listing",
    "benefit": "Turn verified property notes into a listing",
    "example": "Two-bedroom flat; separate kitchen; communal garden; recently decorated; parking arrangements not confirmed.",
    "instruction": "Write a factual property description with a headline, features and viewing invitation. Do not invent dimensions, pricing, EPC ratings, transport times, tenure or legal details. Mark facts to verify before publishing."
  },
  {
    "id": "4-2",
    "sector": "Property & estate agency",
    "short": "Property",
    "task": "Communication",
    "title": "Prepare a viewing follow-up",
    "benefit": "Respond to a prospective buyer",
    "example": "A viewer likes the layout and asks about parking and the next steps; parking is not confirmed.",
    "instruction": "Draft a friendly follow-up email, answer only confirmed points, acknowledge outstanding questions and offer a next step. Avoid promises about availability, price or acceptance."
  },
  {
    "id": "4-3",
    "sector": "Property & estate agency",
    "short": "Property",
    "task": "Marketing",
    "title": "Create a property marketing checklist",
    "benefit": "Organise the launch of a listing",
    "example": "Photography, floor plan and a video are planned; seller approval and property details are pending.",
    "instruction": "Prepare a launch checklist for assets, fact checks, approvals, portal copy, social content and viewing arrangements. Label dependencies and leave private property and buyer information out."
  },
  {
    "id": "4-4",
    "sector": "Property & estate agency",
    "short": "Property",
    "task": "Admin",
    "title": "Organise inspection notes",
    "benefit": "Turn observations into a report outline",
    "example": "A room has a marked wall and a loose handle; photos taken; cause and repair responsibility unknown.",
    "instruction": "Produce a neutral room-by-room observation table with evidence references, items to clarify and next actions. Do not infer defects, causes, costs, legal liability or safety conclusions."
  },
  {
    "id": "5-1",
    "sector": "Legal & professional services",
    "short": "Professional",
    "task": "Communication",
    "title": "Client enquiry draft",
    "benefit": "Acknowledge a new enquiry",
    "example": "Someone asks whether the firm handles residential purchases and wants to know the next stage.",
    "instruction": "Draft a courteous acknowledgement explaining the general enquiry process and asking for only the non-sensitive information needed to route it. Do not offer legal advice, agree fees or suggest representation is confirmed."
  },
  {
    "id": "5-2",
    "sector": "Legal & professional services",
    "short": "Professional",
    "task": "Admin",
    "title": "Meeting action summary",
    "benefit": "Extract actions from non-confidential notes",
    "example": "Team agreed to update a public FAQ; review wording next week; one item still needs approval.",
    "instruction": "Create a short meeting record with decisions, outstanding questions, actions, owners and agreed dates. Identify ambiguous points and do not invent decisions or quote confidential content."
  },
  {
    "id": "5-3",
    "sector": "Legal & professional services",
    "short": "Professional",
    "task": "Marketing",
    "title": "Website FAQ draft",
    "benefit": "Explain a service clearly",
    "example": "Approved material says the firm offers residential conveyancing enquiries by appointment.",
    "instruction": "Create five plain-English FAQs based only on the approved content. Mark every answer needing a lawyer's review and do not add legal advice, statutory deadlines, eligibility or price claims."
  },
  {
    "id": "6-1",
    "sector": "Pharmacy & healthcare admin",
    "short": "Healthcare",
    "task": "Marketing",
    "title": "Public service announcement",
    "benefit": "Communicate an approved branch update",
    "example": "The pharmacy will close at 1 pm on a particular date; normal hours resume the next day.",
    "instruction": "Write a short website notice, social caption and printable sign using the confirmed dates and hours I supply. Do not provide dispensing, medicine or clinical guidance. Flag missing dates or emergency-contact details for staff review."
  },
  {
    "id": "6-2",
    "sector": "Pharmacy & healthcare admin",
    "short": "Healthcare",
    "task": "Communication",
    "title": "Draft an administrative FAQ",
    "benefit": "Answer routine non-clinical questions",
    "example": "Approved public details: opening hours, telephone number and how to contact the branch about appointment availability.",
    "instruction": "Create friendly FAQ drafts using only approved public information. For medicine, treatment, symptoms or urgent questions, direct readers to a qualified professional using the branch's approved wording."
  },
  {
    "id": "6-3",
    "sector": "Pharmacy & healthcare admin",
    "short": "Healthcare",
    "task": "Admin",
    "title": "Create a staff handover template",
    "benefit": "Standardise routine non-patient administration",
    "example": "General tasks: update opening-hours signage, check stationery stock and confirm the next delivery.",
    "instruction": "Create a reusable handover checklist with action, owner, due date and status fields. Do not include patient details, prescriptions, clinical decisions or personal data."
  },
  {
    "id": "7-1",
    "sector": "Veterinary practices",
    "short": "Veterinary",
    "task": "Communication",
    "title": "Practice enquiry reply",
    "benefit": "Prepare a reception response",
    "example": "An owner asks whether the practice accepts new registrations and how to arrange an appointment; availability unconfirmed.",
    "instruction": "Draft a warm reply explaining the approved registration route and offering to check availability. Do not give medical advice, diagnose, estimate treatment costs or promise an appointment."
  },
  {
    "id": "7-2",
    "sector": "Veterinary practices",
    "short": "Veterinary",
    "task": "Admin",
    "title": "Appointment information checklist",
    "benefit": "Prepare practical visitor information",
    "example": "The reception team wants a standard non-clinical message with arrival time, contact details and access guidance.",
    "instruction": "Create a reusable pre-visit administrative template with placeholders for approved appointment details and access information. Leave all clinical instructions to the veterinary team."
  },
  {
    "id": "7-3",
    "sector": "Veterinary practices",
    "short": "Veterinary",
    "task": "Marketing",
    "title": "Educational content planning",
    "benefit": "Plan useful general practice content",
    "example": "The team has approved topics on welcoming new clients, meeting reception staff and explaining online booking.",
    "instruction": "Make a two-week content plan using those approved topics, with caption ideas, a visual brief and a review role. Do not make veterinary health or treatment claims."
  },
  {
    "id": "8-1",
    "sector": "Therapy & wellbeing practices",
    "short": "Therapy",
    "task": "Communication",
    "title": "Booking enquiry",
    "benefit": "Respond without collecting sensitive details",
    "example": "A prospective client asks about booking an introductory call and whether remote appointments are available.",
    "instruction": "Write a warm, neutral administrative reply using only approved service and booking information. Do not request symptoms, case histories or other sensitive information; do not make therapeutic promises."
  },
  {
    "id": "8-2",
    "sector": "Therapy & wellbeing practices",
    "short": "Therapy",
    "task": "Marketing",
    "title": "Service page plain English",
    "benefit": "Make approved public copy easier to read",
    "example": "An approved service description mentions introductory conversations, online appointments and a contact form.",
    "instruction": "Rewrite the approved copy in approachable UK English with short headings. Preserve its meaning and flag any clinical, qualification or outcome claims for professional review."
  },
  {
    "id": "8-3",
    "sector": "Therapy & wellbeing practices",
    "short": "Therapy",
    "task": "Planning",
    "title": "Organise workshop logistics",
    "benefit": "Plan a non-clinical group event",
    "example": "A wellbeing facilitator wants a venue, sign-up method, resources checklist and reminder email.",
    "instruction": "Create an event preparation checklist and draft a logistical reminder. Leave participant details, accessibility needs and safeguarding arrangements to approved private processes."
  },
  {
    "id": "9-1",
    "sector": "Pet services & dog training",
    "short": "Pets",
    "task": "Communication",
    "title": "New client enquiry",
    "benefit": "Collect booking information safely",
    "example": "A dog owner asks about a training session and available dates; no booking has been agreed.",
    "instruction": "Draft a short reply explaining the approved booking process and asking for suitable general information. Avoid behaviour diagnoses, guarantees, or recommendations on managing unsafe situations."
  },
  {
    "id": "9-2",
    "sector": "Pet services & dog training",
    "short": "Pets",
    "task": "Admin",
    "title": "Session recap template",
    "benefit": "Create consistent follow-up notes",
    "example": "A trainer wants a neutral template for session date, agreed exercises, next appointment and questions.",
    "instruction": "Create a blank recap template for trainer-approved session notes. Do not add dog-training methods or health advice; mark exercises and recommendations for the trainer to enter."
  },
  {
    "id": "9-3",
    "sector": "Pet services & dog training",
    "short": "Pets",
    "task": "Marketing",
    "title": "Social post from a session",
    "benefit": "Share a positive training moment",
    "example": "An approved photo of a group session, with permission to publish; topic was practising attention around distractions.",
    "instruction": "Draft a natural social caption and invitation to enquire. Avoid names, unsupported transformations, guarantees or advice about animal behaviour."
  },
  {
    "id": "10-1",
    "sector": "Charities & community groups",
    "short": "Community",
    "task": "Admin",
    "title": "Meeting minutes",
    "benefit": "Give volunteers a useful action list",
    "example": "Committee discussed an exhibition, signage and a volunteer rota; venue booking to be confirmed.",
    "instruction": "Turn non-sensitive meeting notes into decisions, actions, owners, deadlines and open questions. Keep beneficiaries, donors and personal information out."
  },
  {
    "id": "10-2",
    "sector": "Charities & community groups",
    "short": "Community",
    "task": "Marketing",
    "title": "Volunteer recruitment",
    "benefit": "Make a clear invitation",
    "example": "A community event requires help setting up, welcoming visitors and clearing away.",
    "instruction": "Draft a friendly volunteer call-out with roles, time placeholders, sign-up method and accessibility information to confirm. Do not invent arrangements or collect sensitive data."
  },
  {
    "id": "10-3",
    "sector": "Charities & community groups",
    "short": "Community",
    "task": "Planning",
    "title": "Grant application planning",
    "benefit": "Prepare evidence before drafting",
    "example": "A public grant brief requests project aims, outcomes, a budget and a delivery timetable.",
    "instruction": "Turn the brief into an evidence-gathering checklist and application outline. Quote no invented impact figures, funder requirements, eligibility decisions or costs. Flag anything that must be checked against the original guidance."
  },
  {
    "id": "11-1",
    "sector": "Retail & manufacturing",
    "short": "Retail",
    "task": "Sales",
    "title": "Product enquiry reply",
    "benefit": "Answer product questions without guessing",
    "example": "A customer asks whether a made-to-order garden product can be built to a custom size and delivered.",
    "instruction": "Draft a helpful response asking for dimensions, intended use and general delivery area. Use only supplied product options; do not promise availability, price, specifications or delivery dates."
  },
  {
    "id": "11-2",
    "sector": "Retail & manufacturing",
    "short": "Retail",
    "task": "Marketing",
    "title": "Product marketing pack",
    "benefit": "Reuse one approved product description",
    "example": "A timber garden building has an approved size, finish and photograph of the actual product.",
    "instruction": "Write a short product description, Facebook post and Google Business Profile update. Use confirmed dimensions and features only. Avoid claims about lifespan, planning permission or guarantees."
  },
  {
    "id": "11-3",
    "sector": "Retail & manufacturing",
    "short": "Retail",
    "task": "Planning",
    "title": "Stock and production handover",
    "benefit": "Organise work awaiting confirmation",
    "example": "Three orders awaiting customer approval, one supplier delivery delayed, two jobs ready for collection.",
    "instruction": "Make a simple status table with orders labelled A, B and C, next action, dependency and owner. Do not invent quantities, stock availability or delivery commitments."
  },
  {
    "id": "12-1",
    "sector": "Consultants & trainers",
    "short": "Training",
    "task": "Planning",
    "title": "Turn ideas into a session",
    "benefit": "Outline a practical workshop",
    "example": "A business team wants a two-hour introductory session on using AI for routine administration.",
    "instruction": "Draft a session outline with learning goals, timed activities, demo materials, a practice task and review. Make assumptions explicit; include time for questions and do not promise mastery."
  },
  {
    "id": "12-2",
    "sector": "Consultants & trainers",
    "short": "Training",
    "task": "Admin",
    "title": "Follow-up action plan",
    "benefit": "Summarise an agreed training session",
    "example": "Participants practised drafting emails and meeting actions; the team wants to try one workflow next week.",
    "instruction": "Prepare a follow-up note with skills practised, next experiment, who will review it, and questions to revisit. Include no participant names or confidential examples."
  },
  {
    "id": "12-3",
    "sector": "Consultants & trainers",
    "short": "Training",
    "task": "Communication",
    "title": "Explain a complex topic",
    "benefit": "Create a plain-English explanation",
    "example": "The audience is new to AI and wants to understand what a prompt is and why context matters.",
    "instruction": "Explain the topic in everyday language with one fictional workplace example, an analogy and a short practical exercise. Avoid unsupported claims about tools or performance."
  },
  {
    "id": "13-1",
    "sector": "Creative & media businesses",
    "short": "Creative",
    "task": "Planning",
    "title": "Create a filming brief",
    "benefit": "Prepare for a content shoot",
    "example": "A local business wants a 30-second vertical video, exterior footage, process shots and a short interview.",
    "instruction": "Create a shot list, preparation checklist, filming sequence and approval points. Flag permissions, weather, location and safety questions; leave exact dates, costs and drone permissions unconfirmed."
  },
  {
    "id": "13-2",
    "sector": "Creative & media businesses",
    "short": "Creative",
    "task": "Marketing",
    "title": "Repurpose one project",
    "benefit": "Plan posts across several channels",
    "example": "Approved clips from a finished project, a short factual description and permission to publish.",
    "instruction": "Create platform-appropriate caption drafts for Instagram, Facebook, LinkedIn and a Google Business Profile update. Keep all factual details grounded in supplied material and do not invent client quotes."
  },
  {
    "id": "13-3",
    "sector": "Creative & media businesses",
    "short": "Creative",
    "task": "Admin",
    "title": "Write a project handover",
    "benefit": "Deliver work with clear boundaries",
    "example": "Edited photographs and a short video are ready for review; agreed revision count and delivery link will be supplied.",
    "instruction": "Draft a handover email with the asset list, review instructions, due date placeholder and the agreed revision process. Do not invent licensing rights, terms or additional deliverables."
  }
]
