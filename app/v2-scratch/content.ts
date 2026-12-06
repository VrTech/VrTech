// All /v2-scratch copy. Result numbers are the measured ones on /namecard.

export const links = {
  email: "v.techapanichgul@gmail.com",
  linkedin: "https://www.linkedin.com/in/varapongtechapanichgul/",
  resume: "/Resume.pdf",
};

// each row can open to show how it was done
export const work = [
  {
    title: "Answering shoppers in 3–9 seconds, where it took 29",
    tag: "AI customer chat",
    detail: [
      ["The problem", "Shoppers waited about 29 seconds for an answer, and staff typed the same replies all day."],
      ["What I built", "An LLM agent that reads the shop's product and order data, answers in the marketplace chat, and hands over to staff when it is not sure."],
      ["How I know it works", "Every prompt or model change runs against real customer questions it has never seen, before it goes live. I fine-tuned open models and compared them with a hosted one on the same questions."],
    ],
  },
  {
    title: "Issuing 6,092 tax invoices a month with no mismatches",
    tag: "Invoice automation",
    detail: [
      ["The problem", "Each tax invoice a buyer asked for was matched to its order and typed into the accounting system by hand."],
      ["What I built", "A bot that takes the request, matches the order and its products, and issues the invoice. Duplicates and unclear cases stop and go to a person."],
      ["How I know it works", "Every invoice is checked against its order before it is sent. ฿1.9M in receipts go out in under 10 minutes."],
    ],
  },
  {
    title: "Recovering in 5 seconds when a server dies",
    tag: "Infrastructure",
    detail: [
      ["On-premise", "One server we own. Customer data and AI workloads stay inside our own walls, not on someone else's machines."],
      ["Scaling", "More servers side by side behind a load balancer, running on Kubernetes, with every deploy driven from git."],
      ["High availability", "The same platform spread across sites with a replicated database. Tested by switching a whole site off: the others carried it, and it rejoined on its own."],
    ],
  },
  {
    title: "Shipping 96% of orders without a manual step",
    tag: "Order automation",
    detail: [
      ["By hand", "36 of every 100 orders needed a person to arrange the shipping, one at a time, on each of three marketplaces."],
      ["Automated", "Automation picks up new orders, books the courier and prepares the labels in batches. 96% now ship with no manual step, up from 64%."],
      ["Exceptions", "The 4 in 100 that are unclear are held for a person, not guessed. Every other order ships with its courier and tracking number already set."],
    ],
  },
];

export const earlier = [
  { title: "Apple's iPhone 11 and iPad pages, for six Southeast Asian markets", tag: "Sunnyvale, 2019", img: "/ipad.png", href: "https://web.archive.org/web/20191028150539/https://www.apple.com/iphone-11-pro/" },
  { title: "A social platform in 3D that runs in the browser", tag: "Zepths, 2022", img: "/images/projects/Z1.jpeg", href: "https://zepths.com" },
  { title: "A catalogue app for Animal Crossing players", tag: "Nook Store", img: "/NookStore.png", href: "https://nookstore.vercel.app/" },
  { title: "A packaging design app for iOS and Android, in three months", tag: "Bangkok, 2015", img: "/images/projects/C2.jpeg" },
];

export const path = [
  ["2010 – 2014", "I started as a designer: Communication Design at Chulalongkorn, then graphic design and video.", "Bangkok"],
  ["2014 – 2016", "I learned to build what I drew: design and programming at HAL Tokyo, in Japanese.", "Tokyo"],
  ["2017 – 2019", "I went deeper into interaction: an MFA in Design and Technology at Parsons, teaching VR on the side.", "New York"],
  ["2019 – 2021", "I worked to Apple's standard, pixel by pixel, on every device.", "Sunnyvale"],
  ["2021 – now", "I moved from interfaces to whole systems: Principal Product Experience Engineer at Rocket Innovation, holding 100,000 people at once.", "Bangkok"],
];

export const skills = [
  ["AI", "LLM agents, fine-tuning, retrieval (RAG), test sets for every change, self-hosted models"],
  ["Systems", "Postgres, Kubernetes, Docker, AWS, Node.js, Python, Go"],
  ["Interface", "Next.js, React, React Native, TypeScript, Three.js, motion and interaction design"],
  ["Languages", "English, Thai, Japanese (N2)"],
];
