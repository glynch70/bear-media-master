import type { ContentLink } from './service-links'

export const insightCategories = [
  'AI',
  'Website Design',
  'Photography',
  'Video',
  'Drone',
  'Marketing',
  'Behind the Scenes',
  'Business',
] as const

export type InsightCategory = (typeof insightCategories)[number]

export type InsightBodyBlock =
  | {
      type: 'paragraph'
      text: string
    }
  | {
      type: 'heading'
      text: string
    }
  | {
      type: 'image'
      src: string
      alt: string
      caption: string
      width: number
      height: number
    }

export type InsightArticle = {
  slug: string
  href?: string
  indexable?: boolean
  draft?: boolean
  standfirst?: string
  servicePaths?: readonly string[]
  contentLinks?: readonly ContentLink[]
  title: string
  metaTitle: string
  metaDescription: string
  excerpt: string
  category: InsightCategory
  publishedDate: string
  modifiedDate: string
  readTime: string
  author: {
    name: string
    role: string
    url: string
  }
  featuredImage: {
    src: string
    alt: string
    caption?: string
    aspectRatio?: string
  }
  body: InsightBodyBlock[]
  source: {
    type: 'structured'
    futureFormats: Array<'md' | 'mdx'>
  }
}

function articleBody(paragraphs: string[]): InsightBodyBlock[] {
  return paragraphs.map((text) => ({ type: 'paragraph', text }))
}

export const insights: InsightArticle[] = [
{
  "slug": "chatgpt-live-video-property-photography",
  "title": "ChatGPT can follow a live video. What would it spot on a property shoot?",
  "category": "AI",
  "metaTitle": "ChatGPT live video on a property shoot | Bear Media",
  "metaDescription": "See how to use ChatGPT’s camera in Voice, try a property photography prompt and decide which details to keep off screen.",
  "excerpt": "What would a buyer still want to see? Try asking your phone before you pack up the camera.",
  "standfirst": "Have a look at the photograph above. If you were buying this house, would you want a closer look at the sofa or would you want to know where those doors lead?",
  "publishedDate": "2026-12-18",
  "modifiedDate": "2026-12-18",
  "readTime": "3 min read",
  "author": {
    "name": "Garry Lynch",
    "role": "Founder of Bear Media",
    "url": "/about"
  },
  "servicePaths": [
    "/training"
  ],
  "contentLinks": [
    {
      "text": "practical AI training",
      "href": "/training"
    },
    {
      "text": "OpenAI release, 18 December",
      "href": "https://openai.com/research/index/release/"
    },
    {
      "text": "Voice controls",
      "href": "https://help.openai.com/en/articles/20001274-chatgpt-voice"
    },
    {
      "text": "TechCrunch",
      "href": "https://techcrunch.com/2026/12/18/openai-adds-live-video-chat-to-chatgpt/"
    }
  ],
  "featuredImage": {
    "src": "/images/property/tranent-living-room.webp",
    "alt": "Sunlit living room in Tranent with wooden flooring and a view through to garden doors",
    "caption": "Tranent, East Lothian · Bear Media",
    "aspectRatio": "1484 / 1060"
  },
  "body": [
    {
      "type": "paragraph",
      "text": "I’d be looking straight past the sofa. There’s another space through that opening, then a set of glazed doors. One more angle would help me understand how the rooms connect."
    },
    {
      "type": "paragraph",
      "text": "That’s the sort of question I’d put to ChatGPT while I’m still in the property and can do something about the answer."
    },
    {
      "type": "heading",
      "text": "What changed on 18 December?"
    },
    {
      "type": "paragraph",
      "text": "OpenAI introduced GPT-Live-1.2, a new model that can follow video as you talk. Sharing a camera with ChatGPT was already possible. The interesting bit for me is how the new model handles a changing view while you’re having a conversation."
    },
    {
      "type": "paragraph",
      "text": "Think about trying to describe a room over the phone. By the time you’ve explained which doorway you mean, you could have turned round and shown somebody."
    },
    {
      "type": "heading",
      "text": "How I’d try ChatGPT live video"
    },
    {
      "type": "paragraph",
      "text": "I’d practise in my own living room first. In the ChatGPT mobile app, start a Voice conversation and look for the camera button. Depending on the version, you might find Live video under the plus sign. Availability varies by account and app settings."
    },
    {
      "type": "paragraph",
      "text": "I’d stand in the doorway, move the phone slowly and ask one question."
    },
    {
      "type": "paragraph",
      "text": "“Imagine you’ve seen this room on a property website. What’s the one thing you still can’t work out about the layout? Ask me to show you another angle. Don’t guess what’s behind a door.”"
    },
    {
      "type": "paragraph",
      "text": "Then I’d move to the far side of the room and see whether the answer changes. If the suggestion is to show the route through to the garden, I can decide whether a still photograph or a short walk-through would explain it better."
    },
    {
      "type": "heading",
      "text": "What stays off camera?"
    },
    {
      "type": "paragraph",
      "text": "Permission to photograph a home for a listing is one thing. Sharing a live view with an AI service is a separate decision. I’d agree that with the owner first and keep family photographs, letters, alarm panels and anything identifying out of view."
    },
    {
      "type": "paragraph",
      "text": "I’d also leave measurements to the tape or laser. A confident answer about whether a sofa will fit through a doorway is no use to anybody on moving day."
    },
    {
      "type": "heading",
      "text": "Would it earn a place in my camera bag?"
    },
    {
      "type": "paragraph",
      "text": "For me, the test is simple. Did it suggest a useful shot I’d have missed? If I’m standing there explaining a room I could have photographed twice already, the phone goes back in my pocket."
    },
    {
      "type": "paragraph",
      "text": "That’s a good starting point for practical AI training. Bring one job you do regularly and we’ll work out where a second opinion would actually save you time."
    },
    {
      "type": "paragraph",
      "text": "Sources · OpenAI release, 18 December · Voice controls · TechCrunch"
    }
  ],
  "source": {
    "type": "structured",
    "futureFormats": [
      "md",
      "mdx"
    ]
  }
},
{
  "slug": "chatgpt-for-trades-voice-notes-to-quotes",
  "title": "How to turn a voice note into a quote without promising the wrong thing",
  "category": "AI",
  "metaTitle": "ChatGPT for tradespeople | From voice note to quote",
  "metaDescription": "Try a copyable ChatGPT prompt for site visits. Turn rough notes into customer questions and a checklist before you price a job.",
  "excerpt": "Who’s paying for the base? One question worth asking before AI drafts your next quote.",
  "standfirst": "“We spoke about putting a base in” and “the base is included in the price” are two very different sentences.",
  "publishedDate": "2026-12-18",
  "modifiedDate": "2026-12-18",
  "readTime": "3 min read",
  "author": {
    "name": "Garry Lynch",
    "role": "Founder of Bear Media",
    "url": "/about"
  },
  "servicePaths": [
    "/training"
  ],
  "contentLinks": [
    {
      "text": "Bear Media AI training session",
      "href": "/training"
    },
    {
      "text": "ChatGPT voice dictation",
      "href": "https://help.openai.com/en/articles/12168547-voice-dictation-faq"
    }
  ],
  "featuredImage": {
    "src": "/assets/project-gallery/simply-sheds-summerhouse-finished.jpg",
    "alt": "Timber summerhouse with glazed double doors and a side window",
    "caption": "Timber summerhouse · Bear Media",
    "aspectRatio": "4 / 5"
  },
  "body": [
    {
      "type": "paragraph",
      "text": "One is a conversation in somebody’s garden. The other could leave you paying for materials and a day’s labour you never allowed for."
    },
    {
      "type": "paragraph",
      "text": "That’s why, if you’re going to use ChatGPT to help with quotes, I’d make the first job picking out what you still need to ask."
    },
    {
      "type": "heading",
      "text": "Start before you leave the job"
    },
    {
      "type": "paragraph",
      "text": "Imagine you’ve just finished a site visit in West Lothian. You’re parked up, you’ve got another appointment and you know that by tonight the details of three different jobs will have started to merge."
    },
    {
      "type": "paragraph",
      "text": "Open ChatGPT and tap the dictation microphone. Speak your own notes, leaving out the customer’s name and address. You can check the wording before you send it. Pay particular attention to measurements and little words like “might”."
    },
    {
      "type": "paragraph",
      "text": "Here’s a made-up example inspired by the sort of work I photograph."
    },
    {
      "type": "paragraph",
      "text": "“Ten by eight feet. Double doors. Window on the right, need to confirm which way we’re looking. Customer might sort the base. Side access looks tight. They’d like it in March. Need to check the diary. No price agreed.”"
    },
    {
      "type": "heading",
      "text": "The prompt I’d save on my phone"
    },
    {
      "type": "paragraph",
      "text": "“Use only my notes. Separate what the customer asked for, what I’ve agreed to supply and what still needs checked. Keep measurements and units exactly as written. Flag anything ambiguous. Draft a short, friendly email asking the customer only the questions they can answer. Keep my own checks separate. Don’t add prices, dates or promises.”"
    },
    {
      "type": "heading",
      "text": "What the customer would receive"
    },
    {
      "type": "paragraph",
      "text": "Here’s how I’d want the draft to read."
    },
    {
      "type": "paragraph",
      "text": "Hi, thanks for showing me round today."
    },
    {
      "type": "paragraph",
      "text": "Before I price up the 10 ft × 8 ft summerhouse with double doors, could you confirm a couple of things?"
    },
    {
      "type": "paragraph",
      "text": "Looking at it from outside, facing the doors, is the window on your right? And would you like me to include the base in the quote or are you arranging that yourself?"
    },
    {
      "type": "paragraph",
      "text": "I’ll check access and have a look at the diary for March, then get back to you."
    },
    {
      "type": "paragraph",
      "text": "Thanks again."
    },
    {
      "type": "paragraph",
      "text": "Notice who’s checking the diary. There’s no point asking a customer to confirm a date you haven’t offered yet."
    },
    {
      "type": "heading",
      "text": "What I’d check before sending a price"
    },
    {
      "type": "paragraph",
      "text": "I’d measure the narrowest part of the access route, confirm who’s doing the base and check availability. Then I’d use my own rates to price the job and spell out any exclusions in the written quote."
    },
    {
      "type": "paragraph",
      "text": "The useful bit is having those questions ready while the visit’s still fresh. For my own business, the equivalent is finding out whether someone asking for a property video also expects a vertical edit for social media. That one question changes how I film and how long I spend editing."
    },
    {
      "type": "paragraph",
      "text": "If you’re based in West Lothian or Edinburgh, bring an anonymised example to a Bear Media AI training session. We can turn it into a prompt you’ll use on your next job."
    },
    {
      "type": "paragraph",
      "text": "Further reading · ChatGPT voice dictation"
    }
  ],
  "source": {
    "type": "structured",
    "futureFormats": [
      "md",
      "mdx"
    ]
  }
},
{
  "slug": "chatgpt-for-marketing",
  "title": "ChatGPT wants to become your marketing department. Should you let it?",
  "category": "AI",
  "metaTitle": "ChatGPT for Marketing: What It Means for Small Businesses",
  "metaDescription": "Discover how ChatGPT’s new marketing tools could help small businesses save time, create content and improve their marketing.",
  "excerpt": "What could a local joiner do with a few kitchen photographs and ChatGPT’s new Marketing plugin?",
  "standfirst": "OpenAI’s new Marketing plugin got me thinking about a joiner, a finished kitchen and the time it takes to tell people about it.",
  "publishedDate": "2026-12-18",
  "modifiedDate": "2026-12-18",
  "readTime": "3 min read",
  "author": {
    "name": "Garry Lynch",
    "role": "Founder of Bear Media",
    "url": "/about"
  },
  "servicePaths": [
    "/training"
  ],
  "contentLinks": [
    {
      "text": "ChatGPT for Marketing plugin",
      "href": "https://www.youtube.com/watch?v=3ZQbp3FMCyA"
    },
    {
      "text": "Explore Bear Media AI Training →",
      "href": "/training"
    }
  ],
  "featuredImage": {
    "src": "/images/journal/recent-property-work/kitchen-island-garden-view.webp",
    "alt": "Open-plan kitchen with a blue island, orange bar stools and glass doors overlooking the garden"
  },
  "body": [
    {
      "type": "paragraph",
      "text": "There was a time when getting a marketing campaign together meant sitting down with a designer, a copywriter, a photographer and possibly someone who understood advertising."
    },
    {
      "type": "paragraph",
      "text": "Now you could potentially start that entire process with a conversation."
    },
    {
      "type": "paragraph",
      "text": "And as someone who makes a living creating content for businesses, you might expect me to be slightly concerned about that."
    },
    {
      "type": "paragraph",
      "text": "Actually, I’m quite excited about it."
    },
    {
      "type": "heading",
      "text": "What’s changed with ChatGPT?"
    },
    {
      "type": "paragraph",
      "text": "OpenAI has announced its new ChatGPT for Marketing plugin, designed to help businesses turn their ideas into marketing campaigns."
    },
    {
      "type": "paragraph",
      "text": "Using information about your customers, your business and your brand, it can help develop everything from campaign ideas and advertising copy to emails and creative content."
    },
    {
      "type": "paragraph",
      "text": "Access to individual plugins can depend on your subscription, location and account settings."
    },
    {
      "type": "paragraph",
      "text": "But what’s particularly interesting to me is where this technology is heading."
    },
    {
      "type": "heading",
      "text": "Imagine running a small business in West Lothian"
    },
    {
      "type": "paragraph",
      "text": "Let’s say you’re a local joiner."
    },
    {
      "type": "paragraph",
      "text": "You’ve just finished a beautiful kitchen installation. You’ve taken some photographs on your phone, the customer’s delighted and you’ve got another job starting tomorrow morning."
    },
    {
      "type": "paragraph",
      "text": "You know you should be marketing your business."
    },
    {
      "type": "paragraph",
      "text": "The problem is finding the time."
    },
    {
      "type": "paragraph",
      "text": "With the right information and a little guidance, AI could help you prepare:"
    },
    {
      "type": "paragraph",
      "text": "• A Facebook post showcasing the installation."
    },
    {
      "type": "paragraph",
      "text": "• An Instagram caption."
    },
    {
      "type": "paragraph",
      "text": "• A Google Business Profile update."
    },
    {
      "type": "paragraph",
      "text": "• A website case study."
    },
    {
      "type": "paragraph",
      "text": "• A follow-up email requesting a customer review."
    },
    {
      "type": "paragraph",
      "text": "• Ideas for attracting similar customers."
    },
    {
      "type": "paragraph",
      "text": "All from the same completed project."
    },
    {
      "type": "paragraph",
      "text": "That’s where I see the real opportunity for small businesses."
    },
    {
      "type": "heading",
      "text": "Does this mean you no longer need a marketing professional?"
    },
    {
      "type": "paragraph",
      "text": "It’s a fair question. Particularly when you’re paying someone like me."
    },
    {
      "type": "paragraph",
      "text": "AI wasn’t standing in that kitchen when the sunlight came through the window at exactly the right moment."
    },
    {
      "type": "paragraph",
      "text": "It didn’t notice the finishing touches, speak to the customer or understand why the joiner was particularly proud of that installation."
    },
    {
      "type": "paragraph",
      "text": "Those are the details that make the story interesting."
    },
    {
      "type": "paragraph",
      "text": "AI can help you communicate them. You still need someone who recognises them in the first place."
    },
    {
      "type": "heading",
      "text": "The biggest opportunity is getting your time back"
    },
    {
      "type": "paragraph",
      "text": "When I speak to business owners about AI, the conversation usually comes back to the same thing."
    },
    {
      "type": "paragraph",
      "text": "Time."
    },
    {
      "type": "paragraph",
      "text": "Time spent answering emails, preparing quotations, writing content, organising information and catching up with administration in the evening."
    },
    {
      "type": "paragraph",
      "text": "Even saving 30 minutes each working day could give you back 2½ hours a week."
    },
    {
      "type": "paragraph",
      "text": "What would you do with that time?"
    },
    {
      "type": "heading",
      "text": "My advice? Start with one job"
    },
    {
      "type": "paragraph",
      "text": "Before signing up for another subscription, identify the one repetitive task you find yourself putting off every week."
    },
    {
      "type": "paragraph",
      "text": "Start there."
    },
    {
      "type": "paragraph",
      "text": "Learn how to give AI the right information, check what it produces and build a process you can use again."
    },
    {
      "type": "paragraph",
      "text": "That’s exactly the approach I take with my practical AI training at Bear Media."
    },
    {
      "type": "paragraph",
      "text": "Because if technology is going to make running your business easier, surely you should be getting some of your own time back."
    },
    {
      "type": "paragraph",
      "text": "Garry Lynch · Founder, Bear Media · Broxburn, West Lothian"
    },
    {
      "type": "heading",
      "text": "Could AI save your business time?"
    },
    {
      "type": "paragraph",
      "text": "Practical, hands-on AI training tailored to the way you work."
    },
    {
      "type": "paragraph",
      "text": "Explore Bear Media AI Training →"
    }
  ],
  "source": {
    "type": "structured",
    "futureFormats": [
      "md",
      "mdx"
    ]
  }
},
  {
    slug: 'scottish-footage',
    title: 'Why I built Scottish Footage',
    metaTitle: 'Scottish Footage | A drone footage library by Bear Media',
    metaDescription: 'Search my Scottish drone footage by location, preview aerial shots and ask about licensing clips for your film, documentary or advert.',
    category: 'Drone',
    excerpt: 'How a request for a few seconds of aerial footage led me to put my drone archive on a map.',
    standfirst: 'If you’re editing a film and need five seconds of the Forth Bridges, you want to see the shot before you get in touch.',
    publishedDate: '2026-12-15',
    modifiedDate: '2026-12-15',
    readTime: '1 min read',
    author: { name: 'Garry Lynch', role: 'Founder of Bear Media', url: '/about' },
    servicePaths: ['/drone-photography-west-lothian', '/website-design-west-lothian'],
    featuredImage: {
      src: '/assets/client-work/bear-media/scottish-footage-forth-bridges.jpg',
      alt: 'The Forth Road Bridge with the red rail bridge behind it',
      caption: 'The Forth Bridges, clip SF-006 from Scottish Footage',
      aspectRatio: '16 / 9',
    },
    contentLinks: [
      { text: 'browse Scottish Footage', href: 'https://scottishfootage.com/footage/' },
      { text: 'watch the Forth Bridges clip', href: 'https://scottishfootage.com/footage/forth-bridges-sf-006/' },
      { text: 'commission a drone shoot', href: '/drone-photography-west-lothian' },
    ],
    body: [
      { type: 'paragraph', text: 'When someone asked me for footage of a particular place, I’d go through my drives, pull out the clips and send previews. Even if I’d filmed exactly what they needed, they had to wait for me to find it.' },
      { type: 'paragraph', text: 'That’s why I built a website around the question I get asked first. Have you filmed here?' },
      { type: 'heading', text: 'Start with a place' },
      { type: 'paragraph', text: 'You can now browse Scottish Footage by location. I’ve started with 20 clips, including the shale bings here in Broxburn, Cramond Island and Blackness Castle. If you’re still working out the route of a sequence, the map lets you see what else I’ve filmed nearby.' },
      { type: 'paragraph', text: 'For example, watch the Forth Bridges clip. You can see the traffic crossing the road bridge and the red railway bridge behind it. That’s the kind of detail a place name alone can’t tell you.' },
      { type: 'heading', text: 'Using a clip in your edit' },
      { type: 'paragraph', text: 'Save the shots you like to a shortlist in your browser. Send me the clip references, your deadline and where you plan to show the finished film. I’ll come back to you with a quote for that use.' },
      { type: 'paragraph', text: 'If you can’t see the shot you need, ask me to check the rest of the archive. You can also commission a drone shoot for a particular location or angle.' },
    ],
    source: { type: 'structured', futureFormats: ['md', 'mdx'] },
  },
{
  "slug": "midlothian-wildflowers-community-website",
  "title": "Making it easier to get involved: the Midlothian Wildflowers website",
  "metaTitle": "Midlothian Wildflowers Website Design | Bear Media",
  "metaDescription": "Explore how Bear Media brought clear content, welcoming design and simple navigation together for the Midlothian Wildflowers community website.",
  "excerpt": "A look at how clear content, thoughtful navigation and a welcoming design help a community project explain its work.",
  "standfirst": "A look at how clear content, thoughtful navigation and a welcoming design help a community project explain its work.",
  "category": "Website Design",
  "publishedDate": "2026-11-24",
  "modifiedDate": "2026-11-24",
  "readTime": "3 min read",
  "author": {
    "name": "Garry Lynch",
    "role": "Founder of Bear Media",
    "url": "/about"
  },
  "servicePaths": [
    "/website-design-west-lothian"
  ],
  "contentLinks": [
    {
      "text": "explore the case study",
      "href": "/projects/midlothian-wildflowers"
    },
    {
      "text": "get in touch with Bear Media",
      "href": "/contact"
    }
  ],
  "featuredImage": {
    "src": "/assets/client-work/midlothian-wildflowers/native-wildflower.webp",
    "alt": "Purple wildflowers growing among green stems and meadow grasses.",
    "caption": "Wildflower imagery from the Midlothian Wildflowers project portfolio.",
    "aspectRatio": "1080 / 1350"
  },
  "body": [
    {
      "type": "paragraph",
      "text": "A community project can have plenty happening: planting, outdoor learning, conservation work and people giving their time. Bringing all of that together on a website takes some thought."
    },
    {
      "type": "paragraph",
      "text": "Someone arriving for the first time needs a simple way in. What does the project do? Where does it work? How can they help?"
    },
    {
      "type": "paragraph",
      "text": "The Midlothian Wildflowers website is one example from the Bear Media portfolio where those questions shaped the work."
    },
    {
      "type": "heading",
      "text": "Giving the activity a clear home"
    },
    {
      "type": "paragraph",
      "text": "Midlothian Wildflowers brings together community planting, outdoor learning and conservation across Midlothian."
    },
    {
      "type": "paragraph",
      "text": "The website needed to explain that activity while giving visitors a straightforward route into the parts that interested them. Project information, photographs, background and ways to get involved all needed their own place."
    },
    {
      "type": "paragraph",
      "text": "That structure matters because people arrive with different intentions. One visitor might want to understand the project. Another might be ready to volunteer. Someone else might have seen a photograph and want to find out what was happening."
    },
    {
      "type": "paragraph",
      "text": "Clear navigation helps each person take their next step."
    },
    {
      "type": "heading",
      "text": "Making the welcome visible"
    },
    {
      "type": "paragraph",
      "text": "The design uses nature-led colours and imagery to introduce the project’s character. The homepage combines a photograph of a butterfly with a short explanation of the work and prominent routes to explore projects or volunteer."
    },
    {
      "type": "paragraph",
      "text": "Those elements work together. The photograph gives a sense of the subject, the introduction explains the purpose, and the buttons offer something useful to do next."
    },
    {
      "type": "paragraph",
      "text": "For me, that is a helpful way to assess a homepage. Can someone understand it before they start scrolling through everything else?"
    },
    {
      "type": "paragraph",
      "text": "A strong opening should give people enough confidence to continue, without asking them to read the whole website first."
    },
    {
      "type": "image",
      "src": "/assets/websites/midlothian-wildflowers/desktop-home.webp",
      "alt": "Midlothian Wildflowers homepage with a butterfly photograph, project introduction and volunteer buttons.",
      "caption": "The homepage introduces the project and gives visitors clear routes to explore or volunteer.",
      "width": 2400,
      "height": 2000
    },
    {
      "type": "heading",
      "text": "Keeping the journey clear on a phone"
    },
    {
      "type": "paragraph",
      "text": "The project also needed a mobile-friendly experience, with straightforward routes into volunteering and local action."
    },
    {
      "type": "paragraph",
      "text": "That brings the focus back to practical decisions: readable text, recognisable links, manageable sections and buttons people can comfortably tap."
    },
    {
      "type": "paragraph",
      "text": "A useful exercise for any organisation is to open its website on a phone and try one real task. Find a contact detail. Look for a project. Work out how to get involved."
    },
    {
      "type": "paragraph",
      "text": "Notice where you hesitate. Those moments often reveal more than looking at the homepage as a finished design."
    },
    {
      "type": "heading",
      "text": "A useful lesson for other organisations"
    },
    {
      "type": "paragraph",
      "text": "The same questions apply to small businesses, clubs and local groups."
    },
    {
      "type": "paragraph",
      "text": "Start with the people visiting your website. Decide what they need to understand and what they should be able to do. Then organise the words, photographs and navigation around that journey."
    },
    {
      "type": "paragraph",
      "text": "The Midlothian Wildflowers project brought website design, content structure and community storytelling together. You can explore the case study to see the work."
    },
    {
      "type": "paragraph",
      "text": "If your own website has become difficult to navigate as your organisation has grown, get in touch with Bear Media. We can look at what visitors need and where a clearer structure would help."
    }
  ],
  "source": {
    "type": "structured",
    "futureFormats": [
      "md",
      "mdx"
    ]
  }
},
  {
    slug: 'recent-property-photography-and-video',
    title: 'Showing a home properly: recent property work at Bear Media',
    metaTitle: 'Recent Property Photography & Video | Bear Media',
    metaDescription: 'Explore recent Bear Media property work, including Burnet Crescent photography for David Todd and a C&G Developments walkthrough video.',
    excerpt: 'A look at the photography, walkthrough videos and small details behind the property work I’ve been adding to the Bear Media portfolio.',
    standfirst: 'A look at the photography, walkthrough videos and small details behind the property work I’ve been adding to the Bear Media portfolio.',
    category: 'Photography',
    publishedDate: '2026-10-31',
    modifiedDate: '2026-10-31',
    readTime: '3 min read',
    author: { name: 'Garry Lynch', role: 'Founder of Bear Media', url: '/about' },
    servicePaths: ['/property', '/property-photography-west-lothian', '/video-production-west-lothian'],
    contentLinks: [
      { text: 'property walkthrough for C&G Developments', href: 'https://www.youtube.com/shorts/eWbV3-Okd4M' },
      { text: 'C&G Developments case study', href: '/projects/cg-developments' },
      { text: 'take a look at Bear Media’s property work', href: '/property' },
    ],
    featuredImage: {
      src: '/assets/projects/david-todd/burnet-crescent/10-burnet-crescent-front-exterior.webp',
      alt: 'Front exterior of 10 Burnet Crescent, showing its pale facade, arched entrance and adjoining garage',
      caption: '10 Burnet Crescent, photographed for David Todd Sales & Lettings.',
      aspectRatio: '2048 / 1463',
    },
    body: [
      { type: 'paragraph', text: 'A property has a lot to communicate before someone walks through the door.' },
      { type: 'paragraph', text: 'There’s the layout, the light, the garden and the surroundings. Then there are the things that give it character: a room lined with books, a welcoming entrance or the finish of a kitchen.' },
      {
        type: 'image',
        src: '/images/journal/recent-property-work/kitchen-island-garden-view.webp',
        alt: 'Open-plan kitchen with a pale island worktop, blue cabinetry, orange bar stools and garden-facing doors',
        caption: 'Light, layout and the connection to the garden in one view.',
        width: 1086,
        height: 1448,
      },
      { type: 'paragraph', text: 'Some of the recent additions to my portfolio bring those different parts together. They’re a useful example of how I approach property content at Bear Media.' },
      { type: 'heading', text: 'Giving each home its own story' },
      { type: 'paragraph', text: 'I recently added a selection of photographs from 10 Burnet Crescent in East Saltoun, created for David Todd Sales & Lettings.' },
      { type: 'paragraph', text: 'The collection moves from the front exterior through the living spaces, library, kitchen and bedroom, before heading outside to the garden and patio.' },
      { type: 'paragraph', text: 'That sequence matters. Each photograph should add something to the viewer’s understanding of the home. The exterior introduces the building. The living spaces show how it feels inside. The garden photographs complete the picture.' },
      {
        type: 'image',
        src: '/assets/projects/david-todd/burnet-crescent/10-burnet-crescent-library.webp',
        alt: 'Library at 10 Burnet Crescent, with full bookshelves, reading chairs and a large window',
        caption: 'The library gives this home a distinctive part of its visual story.',
        width: 2048,
        height: 1463,
      },
      { type: 'paragraph', text: 'The library is a good example of why individual rooms deserve attention. The bookshelves, seating and window give the photograph a clear purpose: showing a space someone could imagine spending time in.' },
      { type: 'heading', text: 'Adding movement with a walkthrough' },
      { type: 'paragraph', text: 'I’ve also added a property walkthrough for C&G Developments, showcasing interior design, craftsmanship and finishing details.' },
      { type: 'paragraph', text: 'Photography gives someone time to study a space. A walkthrough adds movement and a different sense of how the property comes together.' },
      { type: 'paragraph', text: 'For a developer, that also creates an opportunity to show the work in context. Viewers can see the finished rooms and how individual details sit within the wider home.' },
      {
        type: 'image',
        src: '/assets/client-work/cg-developments/finished-kitchen-wide.jpg',
        alt: 'Finished C&G Developments kitchen, with dark blue cabinetry, pale worktops and a central island',
        caption: 'A finished kitchen from the wider C&G Developments project portfolio.',
        width: 2048,
        height: 1365,
      },
      { type: 'paragraph', text: 'You can explore more of the photography and films in the C&G Developments case study.' },
      { type: 'heading', text: 'Planning for where the content will be used' },
      { type: 'paragraph', text: 'Property content needs to work in several places: a listing, an agent’s website, a developer’s portfolio or a social media feed.' },
      { type: 'paragraph', text: 'That’s why agreeing the intended use before the shoot is useful. A landscape photograph and a vertical video need different framing. Thinking about both early helps keep important details visible in the final version.' },
      { type: 'paragraph', text: 'For anyone preparing a property, a few straightforward steps help too: clear surfaces, open curtains and have the rooms ready before photography begins. That leaves more time to concentrate on composition and the details worth showing.' },
      { type: 'paragraph', text: 'My aim is to give each property a clear, consistent visual story, with useful material for the places it needs to appear.' },
      { type: 'paragraph', text: 'If you’re an agent, developer or business with a property to showcase, take a look at Bear Media’s property work and get in touch to discuss what you need.' },
    ],
    source: { type: 'structured', futureFormats: ['md', 'mdx'] },
  },
  {
    slug: 'my-process',
    href: '/journal/my-process',
    servicePaths: ['/content-creation-west-lothian', '/video-production-west-lothian'],
    contentLinks: [{ text: 'filming and editing', href: '/video-production-west-lothian' }],
    title: 'My Process: From Idea to Content',
    metaTitle: 'My Process: From Idea to Content',
    metaDescription:
      'A simple look at how Bear Media turns rough ideas into content without overthinking or waiting for perfection.',
    excerpt:
      'A simple look at how rough ideas become content through capture, review, editing and publishing without waiting for perfection.',
    category: 'Marketing',
    publishedDate: '2026-07-07',
    modifiedDate: '2026-07-07',
    readTime: '3 min read',
    author: {
      name: 'Garry Lynch',
      role: 'Founder of Bear Media',
      url: '/about',
    },
    featuredImage: {
      src: '/images/journal/workspace-setup/bear-media-content-creation-typing-keyboard-01.jpg',
      alt: 'Hands typing on a keyboard during Bear Media content planning and creation',
    },
    body: articleBody([
      'People think content creation is filming and editing.',
      'It’s not.',
      'It starts here.',
      'An idea. Usually rough. Usually not fully formed.',
      'I’ll jot it down straight away. Notes app, notebook, whatever’s closest.',
      'From there it’s simple:',
      '• Capture – quick clips, no overthinking',
      '• Review – what’s usable, what’s not',
      '• Edit – cut fast, keep it tight',
      '• Publish – don’t sit on it',
      'That’s it.',
      'No complicated workflow. No waiting for perfection.',
      'The biggest mistake I see is people getting stuck before they even start.',
      'You don’t need better ideas. You need to move faster on the ones you’ve got.',
    ]),
    source: { type: 'structured', futureFormats: ['md', 'mdx'] },
  },
  {
    slug: 'client-work',
    href: '/journal/client-work',
    servicePaths: ['/social-media-west-lothian', '/video-production-west-lothian'],
    contentLinks: [{ text: 'Regular output', href: '/social-media-west-lothian' }],
    title: 'Client Work: What It Actually Looks Like',
    metaTitle: 'Client Work: What It Actually Looks Like',
    metaDescription:
      'What Bear Media client work really involves: reviewing, editing, refining and keeping consistent content moving.',
    excerpt:
      'A behind-the-scenes look at the reviewing, editing, refining and consistency that sits behind regular client content.',
    category: 'Behind the Scenes',
    publishedDate: '2026-07-07',
    modifiedDate: '2026-07-07',
    readTime: '2 min read',
    author: {
      name: 'Garry Lynch',
      role: 'Founder of Bear Media',
      url: '/about',
    },
    featuredImage: {
      src: '/images/journal/workspace-setup/bear-media-workspace-desk-setup-night-02.jpg',
      alt: 'Bear Media desk setup with monitors, editing tools and content review workspace',
    },
    body: articleBody([
      'This is the part people don’t see.',
      'It’s not just filming and handing over a video.',
      'It’s reviewing footage. Cutting clips. Reworking edits. Sending versions. Making changes. Keeping things moving.',
      'Most clients don’t need more content.',
      'They need consistency.',
      'That’s where I come in.',
      'Simple systems. Regular output. Content that actually gets used.',
      'No overcomplication. No big agency process.',
      'Just getting it done properly, every week.',
    ]),
    source: { type: 'structured', futureFormats: ['md', 'mdx'] },
  },
  {
    slug: 'gear-setup',
    href: '/journal/gear-setup',
    servicePaths: ['/business-photography-west-lothian', '/video-production-west-lothian'],
    contentLinks: [{ text: 'simple setup I use every day', href: '/journal/workspace-setup' }],
    title: 'Gear Setup: Keep It Simple',
    metaTitle: 'Gear Setup: Keep It Simple',
    metaDescription:
      'A practical guide to keeping your content creation kit simple, choosing useful gear and building a reliable setup you will use consistently.',
    excerpt:
      'Good content does not need loads of kit. It needs a simple setup that gets used properly and consistently.',
    category: 'Behind the Scenes',
    publishedDate: '2026-07-07',
    modifiedDate: '2026-07-18',
    readTime: '2 min read',
    author: {
      name: 'Garry Lynch',
      role: 'Founder of Bear Media',
      url: '/about',
    },
    featuredImage: {
      src: '/images/journal/workspace-setup/bear-media-workspace-keyboard-closeup-01.jpg',
      alt: 'Close-up of a simple keyboard and desk setup for content creation',
    },
    body: articleBody([
      'I’ve used a lot of gear over the years.',
      'Most of it unnecessary.',
      'Now it’s simple.',
      'Camera. Light. Mic. Laptop.',
      'That’s it.',
      'You don’t need loads of kit to create good content.',
      'You need to know how to use what you’ve got.',
      'I’d rather have a simple setup I use every day than expensive gear that sits in a bag.',
      'Clients don’t care what camera you used.',
      'They care if the content works.',
      'Keep it simple. Use it properly.',
    ]),
    source: { type: 'structured', futureFormats: ['md', 'mdx'] },
  },
  {
    slug: 'why-i-do-this',
    href: '/journal/why-i-do-this',
    servicePaths: ['/social-media-west-lothian'],
    contentLinks: [{ text: 'struggle with content', href: '/social-media-west-lothian' }],
    title: 'Why I Do This',
    metaTitle: 'Why Bear Media Exists | Supporting Businesses with Content',
    metaDescription:
      'Why Bear Media exists: to take content pressure off businesses and help them keep posting without jargon.',
    excerpt:
      'Bear Media exists to take the pressure of content off busy businesses so they can keep showing up online.',
    category: 'Business',
    publishedDate: '2026-07-07',
    modifiedDate: '2026-07-18',
    readTime: '2 min read',
    author: {
      name: 'Garry Lynch',
      role: 'Founder of Bear Media',
      url: '/about',
    },
    featuredImage: {
      src: '/assets/about/garry-and-rory.webp',
      alt: 'Garry and Rory from Bear Media together',
    },
    body: articleBody([
      'I started Bear Media to keep things simple.',
      'Most businesses struggle with content because it feels like a full-time job.',
      'They overthink it. Or they don’t have time.',
      'So nothing gets posted.',
      'That’s where I come in.',
      'I take that pressure off.',
      'Capture. Create. Post.',
      'So they can focus on running their business.',
      'No big strategy decks. No jargon.',
      'Just content that actually gets done.',
    ]),
    source: { type: 'structured', futureFormats: ['md', 'mdx'] },
  },
  {
    slug: 'how-im-building-websites-with-codex',
    servicePaths: ['/website-design-west-lothian'],
    contentLinks: [{ text: 'website design', href: '/website-design-west-lothian' }],
    title: "How I'm Building Websites with Codex",
    metaTitle: "Building Websites with Codex | Bear Media Journal",
    metaDescription:
      "How Garry Lynch is using Codex, AI tools and 20 years of website experience to build better websites through Bear Media.",
    excerpt:
      "I've been building websites for over 20 years. Codex hasn't replaced that experience. It has made the whole process faster, sharper and more flexible.",
    category: 'AI',
    publishedDate: '2026-07-06',
    modifiedDate: '2026-07-06',
    readTime: '5 min read',
    author: {
      name: 'Garry Lynch',
      role: 'Founder of Bear Media',
      url: '/about',
    },
    featuredImage: {
      src: '/assets/bts/training.webp',
      alt: 'Bear Media AI and website workflow session',
    },
    body: articleBody([
      "I've been building websites on and off for over 20 years.",
      'I started with Dreamweaver, building fairly basic websites for bands and small businesses. From there I taught myself WordPress, then later started building sites in Wix and Squarespace because that was what clients were asking for.',
      "Over the years I've spent plenty of late nights trying to fix broken layouts, plugin issues, hosting problems and mobile responsiveness. At the time it was frustrating, but looking back, that experience was valuable. It taught me how websites work, where they break and what matters when you're building something for a real business.",
      "Now I'm using tools like Codex, Claude Code, Antigravity, Cursor, GitHub and Vercel.",
      'The workflow is completely different.',
      'What used to take days can now be wireframed in hours. Problems that used to take a whole evening to debug can often be solved much faster. But the important thing is this: AI does not replace experience. It amplifies it.',
      'You still need to understand structure, design, mobile layout, SEO, accessibility and what a business actually needs from a website. Codex is a brilliant tool, but it still needs direction.',
      'For Bear Media, this means I can move faster without cutting corners. I can test layouts, improve sections, fix issues and deploy updates much more quickly than I could using traditional methods alone.',
      'That benefits my clients because they get better websites, faster turnarounds and a more flexible build process.',
      'I do not see AI as cheating. I see it as the next stage of website design.',
      "If someone wants to build their own website using AI, I'd say go for it. I'm always here if they need help.",
      'But for businesses that want the job done properly, experience still matters.',
      "Codex is now part of my workflow, but it's not the whole story. The real value is knowing what to ask it to build, what to keep, what to change and what to remove.",
      "That's where the years of experience still count.",
    ]),
    source: { type: 'structured', futureFormats: ['md', 'mdx'] },
  },
  {
    slug: 'codex-vs-claude-code',
    servicePaths: ['/website-design-west-lothian'],
    contentLinks: [{ text: 'client websites', href: '/website-design-west-lothian' }],
    title: "Codex vs Claude Code: What I'm Using Right Now",
    metaTitle: 'Codex vs Claude Code: My Current Workflow | Bear Media',
    metaDescription:
      'How Bear Media is using Codex and Claude Code in real website workflows without treating either tool as a magic button.',
    excerpt:
      "I use both Codex and Claude Code in my workflow. They're powerful tools, but they are not the same. Here's how I'm using them when building websites.",
    category: 'AI',
    publishedDate: '2026-07-06',
    modifiedDate: '2026-07-18',
    readTime: '6 min read',
    author: {
      name: 'Garry Lynch',
      role: 'Founder of Bear Media',
      url: '/about',
    },
    featuredImage: {
      src: '/02-ABOUT/Garry in restaurant.webp',
      alt: 'Garry from Bear Media in a restaurant setting',
    },
    body: articleBody([
      "I'm using Codex and Claude Code a lot just now.",
      'Both are impressive. Both can save hours. Both can also make a mess if you do not guide them properly.',
      'The biggest thing I have learned is that these tools are not magic buttons. They are assistants. Very clever assistants, but still assistants.',
      "Codex is great when I want to work directly inside a project, make structured changes and push updates through GitHub. It fits well with the way I'm now building the Bear Media website.",
      'Claude Code is also very strong, especially when I want help thinking through structure, refactoring code or solving a problem step by step.',
      'The mistake would be thinking I need to choose one forever.',
      'I do not.',
      'I use whatever tool fits the job.',
      "Sometimes that's Codex. Sometimes it's Claude Code. Sometimes it's Antigravity, Cursor or another builder. The tool matters, but the workflow matters more.",
      'For client websites, the real goal is not to say "I built this with Codex" or "I built this with Claude".',
      'The goal is to build a site that looks good, works properly, loads quickly and helps the business get enquiries.',
      "That's the bit people care about.",
      'What I like about these tools is how quickly I can test ideas. I can ask Codex to build a section, review it, reject it, improve it, then push the better version. That speed changes how I work.',
      'But it also means I need to be more selective.',
      'AI can generate a lot. That does not mean all of it should go live.',
      'A good website still needs taste, restraint and proper decision making.',
      'For me, Codex and Claude Code are now part of the Bear Media toolkit. They help me move faster, but they do not replace judgement.',
      "That's where the human bit still matters.",
    ]),
    source: { type: 'structured', futureFormats: ['md', 'mdx'] },
  },
  {
    slug: 'building-better-websites-with-ai',
    servicePaths: ['/website-design-west-lothian', '/business-photography-west-lothian'],
    contentLinks: [
      { text: 'real photography', href: '/business-photography-west-lothian' },
      { text: 'Real client work', href: '/projects' },
      { text: 'AI-assisted website', href: '/website-design-west-lothian' },
    ],
    title: 'Building Better Websites with AI Without Making Them Look Generic',
    metaTitle: 'Building Better Websites with AI | Bear Media Journal',
    metaDescription:
      'How Bear Media uses AI to build websites faster while keeping them personal, polished and right for each business.',
    excerpt:
      'AI can help build websites quickly, but fast is not enough. The challenge is making the end result feel personal, polished and right for the business.',
    category: 'Website Design',
    publishedDate: '2026-07-06',
    modifiedDate: '2026-07-18',
    readTime: '5 min read',
    author: {
      name: 'Garry Lynch',
      role: 'Founder of Bear Media',
      url: '/about',
    },
    featuredImage: {
      src: '/Websites/WEBSITE DESIGN  Almond Vet Care Brand Website.webp',
      alt: 'Almond Vet Care website design by Bear Media',
    },
    body: articleBody([
      'One of the biggest risks with AI-built websites is that they can all start to feel the same.',
      'Same sections. Same words. Same generic layouts. Same polished but soulless design.',
      "That's not what I want for Bear Media, and it's definitely not what I want for clients.",
      'AI is brilliant for speeding up the process. It can help with layouts, code, SEO, structure, content planning and problem-solving. But it still needs a clear creative direction.',
      'For me, the job is not just to generate a website.',
      'The job is to build something that feels right for that business.',
      'That means using real photography where possible. Real client work. Real testimonials. Real language. No corporate nonsense.',
      'It also means removing things.',
      'AI loves to add more. More sections, more text, more buttons, more features. A lot of the time, better design comes from taking things away.',
      'The best websites are clear.',
      'A visitor should understand quickly:',
      'Who are you?',
      'What do you do?',
      'Can I trust you?',
      'How do I contact you?',
      'That does not change just because AI is involved.',
      'What has changed is the speed.',
      'I can now wireframe a website much faster. I can try different homepage structures. I can fix mobile issues quicker. I can test SEO improvements and improve page layouts without starting again.',
      'But the end result still needs taste.',
      'That is where experience matters.',
      'A good AI-assisted website should not look AI-generated. It should feel like a proper website designed for a real business.',
      "That's the standard I'm aiming for with Bear Media.",
      'Fast is good.',
      'Useful is better.',
      'Personal is what makes it work.',
    ]),
    source: { type: 'structured', futureFormats: ['md', 'mdx'] },
  },
  {
    slug: 'why-every-small-business-still-needs-a-website',
    servicePaths: ['/website-design-west-lothian', '/social-media-west-lothian'],
    contentLinks: [
      { text: 'A strong website', href: '/website-design-west-lothian' },
      { text: 'Your social media', href: '/social-media-west-lothian' },
      { text: 'contact details', href: '/contact' },
    ],
    title: 'Why Every Small Business Still Needs a Website',
    metaTitle: 'Why Small Businesses Still Need a Website | Bear Media',
    metaDescription:
      'Why social media is useful but Scottish small businesses still need a clear, trustworthy website they control.',
    excerpt:
      'Social media is useful, but it should not be the only place your business exists online. A proper website still gives you control, trust and long-term visibility.',
    category: 'Business',
    publishedDate: '2026-07-06',
    modifiedDate: '2026-07-18',
    readTime: '4 min read',
    author: {
      name: 'Garry Lynch',
      role: 'Founder of Bear Media',
      url: '/about',
    },
    featuredImage: {
      src: '/05-BTS/client reaction.webp',
      alt: 'Client reaction during a Bear Media content session',
    },
    body: articleBody([
      'I work with a lot of small businesses, and I still hear this question:',
      "Do I really need a website if I'm already on Facebook, Instagram or TikTok?",
      'My answer is yes.',
      'Social media is useful. It helps people see what you are doing. It keeps your business visible. It can bring in enquiries.',
      'But you do not own it.',
      'Algorithms change. Accounts get restricted. Posts disappear quickly. What worked last month might not work next month.',
      'Your website is different.',
      "It's your home online.",
      'It gives people somewhere to properly understand your business. It lets you show your services, your work, your reviews, your process and your contact details in one place.',
      'It also builds trust.',
      'If someone hears about your business and searches for you, what do they find?',
      'A strong website gives people confidence.',
      'It does not need to be huge. It does not need to be complicated. But it does need to be clear, fast, mobile-friendly and easy to use.',
      'For most small businesses, the website should answer simple questions:',
      'What do you do?',
      'Where do you work?',
      'Who have you helped?',
      'What does it cost or how do I enquire?',
      'Can I trust you?',
      "That's it.",
      'A good website does not replace social media. It supports it.',
      'Your social media can drive attention. Your website can turn that attention into enquiries.',
      "That's why I still believe every serious small business needs one.",
      'Not because websites are trendy.',
      'Because they still work.',
    ]),
    source: { type: 'structured', futureFormats: ['md', 'mdx'] },
  },
  {
    slug: 'photography-that-builds-trust',
    servicePaths: ['/business-photography-west-lothian'],
    contentLinks: [{ text: 'Good photography', href: '/business-photography-west-lothian' }],
    title: 'Photography That Builds Trust',
    metaTitle: 'Photography That Builds Trust | The Bear Media Journal',
    metaDescription:
      'Why honest business photography helps people understand who you are, what you do and why they should trust you.',
    excerpt:
      'Good photography is not just about nice images. It helps people understand who you are, what you do and why they should trust your business.',
    category: 'Photography',
    publishedDate: '2026-07-06',
    modifiedDate: '2026-07-06',
    readTime: '4 min read',
    author: {
      name: 'Garry Lynch',
      role: 'Founder of Bear Media',
      url: '/about',
    },
    featuredImage: {
      src: '/assets/bts/corporate.webp',
      alt: 'Bear Media business photography session',
    },
    body: articleBody([
      'Good photography makes a business feel real.',
      "That might sound obvious, but it's something a lot of small businesses overlook.",
      'You can have a decent website, a decent logo and a decent social media page, but if all your images are stock photos, blurry phone pictures or outdated headshots, it weakens the whole thing.',
      'People buy from people.',
      'They want to see who they are dealing with.',
      'That does not mean everyone needs to be in front of the camera all the time. I understand that not everyone feels comfortable being photographed or filmed. But even simple, honest images can make a huge difference.',
      'Photos of your team.',
      'Your workspace.',
      'Your products.',
      'Your process.',
      'Your tools.',
      'Your completed work.',
      'Your van.',
      'Your shop.',
      'Your location.',
      'These things help people trust you before they ever speak to you.',
      'For trades, hospitality, health, wellness, property and local services, photography is often the difference between looking professional and looking forgettable.',
      'It also makes every other part of your marketing easier.',
      'Your website looks better.',
      'Your social posts look stronger.',
      'Your Google Business Profile improves.',
      'Your adverts feel more trustworthy.',
      'Your brand becomes more consistent.',
      "That's why photography is such a big part of what I do at Bear Media.",
      "I'm not just taking nice pictures.",
      "I'm helping businesses show people what they're really about.",
      'And in a world full of generic content, real images matter more than ever.',
    ]),
    source: { type: 'structured', futureFormats: ['md', 'mdx'] },
  },
  {
    slug: 'video-content-that-generates-enquiries',
    indexable: false,
    title: 'Video Content That Generates Enquiries',
    metaTitle: 'Video Content That Generates Enquiries | Bear Media',
    metaDescription:
      'A Bear Media article placeholder about using video content to build trust and generate business enquiries.',
    excerpt:
      'Video works best when it answers real customer questions, shows proof and makes it easier to take the next step.',
    category: 'Video',
    publishedDate: '2026-07-06',
    modifiedDate: '2026-07-06',
    readTime: '5 min read',
    author: {
      name: 'Garry Lynch',
      role: 'Founder of Bear Media',
      url: '/about',
    },
    featuredImage: {
      src: '/services/social media/Quality Builds.webp',
      alt: 'Quality Builds social media content created by Bear Media',
    },
    body: articleBody([
      'This article is being prepared. The full guide will be added here soon, with practical examples and clear next steps for small businesses.',
    ]),
    source: { type: 'structured', futureFormats: ['md', 'mdx'] },
  },
]

export function getInsight(slug: string) {
  return insights.find((article) => article.slug === slug)
}

export function getJournalArticles(category?: InsightCategory) {
  const articles = category
    ? insights.filter((article) => article.category === category)
    : insights

  return [...articles].sort((a, b) => {
    const dateDifference = new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
    if (dateDifference !== 0) return dateDifference

    return insights.indexOf(a) - insights.indexOf(b)
  })
}

export function getRelatedInsights(slug: string, limit = 3) {
  const current = getInsight(slug)
  if (!current) return []

  const sameCategory = insights.filter(
    (article) => article.slug !== slug && article.category === current.category
  )
  const otherArticles = insights.filter(
    (article) => article.slug !== slug && article.category !== current.category
  )

  return [...sameCategory, ...otherArticles].slice(0, limit)
}

export function getAdjacentInsights(slug: string) {
  const index = insights.findIndex((article) => article.slug === slug)

  return {
    previous: index > 0 ? insights[index - 1] : undefined,
    next: index >= 0 && index < insights.length - 1 ? insights[index + 1] : undefined,
  }
}
