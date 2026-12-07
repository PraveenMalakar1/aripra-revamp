// Wi-Fi Site Survey App: copy AW-CS-09 (generated from the Word doc Aripra-CS09-WiFiSurveyApp.docx, text as supplied;
// em dashes as a normal dash). Client name withheld pending permission.
// Published on the Our Work page (user, 2026-12-07), not a private preview.
// TODO (from the doc, not published): App Store rating and review count; Download or active user numbers; Current status (live / retired); Testimonial; Engagement type; Confirm naming and sharing permission with client.
const wifiSurvey = {
  "slug": "wifi-survey-app",
  "name": "Wi-Fi Site Survey App",
  "badge": "Client Story - Wi-Fi Site Survey App",
  "title": "From expensive survey hardware to a professional Wi-Fi audit from the phone in your pocket.",
  "subtitle": "A specialist network tools company needed a mobile Wi-Fi survey tool that worked on hardware their customers already carried. We built a native iOS app for iPhone and iPad that turns a standard device into a professional survey instrument, with heat maps, speed testing and client-ready reports all generated on the device.",
  "description": "A specialist network tools company needed a mobile Wi-Fi survey tool that worked on hardware their customers already carried. We built a native iOS app for iPhone and iPad that turns a standard device into a professional survey instrument, with heat maps, speed testing and client-ready reports all generated on the device.",
  "stats": [
    {
      "text": "iPhone + iPad",
      "label": "one app, both devices, works fully offline on site"
    },
    {
      "text": "Full PDF and HTML reports",
      "label": "generated on the device, ready to send before leaving the building"
    },
    {
      "text": "2.4 GHz and 5 GHz",
      "label": "both bands surveyed, signal and noise measured at each point"
    }
  ],
  "client": [
    "A specialist IT services and software company building tools for network professionals, IT teams and Wi-Fi installers. The app was built for installers, network integrators and IT managers who needed a professional survey workflow without dedicated hardware."
  ],
  "problem": [
    "A proper Wi-Fi survey used to mean dedicated hardware. Specialist sensors, a laptop running desktop survey software, a cable between the two. The kit was expensive, the setup took time, and the report went back to the office to be finished later.",
    "For a network installer validating a job, an IT manager finding dead spots, or a consultant documenting coverage before and after a change, the process was slower and more cumbersome than the work itself warranted.",
    "The alternative was guesswork: walk the space with a phone, look at the signal bars, write some notes. That produced nothing you could hand to a client or a manager with any confidence.",
    "What was missing was a tool that turned the iPhone or iPad already in the installer’s pocket into a proper survey instrument, with real measurements, real maps and a report that looked the part."
  ],
  "builtIntro": "A native iOS app for iPhone and iPad, built in Objective-C and Swift on Apple’s native frameworks. All projects, floor plans and measurements are stored locally on the device, so surveys can be completed on site without a network connection.",
  "features": [
    {
      "title": "Floor plan surveys.",
      "body": [
        "Load a floor plan from a photo, the library or an image file. Walk the space and tap your location as you go. The app records signal strength, noise, channel and frequency band for every network in range at each point. The result is a color-coded heat map across the actual floor plan of the building."
      ]
    },
    {
      "title": "Speed testing.",
      "body": [
        "A built-in speed test engine using iPerf measures download and upload speed at each survey point. Speed results appear on the heat map and in the report alongside signal data."
      ]
    },
    {
      "title": "Professional reports on the device.",
      "body": [
        "When the survey is done, the app generates a branded PDF or HTML report with the floor plan, heat maps, signal measurements, speed results, notes and photos. Built on the device, ready to email or upload to Dropbox before the installer leaves the site."
      ]
    },
    {
      "title": "Multiple networks in one survey.",
      "body": [
        "Compare coverage from several access points and networks in the same report, so clients can see exactly where each one reaches."
      ]
    },
    {
      "title": "Markers, notes and photos.",
      "body": [
        "Place access point markers, draw cable paths, measure areas and attach photos to any point on the floor plan. Everything goes into the report automatically."
      ]
    },
    {
      "title": "External sensor support.",
      "body": [
        "For more detailed data than a phone captures on its own, the app connects to an optional external sensor device."
      ]
    }
  ],
  "outcome": [
    "Installers and IT teams completed a full survey workflow on a device they already owned. No dedicated hardware to buy, no laptop to carry, no second trip to finish the report. The job was done and documented before leaving the building.",
    "Clients received a professional report with maps, measurements and photos rather than handwritten notes or a verbal summary. Problems were found and proved on the first visit."
  ],
  "facts": [
    [
      "Product",
      "Wi-Fi Site Survey, Heat Map and Reporting App"
    ],
    [
      "Client",
      "Withheld pending permission"
    ],
    [
      "Platform",
      "iOS (iPhone and iPad), Apple App Store"
    ],
    [
      "Core stack",
      "Objective-C, Swift, iOS frameworks, iPerf, local database"
    ]
  ]
};

export default wifiSurvey;
