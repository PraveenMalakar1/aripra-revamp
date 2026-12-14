// AutoGrid: copy AW-CS-07 | CarPlanet: AutoGrid (generated from the Word doc, text as supplied;
// long dashes written as a normal dash, site rule 2026-11-26).
// Sharing permission: confirm with Taslim (doc). Published like the other case studies (founders, 2026-12-01).
// Stats: the doc's bold part is the number, the rest its label.
// Not published (placeholders in the doc): SME row (internal),
// SME (still "[To confirm]" in the doc), client quote from Taslim. Build facts stack rows and the 1,500+ / 2.5x
// figures: the founders' updated doc, 2026-12-14.
const autoGrid = {
  "slug": "autogrid",
  "name": "AutoGrid",
  "badge": "Client Story - AutoGrid",
  "title": "From manual prep sheets to a live operation that more than doubled its prep volume.",
  "subtitle": "CarPlanet replaced a FileMaker system with AutoGrid, a purpose-built prep and automation platform that more than doubled throughput, introduced quality control at scale, and eliminated thousands of hours of admin.",
  "description": "CarPlanet replaced a FileMaker system with AutoGrid, a purpose-built prep and automation platform that more than doubled throughput, introduced quality control at scale, and eliminated thousands of hours of admin.",
  "stats": [
    {
      "text": "45 min to 3-5 min",
      "label": "per finance proposal: decision back while the customer is still on the lot"
    },
    {
      "text": "2.5x",
      "label": "cars through prep per month"
    },
    {
      "value": 595,
      "label": "staff hours freed every month, the equivalent of 4 full-time roles"
    },
    {
      "text": "QC checks: 2 per month to 490",
      "label": "while prep volume rose 2.5x"
    }
  ],
  "client": [
    "CarPlanet is one of the UK’s leading used car marketplaces. Every car it sells goes through a preparation process before it reaches the lot: mechanical checks, cosmetic work, documentation, finance, warranty. At the volume CarPlanet operates, the system running that process either scales with the business or becomes the bottleneck."
  ],
  "problem": [
    "CarPlanet was running its prep operation on FileMaker. As the business grew, the cracks showed.",
    "Prep tasks were logged manually. There was no structured way to assign work, track progress, or hold staff accountable for what they had done. QC was almost non-existent, fewer than two checks a month across the entire operation. Nobody had a live view of where any car was in the process.",
    "Finance proposals took 45 minutes each. Staff typed the same customer details into multiple lender portals one at a time, waited for decisions, and chased responses. For a business selling at scale, this was a bottleneck on every sale.",
    "Warranty activation was manual too. After a sale, staff logged in to the provider portal and re-entered details they already had in the system. It happened later, it got missed, and it added work to every handover.",
    "The business was growing faster than its processes could keep up."
  ],
  "builtIntro": "AutoGrid is CarPlanet’s prep and operations platform. It manages every car from collection to lot-ready, and automates the finance and warranty steps that follow.",
  "features": [
    {
      "title": "Prep workflow management.",
      "body": [
        "Every car that comes in for preparation is tracked through AutoGrid from arrival to completion. Tasks are assigned to named staff members. Progress is visible in real time. 98% of tasks are now linked to the person who completed them, up from 81% in FileMaker. When something slips, there is no ambiguity about where it is or who is responsible."
      ]
    },
    {
      "title": "Quality control at scale.",
      "body": [
        "AutoGrid introduced a structured QC layer into the prep process. Before it, QC happened fewer than twice a month across the whole operation. Now around 490 cars a month go through a formal QC check."
      ]
    },
    {
      "title": "Finance proposal automation.",
      "body": [
        "When a customer wants finance, AutoGrid pulls their details and submits to multiple lenders simultaneously. No portal typing, no waiting for one before trying the next. A proposal that took 45 minutes now takes 3 to 5. Since August 2025, 2,112 proposals have gone out automatically, with over 1,000 customers pre-approved. Decisions come back in minutes, while the customer is still on the lot."
      ]
    },
    {
      "title": "Warranty activation.",
      "body": [
        "When a sale is confirmed, AutoGrid activates the warranty automatically. Staff no longer log in to provider portals or re-enter details. 1,796 warranties have been activated this way since September 2025, at a 97.7% success rate. Policy documents are saved against the car automatically. Every customer drives away with active cover from day one."
      ]
    }
  ],
  "outcome": [
    "CarPlanet now preps 1,500+ cars a month, up from 600 before AutoGrid. The same operation handles 2.5x the volume, with more checks on each car and a faster turnaround.",
    "Median overall prep time has come down from 7 days to 5. The share of cars taking more than 30 days has fallen from 10% to 6%. The slowest 10% of cars now finish in 20 days instead of 30.",
    "The finance and warranty automations together have saved approximately 595 staff hours every month, the equivalent of four full-time roles freed up on an ongoing basis."
  ],
  "facts": [
    [
      "Product",
      "AutoGrid: Car Preparation and Operations Platform"
    ],
    [
      "Client",
      "CarPlanet (Taslim Miah)"
    ],
    [
      "Geography",
      "UK"
    ],
    [
      "Engagement",
      "Dedicated engineering team"
    ],
    [
      "Frontend",
      "Next.js 14 · React 18 · TypeScript · Material UI · TanStack Query & Table"
    ],
    [
      "Backend",
      "Node.js · Express.js · TypeScript"
    ],
    [
      "Database",
      "MySQL (TypeORM)"
    ],
    [
      "Real-time",
      "Socket.IO · Redis"
    ],
    [
      "Calling",
      "Wildix x-bees (click-to-call, call logs) · WildJar (call tracking by lead source)"
    ],
    [
      "Background jobs",
      "Scheduled cron workers (warranty sweeps, stock sync, reports)"
    ],
    [
      "Storage",
      "AWS S3 (photos, documents, policy PDFs)"
    ],
    [
      "Data & charts",
      "Recharts · D3 · CSV / Excel / PDF export"
    ],
    [
      "Automation",
      "Puppeteer (document generation) · Sharp (image processing)"
    ],
    [
      "AI",
      "Google Gemini"
    ],
    [
      "Deployment",
      "PM2 · blue/green frontend releases with zero downtime"
    ],
    [
      "Integrations",
      "Auto Trader · Finance lender platform · Warranty providers · Wildix · WildJar · DocuSign · Twilio · Google Maps · Mailchimp · Elastic Email · Microsoft Outlook"
    ]
  ]
};

export default autoGrid;
