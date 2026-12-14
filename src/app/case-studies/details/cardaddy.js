// CarDaddy: copy AW-CS-05 | CarPlanet: CarDaddy + Buyer Portal, updated version
// (Word doc Aripra-CS05-CarDaddy.docx, text as supplied, 2026-12-14). The doc
// spells it "CarDaddy"; the site uses "Cardaddys", the client's spelling (user,
// 2026-12-14); the page address stays /case-studies/cardaddys. "Tasleem" in the doc is spelled
// "Taslim" (user, 2026-12-14).
// Sharing permission: Confirm with Taslim before publishing
// TODO (from the doc, not published): INTERNAL: Confirm sharing permission with Taslim before publishing. Client quote still needed.
const carDaddy = {
  "slug": "cardaddys",
  "name": "Cardaddys",
  "badge": "Client Story - Cardaddys",
  "title": "From private seller to CarPlanet inventory. Automated.",
  "subtitle": "Cardaddys manages the car acquisition pipeline: valuation, lead handling, scheduling and purchase. No manual bottlenecks.",
  "description": "Cardaddys manages the car acquisition pipeline: valuation, lead handling, scheduling and purchase. No manual bottlenecks.",
  "stats": [
    {
      "value": 7057,
      "label": "leads processed per month"
    },
    {
      "value": 74,
      "label": "screened automatically, no agent involved",
      "suffix": "%"
    },
    {
      "text": "0.59s",
      "label": "median time from enquiry to valuation"
    },
    {
      "value": 85,
      "label": "cars acquired per month"
    },
    {
      "value": 33,
      "label": "year-on-year lead growth",
      "prefix": "+",
      "suffix": "%"
    },
    {
      "value": 181726,
      "label": "all-time leads processed"
    }
  ],
  "client": [
    "CarPlanet does not just sell used cars. They buy them directly from private sellers to stock their own inventory. That acquisition process is its own operation: leads, valuations, buyer visits, deals, pickups. Before Cardaddys, it ran on spreadsheets, calls, and WhatsApp with no system behind it."
  ],
  "problem": [
    "CarPlanet’s buying team was working without infrastructure. Leads came in from multiple sources with no central place to manage them. Every vehicle had to be manually assessed for eligibility. Valuations were calculated by hand and sent individually. Buyers had no system to plan their day or manage their routes. Once a deal was done, coordinating the pickup was yet another manual process.",
    "At scale, the operation could not hold. Every stage leaked time, and errors in valuation directly hit margin."
  ],
  "builtIntro": "Cardaddys connects two products: a seller-facing valuation website and an internal buyer portal.",
  "features": [
    {
      "title": "Seller website",
      "body": [
        "Rebuilt mobile-first. Private sellers enter their registration and the system estimates mileage from MOT history, so they confirm rather than type. They receive a valuation, book an appointment (on-site or home collection) and capture guided photos of the car, marking any damage as they go. Before a human sees the lead, the system screens the vehicle automatically against CarPlanet’s buying criteria. A car that misses the main criteria isn’t always dropped: some still receive an offer through a part-exchange route and can book an appointment. Agent time goes to the leads worth calling."
      ]
    },
    {
      "title": "Automated valuation",
      "body": [
        "Qualifying vehicles are valued against live retail market data. The system calculates a Cardaddys offer price in a median of 0.59 seconds. Call agents can adjust based on condition and the conversation. The final offer goes to the seller via WhatsApp."
      ]
    },
    {
      "title": "Lead routing",
      "body": [
        "A rule-based queue decides which lead each agent calls next. New enquiries come first, promised callbacks stay with the same agent, there’s a cap on how often one seller is called, and only qualifying leads enter the queue."
      ]
    },
    {
      "title": "Call system integration",
      "body": [
        "Agents work directly from the platform. Telephony is built in. Calls are placed within the portal, with logs and recordings captured automatically. WhatsApp message volume is managed to protect CarPlanet’s account rating."
      ]
    },
    {
      "title": "Buyer Portal",
      "body": [
        "Once a seller accepts an offer, the buyer team takes over. The Buyer Portal gives them a map view of all scheduled pickups, drag-and-drop booking cards, and a scheduling system with up to four two-hour slots per day per buyer. Bookings on the same route are grouped automatically. Buyers visit the seller, inspect the car, and complete the purchase."
      ]
    },
    {
      "title": "Purchase sync and follow-up",
      "body": [
        "When a car is bought, CarPlanet’s stock system tells Cardaddys and the lead updates itself. Qualified leads and purchases are sent back to the ad platforms as offline conversions, so ad spend follows cars bought, not clicks. Automated email journeys, triggered by events in the CRM, keep sellers informed along the way."
      ]
    }
  ],
  "outcome": [
    "7,057 leads a month. 74% screened automatically, no agent involved. About 1,840 clear screening. Of those, roughly 85 become purchased cars.",
    "There is no AI in this system. The filtering is a rules engine: same decision every time, under a second, no model to tune. That is deliberate. When the rules are clear, rules are better.",
    "Agents spend time on leads that have already been qualified. Valuations land in under a second. The buyer team has a structured daily schedule. When a deal closes, the stock system and the CRM stay in step without anyone re-keying it. The manual coordination that held this operation together is gone."
  ],
  "facts": [
    [
      "Product",
      "Cardaddys + Buyer Portal: Car Acquisition Platform"
    ],
    [
      "Client",
      "CarPlanet (Taslim Miah), UK"
    ],
    [
      "Core stack",
      "Node.js · TypeScript · Express · MongoDB · Socket.IO · JWT · AWS EC2 · PM2"
    ],
    [
      "Frontend",
      "Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 (website and CRM)"
    ],
    [
      "Integrations",
      "Vehicle data and pricing feed · telephony and call recording · WhatsApp · email and SMS · ad-platform conversions · analytics and A/B testing · client stock system"
    ]
  ]
};

export default carDaddy;
