// CarPlanet Online Storefront: copy AW-CS-04 (Aripra-CS04-CarPlanetWebsite.docx, founders 2026-12-15, text as supplied).
// Sharing permission: Open. Figures rounded (founders 2026-12-15). Not published: SME row, client quote placeholder.
// INTERNAL (doc): confirm stats and sharing permission with Taslim before publishing.
const carPlanetWebsite = {
  "slug": "carplanet-website",
  "name": "CarPlanet Online Storefront",
  "badge": "Client Story - CarPlanet Online Storefront",
  "title": "About 31,000 visitors a year. Then we rebuilt it. Now it’s more than 430,000 in six months.",
  "subtitle": "CarPlanet’s old website was run by a third party. Every change meant asking permission. We brought it in-house and rebuilt it.",
  "description": "CarPlanet’s old website was run by a third party. Every change meant asking permission. We brought it in-house and rebuilt it.",
  "stats": [
    {
      "value": 14,
      "prefix": "~",
      "suffix": "x",
      "label": "growth in visitors (about 31K a year to 430K+ in 6 months)"
    },
    {
      "text": "~3.5 min",
      "label": "average engagement time (up from about 1.5 min)"
    },
    {
      "text": "Zero",
      "label": "downtime since launch"
    },
    {
      "text": "Used Car Retailer of the Year (100+ vehicles)",
      "label": "Motor Trader Industry Awards 2026"
    }
  ],
  "client": [
    "CarPlanet is one of the UK’s leading used car marketplaces. Their storefront is the website. Every lead, every reservation, every finance application starts there. When the website doesn’t work, the business doesn’t grow."
  ],
  "problem": [
    "CarPlanet’s previous website was built in PHP and managed by a third party. CarPlanet had no control over it. The layout was fixed and customisation was restricted, so every small change, even something as basic as setting up Google Tag Manager tracking, meant going back to the supplier.",
    "The restrictions hurt in three ways:",
    "Little organic traffic. The site couldn’t be tuned for search, so few customers found it without paid or referred help.",
    "A cap on stock. There was a limit to how many cars could be uploaded, which stopped the site growing with the business.",
    "Thin lead capture. Customers could reserve a car, but there was no test drive booking.",
    "For a business whose storefront is the website, marketing, tracking and growth all waited on someone else."
  ],
  "builtIntro": "A full rebuild in Next.js, brought in-house so CarPlanet controls every page, tag and change. No cap on stock. Server-side rendering means every car listing is crawlable by Google.",
  "features": [
    {
      "title": "Search and filtering",
      "body": [
        "2,000+ vehicles, filterable in milliseconds. Location, make, model, drive type, price, and more. Filter state is retained on page refresh. No waiting, no reloading."
      ]
    },
    {
      "title": "Multi-channel lead capture",
      "body": [
        "Every car listing has five conversion paths: an inquiry form, a refundable reservation, made by paying a minimum amount, that holds the car for 48 hours, a test drive booking, a video call booking, and a finance application. A customer who isn’t ready to buy today can still be captured."
      ]
    },
    {
      "title": "Finance integrations",
      "body": [
        "Two providers built in. Evolution Funding calculates Hire Purchase and Personal Contract Purchase options based on the customer’s details. iVendi runs a credit score check. Both GDPR-compliant. The customer gets a finance answer without leaving the site."
      ]
    },
    {
      "title": "Part exchange",
      "body": [
        "Customers enter their registration number and mileage. A third-party integration values the vehicle automatically. No back-and-forth. No waiting for a callback."
      ]
    },
    {
      "title": "AutoGrid integration",
      "body": [
        "When a car completes preparation in AutoGrid, it posts to the website automatically with all its details. No manual uploads. No lag between a car being ready and it being live."
      ]
    },
    {
      "title": "AutoTrader sync",
      "body": [
        "CarPlanet pays AutoTrader to list their inventory on the UK’s largest car marketplace. The integration keeps both platforms in sync without duplication of effort."
      ]
    },
    {
      "title": "Athena, our AI chatbot",
      "body": [
        "CarPlanet’s previous chat was an older chatbot. Visitors struggled to start a conversation and often didn’t get a relevant answer in time, so potential leads dropped away. We replaced it with Athena, our in-house AI chatbot. Response quality and lead generation have both improved significantly since it went live."
      ]
    }
  ],
  "outcome": [
    "In 2023, the full year before the rebuild, CarPlanet had around 31,000 visitors. In the first six months of 2025: more than 430,000.",
    "Engagement time more than doubled. From about a minute and a half to about three and a half minutes. Customers are finding what they came for and staying to act on it.",
    "No downtime since launch.",
    "In 2026, CarPlanet won Used Car Retailer of the Year (100+ vehicles) at the Motor Trader Industry Awards, and was Highly Commended for Used Car Online Sales Experience at the Car Dealer Used Car Awards."
  ],
  "facts": [
    [
      "Product",
      "CarPlanet Online Storefront"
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
      "Core stack",
      "Next.js · Node.js · MySQL"
    ],
    [
      "Integrations",
      "Finance providers · vehicle listings feed"
    ]
  ]
};

export default carPlanetWebsite;
